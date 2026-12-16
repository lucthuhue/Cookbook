# Thiết lập tài khoản thật CookBook

Mã nguồn đã tích hợp giao diện Supabase Auth cho email, điện thoại, Google và Facebook. **Các nhà cung cấp chưa hoạt động thực tế cho đến khi được cấu hình**.

1. Tạo Supabase project và điền **Project URL** và **Publishable Key** trong `auth-config.js`. Đây là khóa công khai; không dùng service_role/secret key.
2. Trong Supabase Authentication, bật Email và Confirm email. Ở Email Templates > Confirm signup, đặt nội dung chứa `{{ .Token }}` để gửi mã 6 chữ số thay vì chỉ liên kết. Dùng Custom SMTP với địa chỉ gửi được xác minh để gửi đến người dùng thật.
3. Authentication > URL Configuration: đặt Site URL và cho phép địa chỉ website, ví dụ `http://localhost:8000/` và URL HTTPS khi triển khai.
4. Google OAuth: tạo Web OAuth Client ở https://console.cloud.google.com/; thêm callback URL do Supabase cung cấp vào Authorized redirect URIs. Đặt Client ID và Client Secret **trong Supabase Authentication > Providers > Google**, không đưa secret vào frontend. Nếu ở chế độ Testing, thêm test users.
5. Facebook OAuth: tạo Meta App tại https://developers.facebook.com/apps/; cấu hình Facebook Login, đặt Valid OAuth Redirect URIs theo callback của Supabase. Đặt App ID và App Secret **trong Supabase Authentication > Providers > Facebook**; không đưa secret vào frontend. Chuyển ứng dụng sang chế độ phù hợp để dùng công khai.
6. Điện thoại: bật Phone provider, cấu hình nhà cung cấp SMS được hỗ trợ, xác minh quyền gửi SMS tới Việt Nam và giới hạn/chi phí. Số 09xxxxxxxx được chuẩn hóa thành +849xxxxxxxx.
7. Chạy `python -m http.server 8000` trong thư mục gốc rồi mở `http://localhost:8000/`. Thử các luồng đăng ký, OTP đúng/sai, gửi lại mã, đăng nhập, đăng xuất, Google và Facebook.

Món yêu thích, công thức cá nhân vẫn lưu trên trình duyệt. Tài khoản LocalStorage cũ không được chuyển sang Supabase. Google/Facebook có thể tạo tài khoản lần đầu đăng nhập (không qua OTP CookBook). Chức năng quên mật khẩu hỗ trợ email, chưa hỗ trợ SMS. Cần cấu hình rate limits và chống lạm dụng trước khi công khai.

**Chưa thể kiểm chứng OTP/SMS/OAuth hoạt động thật** nếu thiếu project Supabase cùng cấu hình nhà cung cấp.
