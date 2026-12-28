# CookBook — SQLite riêng trên máy cá nhân

## Kiến trúc

- **Windows / localhost:8081**: Backend Python, đăng ký/đăng nhập thật, SQLite riêng lưu tài khoản, lịch sử, yêu thích, nhận xét và công thức cá nhân.
- **K23 / EXP Cloud**: Chỉ giao diện tĩnh và dữ liệu công thức công khai trong JS/ảnh. Đăng ký/đăng nhập trải nghiệm bằng tên dùng thử và PIN thử; dữ liệu chỉ trong trình duyệt, không phải xác thực tài khoản thật.
- **GitHub**: Mã nguồn, schema SQL, công thức công khai và ảnh. Không có file SQLite ở phiên bản hiện tại. Hai file database mẫu và bản ZIP chứa chúng đã được bỏ khỏi nhánh hiện tại; các commit cũ vẫn có dữ liệu mẫu công khai. Không đưa database tài khoản lên GitHub.

## Chạy trên Windows

Cần Python 3.9 trở lên. Trong PowerShell **trên Windows**, không SSH:

```powershell
cd "$env:USERPROFILE\Cookbook-local"
git pull --ff-only
.\start-local.cmd
```

Giữ cửa sổ mở, truy cập http://localhost:8081. Kiểm tra http://localhost:8081/api/health.

Database: **%LOCALAPPDATA%\CookBook\cookbook.sqlite3**. Backend tự tạo file này nếu chưa có, nhập danh mục từ recipes.js và content-expansion.js, sao chép toàn bộ ảnh cục bộ từ assets dưới dạng BLOB vào web_images và liên kết ảnh đúng món qua web_recipe_photo_map. Ảnh dẫn từ website khác lưu URL/nguồn trong payload công thức, không tự tải ảnh ngoài. Backend local phục vụ ảnh cục bộ trực tiếp từ SQLite. Nếu file đã tồn tại, các tài khoản/lịch sử và bảng cũ được giữ nguyên. Mọi tài khoản mới cần mật khẩu tối thiểu 15 ký tự; tài khoản cũ vẫn đăng nhập bằng mật khẩu đã đăng ký. Có thể đổi mật khẩu trong Hồ sơ & cài đặt > Bảo mật tài khoản.

## Bảo mật

- scrypt với salt ngẫu nhiên riêng cho mỗi mật khẩu, không lưu mật khẩu rõ.
- Truy vấn SQLite tham số hóa, lọc dữ liệu riêng theo ID người dùng từ phiên đăng nhập.
- Cookie HttpOnly, SameSite=Strict và hết hạn tối đa 7 ngày; chỉ lưu hash token phiên trên SQLite.
- Backend chỉ chấp nhận kết nối loopback và Host/Origin local đúng cấu hình; POST JSON bắt buộc header X-CookBook-Request, có giới hạn số lần đăng ký, đăng nhập, đổi mật khẩu.
- Đổi mật khẩu xác nhận mật khẩu cũ, hủy các phiên cũ và tạo phiên mới.
- Database ngoài thư mục Git, không được phục vụ qua URL; POSIX dùng quyền 0600, Windows dựa vào quyền thư mục AppData. Không chạy backend dưới quyền admin nếu không cần.
- SQLite tiêu chuẩn không mã hóa toàn bộ file: bảo vệ máy, tài khoản hệ điều hành và bản sao lưu. Không cung cấp file database chứa tài khoản cho người khác.
- Đây là backend local cho dự án học tập, email/SĐT là định danh đăng nhập, chưa xác minh OTP, chưa kiểm thử bảo mật độc lập. Giao diện vẫn có tài nguyên công khai của CDN; không mở backend ra Internet.

## Cập nhật K23

Chỉ pull mã nguồn giao diện trên máy ảo. Không chạy deploy-exp.sh, không mở cổng 8081. Ví dụ từ Windows:

```powershell
ssh k23-abcdef "git -C ~/Cookbook pull --ff-only"
```

Nếu đã từng chạy dịch vụ cookbook-api trên K23, dừng và vô hiệu dịch vụ cũ bằng `systemctl --user disable --now cookbook-api.service` trên VM trước khi xác nhận chỉ dùng giao diện. Không xóa bất kỳ database runtime nào chưa kiểm tra và sao lưu riêng. Git pull xóa hai file .db mẫu và bản ZIP cũ được Git theo dõi khỏi cây làm việc hiện tại.

## Các bảng SQLite

- web_recipe_catalog, web_kitchen_tips, web_device_guides: danh mục công khai.
- web_images: đường dẫn, MIME, SHA-256, kích thước, dữ liệu ảnh BLOB. web_recipe_photo_map: liên kết mã món với ảnh cục bộ.
- web_users, web_sessions, web_login_guard: tài khoản, phiên và giới hạn đăng nhập.
- web_history, web_favorites, web_custom_recipes, web_reviews, web_preferences: dữ liệu riêng.

## Sao lưu riêng trên Windows

Dừng backend bằng Ctrl+C rồi sao chép cả dữ liệu bằng SQLite backup API (nhất quán kể cả khi còn WAL):

```powershell
py -3 -c "import sqlite3, pathlib, os; p=pathlib.Path(os.environ['LOCALAPPDATA'])/'CookBook'/'cookbook.sqlite3'; s=sqlite3.connect(p); b=sqlite3.connect(p.with_name('cookbook-backup.sqlite3')); s.backup(b); b.close(); s.close()"
```

Không tải bản sao lưu lên GitHub/K23.

Kiểm tra bảo mật bằng `py -3 tests/test_local_security.py`. Script tạo database thử nghiệm riêng, không dùng database tài khoản thật.
