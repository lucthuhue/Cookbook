# Tài khoản CookBook

Kiến trúc hiện tại sử dụng SQLite local, không sử dụng Supabase, Google hoặc Facebook OAuth.

1. Trên Windows chạy `start-local.cmd`.
2. Mở http://localhost:8081, đăng ký bằng email hoặc số điện thoại và mật khẩu tối thiểu 15 ký tự.
3. Đăng nhập bằng tài khoản đã đăng ký. Mật khẩu được băm scrypt và salt; không lưu mật khẩu rõ.
4. Đổi mật khẩu tại Hồ sơ & cài đặt > Bảo mật tài khoản. Sau khi đổi, các phiên cũ bị hủy.
5. Trên K23 chỉ dùng tài khoản trải nghiệm cục bộ của trình duyệt; không đăng ký bằng thông tin thật.

Email và số điện thoại chưa có xác minh OTP. Xem [SQLITE-SETUP.md](SQLITE-SETUP.md) để biết vị trí database và cách sao lưu.
