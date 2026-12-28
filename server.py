"""CookBook private loopback-only SQLite backend. Do not deploy to K23.
Public static content is separate; account data stays outside Git.
"""
import hashlib
import hmac
import json
import logging
import math
import mimetypes
import os
import re
import secrets
import sqlite3
import time
import uuid
from contextlib import contextmanager
from datetime import datetime, timezone
from http.cookies import SimpleCookie, CookieError
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
if os.name != "nt":
    os.umask(0o077)
default_dir = Path(os.environ["LOCALAPPDATA"]) / "CookBook" if os.name == "nt" and os.environ.get("LOCALAPPDATA") else Path.home() / ".local/share/cookbook"
DATA_DIR = Path(os.environ.get("COOKBOOK_DATA_DIR", str(default_dir))).resolve()
DB = Path(os.environ.get("COOKBOOK_DB", str(DATA_DIR / "cookbook.sqlite3"))).resolve()
if DATA_DIR.is_relative_to(ROOT) or DB.is_relative_to(ROOT):
    raise RuntimeError("Private SQLite must be stored outside the CookBook code directory.")
ORIGIN = os.environ.get("COOKBOOK_ORIGIN", "http://localhost:8081").rstrip("/")
if ORIGIN not in {"http://localhost:8081", "http://127.0.0.1:8081"}:
    raise RuntimeError("CookBook is local-only. Use http://localhost:8081.")
HOST = urlsplit(ORIGIN).netloc
COOKIE = "cookbook_session"
TTL = 7 * 86400
MIN_NEW_PASSWORD = 15
HISTORY_LIMIT = 200
MAX_BODY = 300_000
STATIC = {"index.html", "style.css", "app.js", "regional-account.js", "content-expansion.js"}
ASSET_TYPES = {".webp", ".png", ".jpg", ".jpeg", ".gif", ".svg", ".ico", ".woff2", ".avif"}
IMAGE_MIME = {".webp":"image/webp",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".gif":"image/gif",".svg":"image/svg+xml",".ico":"image/x-icon",".avif":"image/avif"}
CATEGORIES = {"mon-canh","mon-kho","mon-xao","mon-nuong","mon-hap","mon-goi","thuc-uong","banh-anvat","mon-nuoc","mon-com","mon-chay"}
log = logging.getLogger("cookbook")


def now_ms():
    return int(time.time() * 1000)


def dumps(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":"), allow_nan=False)


def read_array(source, name):
    marker = re.search(r"\bconst\s+" + re.escape(name) + r"\s*=\s*", source)
    if not marker:
        raise RuntimeError(f"Missing catalog array: {name}")
    result, _ = json.JSONDecoder().raw_decode(source[marker.end():])
    if not isinstance(result, list):
        raise RuntimeError(f"Invalid array: {name}")
    return result


@contextmanager
def db_connection():
    con = sqlite3.connect(str(DB), timeout=10)
    con.row_factory = sqlite3.Row
    con.execute("PRAGMA foreign_keys=ON")
    con.execute("PRAGMA busy_timeout=10000")
    con.execute("PRAGMA secure_delete=ON")
    con.execute("PRAGMA trusted_schema=OFF")
    try:
        yield con
        con.commit()
    except Exception:
        con.rollback()
        raise
    finally:
        con.close()


def sync_images(con):
    """Copy only bundled, public image assets into the local private SQLite."""
    image_root=(ROOT/"assets").resolve()
    files=list(image_root.rglob("*"))+[ROOT/"cookbook-logo.jpg"]
    for file in files:
        suffix=file.suffix.lower()
        if suffix not in IMAGE_MIME or not file.is_file():
            continue
        if file!=ROOT/"cookbook-logo.jpg" and not file.resolve().is_relative_to(image_root):
            continue
        if file.is_symlink() or not 0<file.stat().st_size<=20*1024*1024:
            continue
        path=file.relative_to(ROOT).as_posix()
        content=file.read_bytes()
        checksum=hashlib.sha256(content).hexdigest()
        row=con.execute("SELECT sha256 FROM web_images WHERE path=?",(path,)).fetchone()
        if row and row[0]==checksum:
            continue
        con.execute("INSERT INTO web_images(path,mime_type,sha256,byte_size,content) VALUES(?,?,?,?,?) ON CONFLICT(path) DO UPDATE SET mime_type=excluded.mime_type,sha256=excluded.sha256,byte_size=excluded.byte_size,content=excluded.content",
                    (path,IMAGE_MIME[suffix],checksum,len(content),sqlite3.Binary(content)))


def sync_photo_map(con):
    source=(ROOT/"app.js").read_text(encoding="utf-8-sig")
    marker=re.search(r"\bconst\s+recipePhotoOverrides\s*=\s*Object\.freeze\(\s*",source)
    if not marker:
        raise RuntimeError("Missing recipe photo mapping")
    overrides,_=json.JSONDecoder().raw_decode(source[marker.end():])
    if not isinstance(overrides,dict):
        raise RuntimeError("Invalid recipe photo mapping")
    paths={r[0] for r in con.execute("SELECT path FROM web_images")}
    entries=[]
    for row in con.execute("SELECT id,payload FROM web_recipe_catalog"):
        recipe=json.loads(row["payload"])
        photo=overrides.get(row["id"]) or recipe.get("image")
        if isinstance(photo,str) and photo in paths:
            entries.append((row["id"],photo))
    con.execute("DELETE FROM web_recipe_photo_map")
    con.executemany("INSERT INTO web_recipe_photo_map VALUES(?,?)",entries)


def initialize():
    DB.parent.mkdir(parents=True, exist_ok=True, mode=0o700)
    # Rebuild public catalog tables from JavaScript. Preserve an existing private DB.
    if not DB.exists():
        try:
            fd = os.open(DB, os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o600)
            os.close(fd)
        except FileExistsError:
            pass
    os.chmod(DB, 0o600)
    base = (ROOT / "recipes.js").read_text(encoding="utf-8-sig")
    expansion = (ROOT / "content-expansion.js").read_text(encoding="utf-8-sig")
    fingerprint = hashlib.sha256((base + "\n" + expansion).encode()).hexdigest()
    with db_connection() as con:
        con.execute("PRAGMA journal_mode=WAL")
        con.executescript((ROOT / "schema.sql").read_text())
        con.execute("BEGIN IMMEDIATE")
        now = int(time.time())
        con.execute("DELETE FROM web_sessions WHERE expires_at<=?", (now,))
        con.execute("UPDATE web_sessions SET expires_at=? WHERE expires_at>?", (now+TTL,now+TTL))
        con.execute("DELETE FROM web_login_guard WHERE window_start<?", (now-3600,))
        sync_images(con)
        old = con.execute("SELECT value FROM web_catalog_meta WHERE key='source_sha'").fetchone()
        if old and old[0] == fingerprint:
            sync_photo_map(con)
            return
        recipes = read_array(expansion,"newCookbookRecipes") + read_array(expansion,"newRegionalRecipes") + read_array(base,"initialRecipes")
        tips = read_array(expansion,"additionalKitchenTips") + read_array(expansion,"newKitchenTips") + read_array(base,"kitchenTips")
        devices = read_array(expansion,"cookingDeviceGuides")
        unique = {}
        for item in recipes:
            unique.setdefault(item["id"], item)
        if not unique:
            raise RuntimeError("Refusing to replace catalog with an empty data set")
        con.execute("DELETE FROM web_recipe_catalog")
        con.executemany("INSERT INTO web_recipe_catalog VALUES(?,?,?,?,?)",
            ((r["id"],r["title"],r.get("category",""),i,dumps(r)) for i,r in enumerate(unique.values())))
        con.execute("DELETE FROM web_kitchen_tips")
        con.executemany("INSERT INTO web_kitchen_tips VALUES(?,?)",((i,dumps(t)) for i,t in enumerate(tips)))
        con.execute("DELETE FROM web_device_guides")
        con.executemany("INSERT INTO web_device_guides VALUES(?,?)",((i,dumps(d)) for i,d in enumerate(devices)))
        con.execute("INSERT OR REPLACE INTO web_catalog_meta VALUES('source_sha',?)",(fingerprint,))
        sync_photo_map(con)
        log.info("SQLite catalog loaded: %d recipes, %d tips, %d devices",len(unique),len(tips),len(devices))


class APIError(Exception):
    def __init__(self, status, message):
        self.status, self.message = status, message


def clean_text(value, label, max_len=200, required=True):
    if not isinstance(value,str):
        raise APIError(400, f"{label} không hợp lệ.")
    value = value.strip()
    if (required and not value) or len(value)>max_len or any(ord(c)<32 and c not in "\n\t" for c in value) or "<" in value or ">" in value:
        raise APIError(400,f"{label} không hợp lệ hoặc quá dài.")
    return value


def integer(value, label, minimum, maximum):
    if isinstance(value,bool) or not isinstance(value,(int,float)) or not minimum<=value<=maximum or not math.isfinite(value) or value!=int(value):
        raise APIError(400,f"{label} không hợp lệ.")
    return int(value)


def identity(data):
    method=data.get("method")
    ident=str(data.get("identity","")).strip()
    if method=="email":
        ident=ident.lower()
        if len(ident)>254 or not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+",ident):
            raise APIError(400,"Email không hợp lệ.")
    elif method=="phone":
        ident=re.sub(r"[^0-9+]","",ident)
        if not re.fullmatch(r"\+?[0-9]{8,15}",ident):
            raise APIError(400,"Số điện thoại không hợp lệ.")
    else:
        raise APIError(400,"Phương thức đăng nhập không hợp lệ.")
    return method,ident


def derive_password(password,salt):
    return hashlib.scrypt(password.encode("utf-8"),salt=salt,n=32768,r=8,p=3,maxmem=64*1024*1024,dklen=32)


def hash_password(password):
    salt=secrets.token_bytes(16)
    return "scrypt$32768$8$3$"+salt.hex()+"$"+derive_password(password,salt).hex()


def verify_password(password,saved):
    try:
        if saved.startswith("scrypt$32768$8$3$"):
            _,_,_,_,salt_hex,expected_hex=saved.split("$")
        else:
            # Preserve existing local accounts saved with the earlier hash format.
            salt_hex,expected_hex=saved.split(":")
        if not re.fullmatch(r"[a-f0-9]{32}",salt_hex) or not re.fullmatch(r"[a-f0-9]{64}",expected_hex):
            return False
        return hmac.compare_digest(derive_password(password,bytes.fromhex(salt_hex)),bytes.fromhex(expected_hex))
    except (ValueError,TypeError,AttributeError,UnicodeError):
        return False


def password_from(data,field="password",new=False):
    password=data.get(field)
    minimum=MIN_NEW_PASSWORD if new else 8
    if not isinstance(password,str) or not minimum<=len(password)<=128:
        raise APIError(400,f"Mật khẩu cần từ {minimum} đến 128 ký tự.")
    try:
        password.encode("utf-8")
    except UnicodeError:
        raise APIError(400,"Mật khẩu chứa ký tự không hợp lệ.")
    return password


def guard_key(scope,value):
    return hashlib.sha256((scope+":"+value).encode()).hexdigest()


def guard_check(con,key,limit,window,now):
    row=con.execute("SELECT failures,window_start FROM web_login_guard WHERE identity_key=?",(key,)).fetchone()
    if row and row[0]>=limit and now-row[1]<window:
        raise APIError(429,"Quá nhiều lần thử. Vui lòng thử lại sau.")
    return row


def guard_count(con,key,row,window,now):
    active=bool(row and now-row[1]<window)
    con.execute("INSERT INTO web_login_guard VALUES(?,?,?) ON CONFLICT(identity_key) DO UPDATE SET failures=excluded.failures,window_start=excluded.window_start",
                (key,row[0]+1 if active else 1,row[1] if active else now))
    con.commit()


def attempt_limit(con,scope,limit,window):
    now=int(time.time())
    key=guard_key(scope,"local")
    row=guard_check(con,key,limit,window,now)
    guard_count(con,key,row,window,now)


def token_digest(token):
    return hashlib.sha256(token.encode()).hexdigest()


def cookie_token(environ):
    try:
        jar=SimpleCookie(environ.get("HTTP_COOKIE",""))
        token=jar[COOKIE].value if COOKIE in jar else ""
        return token if re.fullmatch(r"[A-Za-z0-9_-]{40,100}",token) else ""
    except CookieError:
        return ""


def cookie_header(token="",age=0):
    # Local HTTP only. Never deploy this backend as a public HTTP service.
    return f"{COOKIE}={token}; Path=/; Max-Age={age}; HttpOnly; SameSite=Strict"


def current_user(con,environ):
    token=cookie_token(environ)
    if not token:
        return None
    return con.execute("SELECT u.* FROM web_users u JOIN web_sessions s ON s.user_id=u.id WHERE s.token_hash=? AND s.expires_at>?",(token_digest(token),int(time.time()))).fetchone()


def public_user(user):
    return {k:user[k] for k in ("id","name","method","identity")} if user else None


def recipe_for(con,user_id,recipe_id):
    if not isinstance(recipe_id,str) or len(recipe_id)>160:
        raise APIError(400,"Mã công thức không hợp lệ.")
    row=con.execute("SELECT payload FROM web_recipe_catalog WHERE id=?",(recipe_id,)).fetchone()
    if not row:
        row=con.execute("SELECT payload FROM web_custom_recipes WHERE id=? AND user_id=?",(recipe_id,user_id)).fetchone()
    if not row:
        raise APIError(404,"Không tìm thấy công thức.")
    return json.loads(row[0])


def account_data(con,user):
    if not user:
        return {"user":None,"favorites":[],"customRecipes":[],"history":[],"reviews":{},"preferences":{"theme":"system","motionPaused":False}}
    uid=user["id"]
    preferences=con.execute("SELECT theme,motion_paused FROM web_preferences WHERE user_id=?",(uid,)).fetchone()
    history=[{"recipeId":r["recipe_id"],"title":r["title"],"completedAt":r["completed_at"],"servings":r["servings"]} for r in con.execute("SELECT * FROM web_history WHERE user_id=? ORDER BY completed_at DESC LIMIT ?",(uid,HISTORY_LIMIT))]
    reviews={}
    for row in con.execute("SELECT * FROM web_reviews WHERE user_id=? ORDER BY created_at DESC LIMIT 1000",(uid,)):
        reviews.setdefault(row["recipe_id"],[]).append({"author":row["author"],"rating":row["rating"],"text":row["text"],"date":datetime.fromtimestamp(row["created_at"]/1000,tz=timezone.utc).strftime("%Y-%m-%d %H:%M UTC")})
    return {"user":public_user(user),"favorites":[r[0] for r in con.execute("SELECT recipe_id FROM web_favorites WHERE user_id=? ORDER BY created_at DESC",(uid,))],
      "customRecipes":[json.loads(r[0]) for r in con.execute("SELECT payload FROM web_custom_recipes WHERE user_id=? ORDER BY created_at DESC",(uid,))],
      "history":history,"reviews":reviews,
      "preferences":{"theme":preferences[0] if preferences else "system","motionPaused":bool(preferences[1]) if preferences else False}}


def read_json(environ):
    if environ.get("HTTP_ORIGIN") != ORIGIN or environ.get("HTTP_X_COOKBOOK_REQUEST") != "1" or environ.get("HTTP_SEC_FETCH_SITE","same-origin") not in {"same-origin","none"}:
        raise APIError(403,"Yêu cầu không cùng địa chỉ website.")
    if environ.get("CONTENT_TYPE","").split(";")[0].strip().lower()!="application/json":
        raise APIError(415,"Yêu cầu dữ liệu JSON.")
    try:
        size=int(environ.get("CONTENT_LENGTH","0"))
        if not 0<=size<=MAX_BODY:
            raise APIError(413,"Dữ liệu quá lớn.")
        data=json.loads(environ["wsgi.input"].read(size) or b"{}", parse_constant=lambda value: (_ for _ in ()).throw(ValueError("Invalid number")))
    except (ValueError,TypeError,UnicodeError) as e:
        raise APIError(400,"Dữ liệu JSON không hợp lệ.") from e
    if not isinstance(data,dict):
        raise APIError(400,"Dữ liệu không hợp lệ.")
    return data


def custom_recipe(data):
    title=clean_text(data.get("title"),"Tên món",160)
    category=data.get("category")
    if category not in CATEGORIES:
        raise APIError(400,"Danh mục không hợp lệ.")
    ingredients=data.get("ingredients"); steps=data.get("steps")
    if not isinstance(ingredients,list) or not 1<=len(ingredients)<=100 or not isinstance(steps,list) or not 1<=len(steps)<=100:
        raise APIError(400,"Cần từ 1 đến 100 nguyên liệu và bước nấu.")
    out_ingredients=[]
    for item in ingredients:
        if not isinstance(item,dict):
            raise APIError(400,"Nguyên liệu không hợp lệ.")
        amount=item.get("amount")
        if isinstance(amount,bool) or not isinstance(amount,(int,float)) or not 0<amount<=100000:
            raise APIError(400,"Số lượng nguyên liệu không hợp lệ.")
        out_ingredients.append({"name":clean_text(item.get("name"),"Nguyên liệu",160),"amount":amount,"unit":clean_text(item.get("unit",""),"Đơn vị",50,False),"note":clean_text(item.get("note",""),"Ghi chú",400,False)})
    out_steps=[]
    for i,item in enumerate(steps):
        if not isinstance(item,dict):
            raise APIError(400,"Bước nấu không hợp lệ.")
        timer=item.get("timer")
        if timer is not None:
            timer=integer(timer,"Thời gian bước",1,1440)
        out_steps.append({"step":i+1,"title":clean_text(item.get("title"),"Tên bước",160),"desc":clean_text(item.get("desc"),"Mô tả bước",3000),"timer":timer})
    device=clean_text(data.get("deviceName") or data.get("device") or "Bếp gia đình","Thiết bị",100)
    return {"id":"custom-"+uuid.uuid4().hex,"title":title,"category":category,"categoryName":clean_text(data.get("categoryName") or "Món gia đình","Danh mục",100),"device":device,"deviceName":device,"image":"",
       "description":clean_text(data.get("description",""),"Mô tả",1500,False),"prepTime":integer(data.get("prepTime"),"Thời gian chuẩn bị",0,1440),"cookTime":integer(data.get("cookTime"),"Thời gian nấu",0,1440),
       "difficulty":"Dễ làm","difficultyLevel":"easy","defaultServings":integer(data.get("defaultServings"),"Khẩu phần",1,100),
       "estimatedCost":integer(data.get("estimatedCost",0),"Chi phí",0,100000000),"rating":0,"ratingCount":0,"tags":["Món tự tạo"],"tips":[],"ingredients":out_ingredients,"steps":out_steps,"comments":[]}


def prune_history(con,uid):
    con.execute("DELETE FROM web_history WHERE user_id=? AND id NOT IN (SELECT id FROM web_history WHERE user_id=? ORDER BY completed_at DESC LIMIT ?)",(uid,uid,HISTORY_LIMIT))


def api(environ,path,method):
    if method=="GET" and path=="/api/health":
        with db_connection() as con:
            return 200,{"status":"ok","database":"SQLite","recipes":con.execute("SELECT COUNT(*) FROM web_recipe_catalog").fetchone()[0],"tips":con.execute("SELECT COUNT(*) FROM web_kitchen_tips").fetchone()[0],"deviceGuides":con.execute("SELECT COUNT(*) FROM web_device_guides").fetchone()[0],"images":con.execute("SELECT COUNT(*) FROM web_images").fetchone()[0],"recipeImages":con.execute("SELECT COUNT(*) FROM web_recipe_photo_map").fetchone()[0]},[]
    if method=="GET" and path=="/api/session":
        with db_connection() as con:
            return 200,account_data(con,current_user(con,environ)),[]
    if method!="POST":
        raise APIError(404,"Không tìm thấy API.")
    data=read_json(environ)
    with db_connection() as con:
        if path in {"/api/register","/api/login"}:
            mode,ident=identity(data); password=password_from(data,new=(path=="/api/register"))
            attempt_limit(con,"register" if path=="/api/register" else "login",10 if path=="/api/register" else 40,900)
            if path=="/api/register":
                name=clean_text(data.get("name"),"Họ và tên",80)
                hashed=hash_password(password)
                try:
                    con.execute("INSERT INTO web_users VALUES(?,?,?,?,?,?)",(uuid.uuid4().hex,name,mode,ident,hashed,now_ms()))
                except sqlite3.IntegrityError:
                    raise APIError(409,"Tài khoản đã tồn tại.")
                return 201,{"message":"Đăng ký thành công. Vui lòng đăng nhập."},[]
            key=guard_key("identity",mode+":"+ident)
            now=int(time.time())
            guard=guard_check(con,key,8,900,now)
            user=con.execute("SELECT * FROM web_users WHERE method=? AND identity=?",(mode,ident)).fetchone()
            # Hash even on an unknown identity to avoid easy timing-based enumeration.
            dummy="00000000000000000000000000000000:"+"0"*64
            valid=verify_password(password,user["password_hash"] if user else dummy)
            if not user or not valid:
                guard_count(con,key,guard,900,now)
                raise APIError(401,"Sai tài khoản hoặc mật khẩu.")
            con.execute("DELETE FROM web_login_guard WHERE identity_key=?",(key,))
            if not user["password_hash"].startswith("scrypt$"):
                con.execute("UPDATE web_users SET password_hash=? WHERE id=?",(hash_password(password),user["id"]))
            con.execute("DELETE FROM web_sessions WHERE expires_at<=?",(now,))
            old=cookie_token(environ)
            if old:
                con.execute("DELETE FROM web_sessions WHERE token_hash=?",(token_digest(old),))
            token=secrets.token_urlsafe(32)
            con.execute("INSERT INTO web_sessions VALUES(?,?,?)",(token_digest(token),user["id"],now+TTL))
            return 200,account_data(con,user),[("Set-Cookie",cookie_header(token,TTL))]
        if path=="/api/logout":
            old=cookie_token(environ)
            if old:
                con.execute("DELETE FROM web_sessions WHERE token_hash=?",(token_digest(old),))
            return 200,account_data(con,None),[("Set-Cookie",cookie_header())]
        user=current_user(con,environ)
        if not user:
            raise APIError(401,"Vui lòng đăng nhập.")
        uid=user["id"]
        if path=="/api/password":
            old_password=password_from(data,"currentPassword")
            new_password=password_from(data,"newPassword",new=True)
            if old_password==new_password:
                raise APIError(400,"Mật khẩu mới cần khác mật khẩu hiện tại.")
            key=guard_key("password-change",uid)
            now=int(time.time())
            guard=guard_check(con,key,8,900,now)
            if not verify_password(old_password,user["password_hash"]):
                guard_count(con,key,guard,900,now)
                raise APIError(401,"Mật khẩu hiện tại không đúng.")
            con.execute("UPDATE web_users SET password_hash=? WHERE id=?",(hash_password(new_password),uid))
            con.execute("DELETE FROM web_login_guard WHERE identity_key=?",(key,))
            con.execute("DELETE FROM web_sessions WHERE user_id=?",(uid,))
            token=secrets.token_urlsafe(32)
            con.execute("INSERT INTO web_sessions VALUES(?,?,?)",(token_digest(token),uid,now+TTL))
            return 200,account_data(con,user),[("Set-Cookie",cookie_header(token,TTL))]
        elif path=="/api/profile":
            name=clean_text(data.get("name"),"Họ và tên",80)
            con.execute("UPDATE web_users SET name=? WHERE id=?",(name,uid))
            user=con.execute("SELECT * FROM web_users WHERE id=?",(uid,)).fetchone()
        elif path=="/api/preferences":
            old=con.execute("SELECT theme,motion_paused FROM web_preferences WHERE user_id=?",(uid,)).fetchone()
            theme=data.get("theme",old[0] if old else "system")
            motion=data.get("motionPaused",bool(old[1]) if old else False)
            if theme not in {"system","light","dark"} or not isinstance(motion,bool):
                raise APIError(400,"Cài đặt không hợp lệ.")
            con.execute("INSERT INTO web_preferences VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET theme=excluded.theme,motion_paused=excluded.motion_paused",(uid,theme,int(motion)))
        elif path=="/api/history":
            recipe=recipe_for(con,uid,data.get("recipeId"))
            servings=integer(data.get("servings",4),"Khẩu phần",1,100)
            con.execute("INSERT INTO web_history VALUES(?,?,?,?,?,?)",(uuid.uuid4().hex,uid,recipe["id"],recipe["title"],now_ms(),servings))
            prune_history(con,uid)
        elif path=="/api/history/clear":
            con.execute("DELETE FROM web_history WHERE user_id=?",(uid,))
        elif path=="/api/favorites":
            recipe_id=recipe_for(con,uid,data.get("recipeId"))["id"]
            if data.get("favorite") is True:
                con.execute("INSERT OR IGNORE INTO web_favorites VALUES(?,?,?)",(uid,recipe_id,now_ms()))
            elif data.get("favorite") is False:
                con.execute("DELETE FROM web_favorites WHERE user_id=? AND recipe_id=?",(uid,recipe_id))
            else:
                raise APIError(400,"Trạng thái yêu thích không hợp lệ.")
        elif path=="/api/custom-recipes":
            if con.execute("SELECT COUNT(*) FROM web_custom_recipes WHERE user_id=?",(uid,)).fetchone()[0]>=300:
                raise APIError(400,"Đã đạt giới hạn 300 công thức cá nhân.")
            recipe=custom_recipe(data.get("recipe") if isinstance(data.get("recipe"),dict) else {})
            con.execute("INSERT INTO web_custom_recipes VALUES(?,?,?,?)",(recipe["id"],uid,now_ms(),dumps(recipe)))
        elif path=="/api/reviews":
            recipe_id=recipe_for(con,uid,data.get("recipeId"))["id"]
            rating=integer(data.get("rating"),"Đánh giá",1,5)
            text=clean_text(data.get("text"),"Nhận xét",1500)
            con.execute("INSERT INTO web_reviews VALUES(?,?,?,?,?,?,?)",(uuid.uuid4().hex,uid,recipe_id,user["name"],rating,text,now_ms()))
        elif path=="/api/import-demo":
            favorites=data.get("favorites",[]); history=data.get("history",[])
            if not isinstance(favorites,list) or len(favorites)>3000 or not isinstance(history,list) or len(history)>200:
                raise APIError(400,"Dữ liệu cũ không hợp lệ.")
            for rid in favorites:
                try: recipe=recipe_for(con,uid,rid)
                except APIError: continue
                con.execute("INSERT OR IGNORE INTO web_favorites VALUES(?,?,?)",(uid,recipe["id"],now_ms()))
            for item in history:
                if not isinstance(item,dict): continue
                try:
                    recipe=recipe_for(con,uid,item.get("recipeId"))
                    servings=integer(item.get("servings",4),"Khẩu phần",1,100)
                    timestamp=integer(item.get("completedAt"),"Ngày hoàn thành",0,now_ms())
                except (APIError,OverflowError,ValueError): continue
                if not con.execute("SELECT 1 FROM web_history WHERE user_id=? AND recipe_id=? AND completed_at=? AND servings=?",(uid,recipe["id"],timestamp,servings)).fetchone():
                    con.execute("INSERT INTO web_history VALUES(?,?,?,?,?,?)",(uuid.uuid4().hex,uid,recipe["id"],recipe["title"],timestamp,servings))
            prune_history(con,uid)
        else:
            raise APIError(404,"Không tìm thấy API.")
        return 200,account_data(con,user),[]


def public_script():
    with db_connection() as con:
        recipe_json="["+",".join(r[0] for r in con.execute("SELECT payload FROM web_recipe_catalog ORDER BY position"))+"]"
        tips_json="["+",".join(r[0] for r in con.execute("SELECT payload FROM web_kitchen_tips ORDER BY position"))+"]"
        devices_json="["+",".join(r[0] for r in con.execute("SELECT payload FROM web_device_guides ORDER BY position"))+"]"
        photo_map=dumps({r[0]:r[1] for r in con.execute("SELECT recipe_id,image_path FROM web_recipe_photo_map")})
    return ("const initialRecipes = "+recipe_json+";\nconst kitchenTips = "+tips_json+";\nconst cookbookCatalogFromSQLite = true;\nconst cookbookDevicesFromSQLite = "+devices_json+";\nconst cookbookPhotoOverridesFromSQLite = "+photo_map+";\n").encode()


def static_file(path):
    file=ROOT/"index.html" if path=="/" else ROOT/path.lstrip("/")
    suffix=file.suffix.lower()
    if suffix in IMAGE_MIME and (path=="/cookbook-logo.jpg" or path.startswith("/assets/")):
        relative=path.lstrip("/")
        if ".." in relative.split("/") or (path!="/cookbook-logo.jpg" and not file.resolve().is_relative_to((ROOT/"assets").resolve())):
            raise APIError(404,"Không tìm thấy ảnh.")
        with db_connection() as con:
            image=con.execute("SELECT content,mime_type FROM web_images WHERE path=?",(relative,)).fetchone()
        if not image:
            raise APIError(404,"Không tìm thấy ảnh.")
        return bytes(image[0]),image[1],"public, max-age=86400"
    if path not in {"/",*("/"+p for p in STATIC)}:
        if not path.startswith("/assets/") or file.suffix.lower() not in ASSET_TYPES or not file.resolve().is_relative_to((ROOT/"assets").resolve()):
            raise APIError(404,"Không tìm thấy trang.")
    if not file.is_file():
        raise APIError(404,"Không tìm thấy tệp.")
    content_type=mimetypes.guess_type(str(file))[0] or "application/octet-stream"
    if file.suffix in {".js",".html",".css",".svg"}:
        content_type+="; charset=utf-8"
    return file.read_bytes(),content_type,"public, max-age=86400" if path.startswith("/assets/") else "no-cache"


STATUS={200:"OK",201:"Created",400:"Bad Request",401:"Unauthorized",403:"Forbidden",404:"Not Found",405:"Method Not Allowed",409:"Conflict",413:"Payload Too Large",415:"Unsupported Media Type",429:"Too Many Requests",500:"Internal Server Error"}


def application(environ,start_response):
    path=environ.get("PATH_INFO","/"); method=environ.get("REQUEST_METHOD","GET")
    headers=[]; kind="application/json; charset=utf-8"; cache="no-store"
    try:
        if environ.get("REMOTE_ADDR") not in {"127.0.0.1","::1"} or environ.get("HTTP_HOST","").lower()!=HOST:
            raise APIError(403,"CookBook chỉ chạy trên máy cá nhân.")
        if path.startswith("/api/"):
            status,obj,headers=api(environ,path,method)
            body=dumps(obj).encode()
        elif method not in {"GET","HEAD"}:
            raise APIError(405,"Phương thức không được hỗ trợ.")
        elif path=="/recipes.js":
            status=200;body=public_script();kind="text/javascript; charset=utf-8";cache="no-cache"
        else:
            status=200;body,kind,cache=static_file(path)
    except APIError as error:
        status=error.status;body=dumps({"error":error.message}).encode()
    except Exception:
        log.exception("Request failed")
        status=500;body=dumps({"error":"Máy chủ gặp lỗi. Vui lòng thử lại."}).encode()
    headers += [("Content-Type",kind),("Content-Length",str(len(body))),("Cache-Control",cache),("X-Content-Type-Options","nosniff"),("X-Frame-Options","DENY"),("Referrer-Policy","no-referrer"),("Cross-Origin-Resource-Policy","same-origin"),("Permissions-Policy","camera=(), microphone=(), geolocation=()")]
    start_response(f"{status} {STATUS.get(status,'Error')}",headers)
    return [b"" if method=="HEAD" else body]


initialize()
if __name__=="__main__":
    from wsgiref.simple_server import make_server
    print("Private local CookBook: "+ORIGIN,flush=True)
    make_server("127.0.0.1",8081,application).serve_forever()
