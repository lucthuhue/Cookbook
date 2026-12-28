# CookBook: SQLite + EXP Cloud

Phiên bản này dùng Python WSGI + Gunicorn và SQLite. Không còn dùng mật khẩu demo trong localStorage cho tài khoản mới. Trang công thức đọc dữ liệu SQLite qua `/recipes.js`; các ảnh, giao diện, tìm kiếm, đồng hồ nấu vẫn sử dụng JavaScript và CSS hiện tại.

## Chạy SQLite trên máy cá nhân (Windows, khuyến nghị cho cấu hình hiện tại)

Mở thư mục CookBook **trên Windows**, không phải Terminal SSH vào máy ảo. Cần Python 3.9 trở lên; không cần cài Gunicorn hay venv cho chế độ local. Chạy `start-local.cmd` (hoặc `.\start-local.cmd` trong PowerShell), giữ cửa sổ mở, sau đó vào **http://localhost:8081**. Backend chỉ lắng nghe loopback, không mở ra Internet. Database nằm ở `%LOCALAPPDATA%\CookBook\cookbook.sqlite3`, ngoài thư mục Git. Đăng ký rồi đăng nhập trên địa chỉ local này.

K23 chỉ phục vụ giao diện tĩnh: đăng ký rồi đăng nhập tài khoản trải nghiệm bằng tên đăng nhập thử và PIN 6 chữ số. Chỉ dùng tên giả, PIN thử; không dùng email, số điện thoại hoặc mật khẩu thật. Tài khoản trải nghiệm và lịch sử được lưu riêng trong trình duyệt, PIN được băm với salt bằng Web Crypto; đây không phải xác thực bảo mật trên máy chủ. Tài khoản thật chỉ đăng ký/đăng nhập qua backend local. Website K23 không thể dùng database local qua localhost vì địa chỉ đó là máy của người truy cập. Không chạy deploy-exp.sh và không đổi port K23 nếu giữ mô hình local-only.

## Cài trên EXP Cloud (chỉ khi chủ dự án chọn lưu dữ liệu trên máy ảo)

1. Từ PowerShell chạy `ssh k23-abcdef`.
2. Trên VM:

   ```bash
   cd ~/Cookbook
   git pull --ff-only
   bash deploy-exp.sh
   ```

   Cần Python 3.9+ và module venv (Ubuntu: python3-venv); pip cần kết nối để cài Gunicorn. Script tạo một dịch vụ riêng `cookbook-api.service` tại cổng 8081, không dừng dịch vụ cũ ở 8080. Kiểm tra `curl http://127.0.0.1:8081/api/health` (status ok).
3. Trên EXP Cloud, đổi **port đích** của đúng tên miền `cookbook.expsolution.io` sang 8081 sau khi kiểm tra thành công. Nếu cấu hình Caddy riêng, trỏ reverse_proxy của đúng domain sang cổng 8081. Giữ HTTPS.
4. Mở website, Ctrl+F5. Đăng ký tài khoản mới rồi đăng nhập. Email/số điện thoại chỉ là định danh đăng nhập, chưa có xác thực OTP hoặc OAuth.

Nếu cần xem lỗi: `systemctl --user status cookbook-api.service` và `journalctl --user -u cookbook-api.service -n 50 --no-pager`. Dịch vụ systemd user có thể cần admin bật linger để chạy sau khi đăng xuất.

## Cơ sở dữ liệu

Mặc định: **~/.local/share/cookbook/cookbook.sqlite3**. Khi tạo lần đầu, server sao chép `cookbook.db` gốc nếu có, giữ toàn bộ bảng gốc và thêm các bảng web_*. Không thay đổi `cookbook.db` và `recipes.db` trong GitHub. **Không commit database đang chạy**, vì chứa thông tin tài khoản. Các bảng:

- web_recipe_catalog, web_kitchen_tips, web_device_guides: dữ liệu công thức, mẹo, thiết bị từ JavaScript gốc, đồng bộ khi tệp dữ liệu thay đổi.
- web_users, web_sessions, web_login_guard: tài khoản, mật khẩu băm scrypt với salt, phiên đăng nhập cookie HttpOnly và giới hạn thử đăng nhập.
- web_history: 200 lần hoàn thành món gần đây/tài khoản; web_favorites: sổ tay; web_custom_recipes: công thức cá nhân; web_reviews: nhận xét cá nhân; web_preferences: cài đặt.

Dữ liệu của mỗi tài khoản được lọc bằng phiên đăng nhập trên server. Tài khoản trên máy này khác tài khoản demo cũ: đăng ký lại với cùng định danh nếu muốn nhập lịch sử và món yêu thích demo cũ từ chính trình duyệt đó bằng nút nhập trong cài đặt. Không chuyển mật khẩu demo hoặc tự động chuyển công thức cá nhân demo; dữ liệu cũ vẫn trên thiết bị. Nhận xét và công thức cá nhân của tài khoản mới chỉ hiển thị cho chủ tài khoản.

## Sao lưu

Dùng SQLite backup API để sao lưu nhất quán khi dịch vụ đang chạy:

```bash
python3 - <<'PY'
import sqlite3
from pathlib import Path
p=Path.home()/'.local/share/cookbook/cookbook.sqlite3'
backup=p.with_name('cookbook-backup.sqlite3')
with sqlite3.connect(p) as source, sqlite3.connect(backup) as dest:
    source.backup(dest)
backup.chmod(0o600)
print(backup)
PY
```

Không phục vụ database, .git, CSV hoặc file ứng dụng backend qua HTTP. Sử dụng HTTPS ở reverse proxy, sao lưu riêng, hạn chế đăng ký bất thường ở proxy trước khi vận hành quy mô lớn. Đây là backend cho dự án lớp học; chưa có xác thực email/SMS, quy trình đặt lại mật khẩu, quản trị viên hay kiểm thử bảo mật độc lập.
