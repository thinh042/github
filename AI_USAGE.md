# Báo Cáo Sử Dụng Công Cụ Trợ Lý AI (AI Usage Report)

1. Em có sử dụng AI không?
- Có sử dụng trợ lý ngôn ngữ AI để đồng hành xây dựng cấu trúc móng cho dự án.

2. AI đã hỗ trợ phần nào?
- Hỗ trợ xây dựng cấu trúc mảng dữ liệu mẫu courses gồm 10 khóa học công nghệ có đầy đủ tiêu đề, hình ảnh trực quan, danh mục và cấp độ đào tạo.
- Hỗ trợ tư duy viết khung các hàm xử lý sự kiện trong file main.js như: render danh sách khóa học động, tìm kiếm, bộ lọc đa điều kiện, quản lý đóng/mở Bootstrap Modal và xử lý đồng bộ mảng LocalStorage.
- Hỗ trợ định hướng các điều kiện kiểm tra form validation (kiểm tra rỗng, độ dài ký tự, định dạng email, số điện thoại).

3. Prompt đã sử dụng
- **Prompt 1:** *"Tạo giúp tôi một mảng JavaScript mẫu gồm 10 khóa học lập trình có các trường id, title, category (Frontend, Backend, Design, Tools), level (Beginner, Intermediate, Advanced), image sử dụng link Unsplash, date, shortDescription và detail để làm bài tập lớn."*
- **Prompt 2:** *"Viết khung hàm JavaScript thuần để lắng nghe sự kiện submit form, kiểm tra họ tên không rỗng trên 3 ký tự, email đúng định dạng, số điện thoại 9-11 số, hiển thị invalid-feedback của Bootstrap và nếu hợp lệ thì lưu vào LocalStorage."*

4. Em đã chỉnh sửa gì sau khi AI sinh code?
- Thay đổi toàn bộ tông màu chủ đạo hệ thống CSS sang màu xanh ngọc (Teal) và màu cam (Orange) theo nhận diện thương hiệu độc quyền của Edubox.
- Sửa lại toàn bộ các class khoảng cách (margins, paddings) và Bootstrap Grid để giao diện hiển thị mượt mà, không bị vỡ layout responsive trên thiết bị di động.
- Cấu trúc lại đường dẫn hình ảnh cục bộ (local path) thay cho link online để đảm bảo không bị lỗi mất ảnh khi deploy lên GitHub Pages.

5. Phần nào em tự viết?
- Tự thiết kế toàn bộ cấu trúc giao diện HTML5 bằng các thẻ ngữ nghĩa (Semantic) như nav, main, section, footer trên cả 4 trang (index.html, courses.html,register.html, registrations.html).
- Tự viết các thuộc tính CSS custom trong file style.css để tạo các hiệu ứng rê chuột (Hover effects) mượt mà cho các thẻ Card khóa học và nút bấm.
- Tự tay thực hiện cấu trúc thư mục, khởi tạo Git Repository, đẩy mã nguồn lên GitHub và cấu hình public website chạy thực tế bằng GitHub Pages.

6. Em học được gì từ quá trình dùng AI?
- Hiểu rõ hơn về cách tối ưu hóa các phương thức xử lý mảng trong JavaScript như filter(), .map(), .find() khi tương tác với giao diện thực tế.
- Biết cách kết hợp linh hoạt giữa các tiện ích (utilities) có sẵn của Bootstrap 5 với CSS tùy biến cá nhân để tạo ra giao diện chỉn chu, hiện đại.
- Học được tư duy chia nhỏ bài toán lớn thành các hàm (function) độc lập để dễ quản lý, bảo trì và sửa lỗi code.