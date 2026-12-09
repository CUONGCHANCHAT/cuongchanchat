# CƯỜNG CHÂN CHẤT (cuongchanchat_v1.1)
> **Tôn chỉ:** Sống thật · Sống tử tế · Sống có ích  
> **Tác giả:** Lăng Đình Cường

---

## 📖 Giới thiệu dự án
Trang web cá nhân và không gian truyền cảm hứng sống của chú **Lăng Đình Cường** (55 tuổi). Phiên bản **v1.1** mở rộng từ nền tảng v1.0, bổ sung đầy đủ hệ thống ô nhập liệu để người dùng tự do thêm **thông tin cá nhân (số điện thoại, địa chỉ, email, Zalo, ảnh đại diện)**, **tải lên nhiều hình ảnh kỷ niệm**, và **tự viết/đăng bài viết mới** kèm ảnh minh họa và trợ lý AI gợi ý nội dung.

---

## 📂 Cấu trúc thư mục
```
cuongchanchat_v1.1/
├── index.html            # Trang chủ chính với đầy đủ section, biểu mẫu bổ sung thông tin, ảnh & bài viết
├── css/
│   └── style.css         # Hệ thống giao diện Mộc/Sách/Đêm, layout lưới ảnh & form tương tác
├── js/
│   ├── main.js           # Logic IndexedDB/LocalStorage, nén ảnh, CRUD bài viết/ảnh/hồ sơ, xuất/nhập JSON
│   └── ai-assistant.js   # Trợ lý AI Chú Cường (đối thoại + gợi ý viết bài & chú thích ảnh)
├── standalone.html       # Bản đóng gói 1 file duy nhất chạy offline không cần server
├── CHANGELOG.md          # Nhật ký nâng cấp chi tiết từ v1.0 lên v1.1
└── README.md             # Hướng dẫn sử dụng dự án
```

---

## 🚀 Cách mở và trải nghiệm website

### Cách 1: Truy cập trực tuyến (GitHub Pages)
Mở trình duyệt và truy cập: https://cuongchanchat.github.io/cuongchanchat/

### Cách 2: Mở bản Offline 1 tệp duy nhất
Mở trực tiếp tệp [standalone.html](file:///C:/Users/dell/.gemini/antigravity/scratch/cuongchanchat_v1.1/standalone.html) bằng Chrome, Edge hoặc Cốc Cốc.

### Cách 3: Chạy qua máy chủ cục bộ
```bash
cd "C:\Users\dell\.gemini\antigravity\scratch\cuongchanchat_v1.1"
python -m http.server 8099
```

---

## 💡 Các tính năng nổi bật (v1.1)
1. **Bổ sung Bài viết mới & Ảnh minh họa (`#goc-viet`)**: Tự nhập tiêu đề, tác giả, số điện thoại, địa chỉ, ảnh bìa, nội dung; hỗ trợ sửa/xóa, lọc, tìm kiếm và nghe đọc toàn văn.
2. **Thư viện Hình ảnh & Kỷ niệm (`#thu-vien-anh`)**: Hỗ trợ chọn nhiều ảnh từ máy hoặc dán URL, gắn địa điểm, số điện thoại, chú thích và xem ảnh lớn dạng Lightbox.
3. **Hồ sơ Liên hệ & Danh bạ Lời nhắn (`#ket-noi`)**: Bổ sung/chỉnh sửa trực tiếp SĐT, địa chỉ, email, Zalo, ảnh đại diện; lưu trữ danh bạ lời nhắn kèm ảnh đính kèm.
4. **Trợ lý AI Chú Cường nâng cấp**: Đối thoại giọng đọc tiếng Việt, hướng dẫn thao tác và gợi ý dàn ý viết bài / chú thích ảnh chỉ với 1 nút bấm.
5. **Lưu trữ bền vững & Sao lưu JSON**: Lưu ảnh dung lượng lớn qua IndexedDB, hỗ trợ xuất/nhập toàn bộ dữ liệu sang file `.json`.
