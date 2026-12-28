"""Run against a new temporary DB, never the owner's actual SQLite."""
import hashlib
import io
import json
import os
import pathlib
import sqlite3
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))


def run():
    with tempfile.TemporaryDirectory(prefix="cookbook-security-test-") as directory:
        os.environ["COOKBOOK_DB"] = str(pathlib.Path(directory) / "test.sqlite3")
        os.environ["COOKBOOK_DATA_DIR"] = directory
        os.environ["COOKBOOK_ORIGIN"] = "http://localhost:8081"
        import server

        def request(path, data=None, cookie="", status=200, **overrides):
            payload=json.dumps(data or {}).encode()
            env={"PATH_INFO":path,"REQUEST_METHOD":"GET" if data is None else "POST",
                 "HTTP_HOST":"localhost:8081","REMOTE_ADDR":"127.0.0.1",
                 "HTTP_ORIGIN":server.ORIGIN,"HTTP_X_COOKBOOK_REQUEST":"1",
                 "HTTP_SEC_FETCH_SITE":"same-origin","HTTP_COOKIE":cookie,
                 "CONTENT_TYPE":"application/json","CONTENT_LENGTH":str(len(payload)),
                 "wsgi.input":io.BytesIO(payload)}
            env.update(overrides)
            response={}
            def start(code,headers):
                response.update(status=int(code.split()[0]),headers=dict(headers))
            raw=b"".join(server.application(env,start))
            assert response["status"]==status,(path,response["status"],raw[:200])
            return (json.loads(raw) if response["headers"]["Content-Type"].startswith("application/json") else raw),response["headers"]

        def login(person):
            state,headers=request("/api/login",person)
            assert "HttpOnly" in headers["Set-Cookie"] and "SameSite=Strict" in headers["Set-Cookie"]
            return state,headers["Set-Cookie"].split(";")[0]

        health,_=request("/api/health")
        assert health["recipes"]>=2631 and health["images"]>0 and health["recipeImages"]>0
        print("CATALOG:",health)
        photo_path="assets/backgrounds/scrolling-table.webp"
        image,headers=request("/"+photo_path)
        assert headers["Content-Type"]=="image/webp"
        with sqlite3.connect(server.DB) as con:
            saved,sha=con.execute("SELECT content,sha256 FROM web_images WHERE path=?",(photo_path,)).fetchone()
            assert saved==image==(ROOT/photo_path).read_bytes() and hashlib.sha256(image).hexdigest()==sha
        for path in ("/cookbook.db","/recipes.db","/server.py","/schema.sql","/.git/config"):
            request(path,status=404)
        request("/api/health",status=403,HTTP_HOST="outside.example:8081")
        request("/api/health",status=403,REMOTE_ADDR="192.0.2.100")
        request("/api/register",{},status=403,HTTP_ORIGIN="https://outside.example")
        request("/api/register",{},status=403,HTTP_X_COOKBOOK_REQUEST="")
        a={"name":"Test A","method":"email","identity":"test-a@example.test","password":"Local-Test-Password-123"}
        b={"name":"Test B","method":"email","identity":"test-b@example.test","password":a["password"]}
        request("/api/register",{**a,"password":"short-password"},status=400)
        request("/api/register",a,status=201)
        request("/api/register",b,status=201)
        request("/api/register",a,status=409)
        _,cookie=login(a)
        _,other_cookie=login(b)
        _,second_session=login(a)
        recipe="ma001-pho-bo"
        request("/api/history",{"recipeId":recipe,"servings":2},cookie)
        request("/api/favorites",{"recipeId":recipe,"favorite":True},cookie)
        other,_=request("/api/session",cookie=other_cookie)
        assert not other["history"] and not other["favorites"]
        with sqlite3.connect(server.DB) as con:
            hashed=[r[0] for r in con.execute("SELECT password_hash FROM web_users")]
            assert len(hashed)==2 and hashed[0]!=hashed[1] and all(h.startswith("scrypt$") and a["password"] not in h for h in hashed)
            assert con.execute("PRAGMA integrity_check").fetchone()[0]=="ok"
        changed="New-Local-Password-456"
        request("/api/password",{"currentPassword":"bad-password","newPassword":changed},cookie,status=401)
        _,headers=request("/api/password",{"currentPassword":a["password"],"newPassword":changed},cookie)
        new_cookie=headers["Set-Cookie"].split(";")[0]
        for old in (cookie,second_session):
            state,_=request("/api/session",cookie=old)
            assert state["user"] is None
        state,_=request("/api/session",cookie=new_cookie)
        assert state["user"]["identity"]==a["identity"] and len(state["history"])==1
        request("/api/login",a,status=401)
        login({**a,"password":changed})
        # Old version's salted hash remains usable and upgrades on login.
        legacy_password="Legacy-8"
        salt=b"0123456789abcdef"
        legacy_hash=salt.hex()+":"+server.derive_password(legacy_password,salt).hex()
        with sqlite3.connect(server.DB) as con:
            con.execute("INSERT INTO web_users VALUES(?,?,?,?,?,?)",("legacy-id","Legacy","email","legacy@example.test",legacy_hash,server.now_ms()))
        _,legacy_cookie=login({"method":"email","identity":"legacy@example.test","password":legacy_password})
        with sqlite3.connect(server.DB) as con:
            assert con.execute("SELECT password_hash FROM web_users WHERE id='legacy-id'").fetchone()[0].startswith("scrypt$")
        server.initialize()
        state,_=request("/api/session",cookie=new_cookie)
        assert len(state["history"])==1 and state["favorites"]==[recipe]
        for _ in range(8):
            request("/api/login",{"method":"email","identity":"unknown@example.test","password":"Fake-local-pass-123"},status=401)
        request("/api/login",{"method":"email","identity":"unknown@example.test","password":"Fake-local-pass-123"},status=429)
        request("/api/logout",{},new_cookie)
        state,_=request("/api/session",cookie=new_cookie)
        assert state["user"] is None
        print("PASS: SQLite images, account isolation, private routes, local-only Host/Origin, password hashing/change, legacy compatibility, rate limit, persistent history and logout.")


if __name__=="__main__":
    run()
