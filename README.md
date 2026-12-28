# 🍳 Bếp Việt (CookBook) - Nền Tảng 2.631 Công Thức Món Ăn Chuẩn Vị Việt Nam

Chào mừng bạn đến với **Bếp Việt (CookBook)** – Nền tảng tra cứu và hướng dẫn nấu ăn gia đình chuẩn vị Việt Nam với kho tàng dữ liệu đồ sộ gồm **2.631 công thức món ăn** và **84 bí quyết mẹo vặt nhà bếp chuyên sâu**.

---

## 🌟 Tính Năng Nổi Bật

- 🍲 **2.631 Công Thức Chuẩn Vị**: Đầy đủ định lượng nguyên liệu, các bước chế biến từng bước chi tiết, thời gian chuẩn bị & thời gian nấu, khẩu phần ăn và độ khó.
- 📸 **Ảnh món ăn có nguồn tham khảo**: Mỗi công thức có ảnh minh họa; các ảnh bổ sung dẫn nguồn Wikimedia Commons và ghi thông tin giấy phép.
- 🔍 **Tìm Kiếm Tiếng Việt Thông Minh**: Tự động nhận diện có dấu hoặc không dấu (vd: `thit kho`, `pho bo`, `canh chua`...), tìm kiếm tức thì theo nguyên liệu, thiết bị nấu hoặc tên món.
- ⚡ **Bộ Lọc Đa Chiều Hiện Đại**:
  - **Theo Danh Mục**: Món Kho (607 món), Món Canh (574 món), Món Xào/Rang (485 món), Chiên & Nướng (341 món), Cơm & Xôi (237 món), Bún/Phở/Món Nước (231 món), Bánh & Ăn Vặt (85 món), Món Chay (29 món), Thức Uống (15 món).
  - **Theo Thiết Bị Gia Dụng**: Nồi chiên không dầu (280 món), Chảo chống dính (861 món), Xửng hấp (149 món), Nồi đất (316 món), Nồi hầm/canh (649 món).
  - **Theo Thời Gian & Độ Khó**: Nấu nhanh dưới 30 phút, 60 phút, món kỳ công.
- 💡 **84 Cẩm Nang Mẹo Vào Bếp**: Phân loại theo Sơ chế, Khử mùi, Nước dùng, Chiên nướng, Bảo quản thực phẩm.
- 🎨 **Giao Diện Sạch Đẹp & Tối Ưu**: Thiết kế hiện đại hỗ trợ Dark Mode / Light Mode, thân thiện với cả máy tính và điện thoại.

---

## 🗄️ Cấu Trúc Dữ Liệu & Tệp Dự Án

| Tệp | Mô Tả |
| :--- | :--- |
| `index.html` | Giao diện web chính của ứng dụng |
| `app.js` | Logic tìm kiếm, lọc danh mục, phân trang và tương tác UI |
| `recipes.js` | Bộ dữ liệu gốc 2.604 công thức món ăn và 40 mẹo nấu ăn |
| `schema.sql`, `server.py` | Tạo SQLite riêng trên máy cá nhân; công thức, ảnh BLOB và dữ liệu tài khoản |
| `2500_cong_thuc_nau_an.xlsx` | Bảng tính Excel chuẩn hóa 19 cột thông tin |
| `2500_excel_recipes.csv` | File dữ liệu CSV chuẩn UTF-8 with BOM |
| `dienmayxanh_recipes.json` | Dữ liệu định dạng JSON chuẩn REST API |

---

## Hướng dẫn sử dụng

- **Máy cá nhân Windows:** chạy `start-local.cmd`, mở http://localhost:8081 để đăng ký và đăng nhập thật. SQLite tự tạo ngoài thư mục Git, trong `%LOCALAPPDATA%\CookBook\cookbook.sqlite3`.
- **K23:** chỉ chạy giao diện tĩnh. Dữ liệu công khai là JS và ảnh; không triển khai SQLite. Tài khoản trải nghiệm chỉ lưu trong trình duyệt.
- Xem [SQLITE-SETUP.md](SQLITE-SETUP.md) để biết cách bảo mật, cập nhật và sao lưu.

## 📜 Bản Quyền & Tác Giả

- Dự án được phát triển và chuẩn hóa bởi **Bếp Việt (CookBook Team)**.
- Dữ liệu ẩm thực được sưu tầm, chuẩn hóa từ cẩm nang ẩm thực Việt Nam, Cookpad và cộng đồng người nội trợ Việt.


### Ảnh và khử trùng lặp

Danh mục đã được rà soát theo tên món để loại bỏ các bản ghi trùng chính xác. 8 món đặc sản mới có ảnh từ Wikimedia Commons; nguồn và giấy phép được ghi trong `assets/recipe-image-attributions.md`.


Công thức mới được đối chiếu với nguồn web theo từng món; đường dẫn công thức và ghi công ảnh được lưu tại `assets/recipe-image-attributions.md`.
