# NHẬT KÝ THAY ĐỔI & NÂNG CẤP (CHANGELOG) — CƯỜNG CHÂN CHẤT

## [cuongchanchat_v1.1] - 2026-12-05

### 🌟 Tổng quan nâng cấp
Phiên bản **v1.1** đáp ứng nhu cầu mở rộng tính tương tác hai chiều trên website `https://cuongchanchat.github.io/cuongchanchat/`, bổ sung đầy đủ các ô nhập liệu để người dùng có thể tự do thêm **thông tin cá nhân (số điện thoại, địa chỉ, email, Zalo, ảnh đại diện)**, **tải lên nhiều hình ảnh kỷ niệm**, và **tự viết/đăng bài viết mới** trực tiếp ngay trên trang.

### ✨ Các tính năng mới & Cải tiến nổi bật

#### 1. ✍️ Khung Thêm & Quản lý Bài viết mới (`#goc-viet`)
- **Biểu mẫu bổ sung bài viết đầy đủ**: Tiêu đề, chuyên mục, tác giả, số điện thoại liên hệ, địa chỉ/quê quán, tóm tắt ngắn, nội dung chi tiết.
- **Ảnh minh họa bài viết**: Hỗ trợ chọn ảnh trực tiếp từ máy tính/điện thoại (tự động nén tối ưu) hoặc dán link ảnh URL, có khung xem trước.
- **Chỉnh sửa & Xóa linh hoạt**: Bài viết người dùng tự đăng có nút Sửa (`✏️`), Xóa (`🗑️`), bộ lọc riêng *"📝 Đóng góp mới"*, tìm kiếm tức thì theo tên tác giả/địa chỉ/tiêu đề, và hỗ trợ nghe đọc giọng Việt + hỏi AI trong cửa sổ đọc toàn văn.

#### 2. 🖼️ Thư viện Hình ảnh & Khoảnh khắc Đời thường (`#thu-vien-anh`)
- **Tải lên nhiều ảnh cùng lúc** hoặc nhập URL ảnh kèm tên bức ảnh, người chia sẻ, số điện thoại, địa điểm chụp và câu chuyện/chú thích phía sau.
- **Chế độ xem ảnh lớn (Lightbox Modal)**: Xem chi tiết ảnh sắc nét, đầy đủ thông tin kèm nút tải ảnh về máy.

#### 3. 📇 Hồ sơ Thông tin Cá nhân & Danh bạ Kết nối nâng cao (`#ket-noi`)
- **Thẻ Hồ sơ có thể chỉnh sửa trực tiếp**: Bấm `✏️ Bổ sung / Sửa` để thêm hoặc cập nhật Số điện thoại, Địa chỉ, Email, Zalo/Facebook, Nghề nghiệp/Sở thích, Ảnh đại diện và Ghi chú cá nhân (đồng bộ hiển thị lên cả mục *Câu chuyện*).
- **Biểu mẫu Gửi thông tin & Lời nhắn mở rộng**: Bổ sung thêm các ô **Số điện thoại**, **Địa chỉ / Tỉnh thành**, **Thông tin thêm**, và **Đính kèm hình ảnh kỷ niệm**.
- **Danh bạ & Lời nhắn đã lưu**: Lưu trữ danh sách các liên hệ đã gửi ngay trên trang, hỗ trợ tải file `.txt` và gửi sang AI Chú Cường.

#### 4. 🤖 Trợ lý AI Chú Cường v1.1 (AI Integration)
- Bổ sung nút **"✨ AI gợi ý nội dung viết bài"** và **"✨ AI gợi ý chú thích ảnh"** giúp người dùng dễ dàng viết bài hoặc mô tả ảnh nhanh chóng.
- Cập nhật kho tri thức AI để hướng dẫn người dùng cách thêm SĐT, địa chỉ, hình ảnh, bài viết và sao lưu dữ liệu.

#### 5. 💾 Lưu trữ Dung lượng lớn & Sao lưu Đồng bộ (`.json`)
- Nâng cấp hệ thống lưu trữ sang **IndexedDB (`CuongChanChatDB_v1_1`)** kết hợp fallback `localStorage`, giúp lưu trữ nhiều hình ảnh mượt mà không bị giới hạn dung lượng 5MB.
- Thêm thanh **Sao lưu & Khôi phục dữ liệu**: Xuất toàn bộ hồ sơ, bài viết, hình ảnh, danh bạ và sổ biết ơn ra tệp `.json` và khôi phục lại chỉ với 1 click.

---

## [cuongchanchat_v1.0] - 2026-11-14

### 🌟 Tổng quan
Phiên bản website hoàn chỉnh, hiện đại hóa và nâng tầm từ bản thảo ban đầu `blog_cuong_chan_chat.index.html`. Dự án chuyển đổi từ một trang HTML đơn lẻ thành một website chuyên nghiệp, thẩm mỹ cao, bổ sung hệ sinh thái tương tác phong phú và **tích hợp Trợ lý Trí tuệ Nhân tạo (AI Chân Chất)**.

### ✨ Các tính năng nền tảng v1.0
- **Trợ lý AI Chân Chất (Interactive AI Assistant Module)**: Hộp thoại chat nổi, đọc giọng nói tiếng Việt (`speechSynthesis`), Quick Chips và lưu lịch sử `localStorage`.
- **Hệ thống 6 bài viết toàn văn & Modal đọc sách**: Bộ lọc chuyên mục, tìm kiếm thời gian thực, thả tim.
- **Trình phát âm thanh thiên nhiên (Web Audio API)**: Tiếng gió thông reo & chuông thiền 528Hz 100% offline.
- **Sổ tay biết ơn tương tác (Gratitude Journal)**.
- **3 chế độ hiển thị**: Mộc (`Light`), Sách (`Sepia`), Đêm (`Dark`), cùng nút chỉnh cỡ chữ `A-`/`A+`.
