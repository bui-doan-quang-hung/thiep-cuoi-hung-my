# Thiệp cưới online — Quang Hưng & Trà My (02.01.2027)

Trang tĩnh (HTML/CSS/JS), chạy trên GitHub Pages.

## Link gửi khách
- Nhà trai: `…/thiep-cuoi-hung-my/?nha=trai`
- Nhà gái: `…/thiep-cuoi-hung-my/?nha=gai`
- Ghi tên khách: thêm `&to=Tên khách`, ví dụ `?nha=gai&to=Cô%20Lan`
- Không có `?nha=` thì thiệp hiện nút chuyển Nhà Trai / Nhà Gái.

## Sửa thông tin
Mọi thông tin sự kiện, giờ, địa chỉ, danh sách ảnh album nằm trong `js/config.js`.

- Nhạc nền: chép file vào `assets/music.mp3` (chưa có file thì nút nhạc tự ẩn).
- Nhận xác nhận tham dự: điền URL Google Apps Script/Formspree vào `rsvpEndpoint`.
- Ảnh gốc để trong `image/` (không đưa lên git); ảnh web đã nén nằm ở `assets/photos` và `assets/thumbs`.
