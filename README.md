# Smart Home Web Demo

Dự án **Smart Home Web Demo** là giao diện mô phỏng hệ thống nhà thông minh, được xây dựng bằng **HTML, CSS và JavaScript**.  
Website cho phép người dùng chuyển đổi giữa các khu vực trong nhà như **Phòng Khách**, **Phòng Ngủ** và **Phòng Bếp**, đồng thời thao tác với một số thiết bị mô phỏng như đèn, điều hòa, lò nướng và tủ lạnh.

## Mục tiêu dự án

Dự án được thực hiện nhằm mô phỏng giao diện điều khiển nhà thông minh trên nền web, giúp người học hiểu cách xây dựng bố cục giao diện, xử lý sự kiện bằng JavaScript và điều khiển trạng thái thiết bị thông qua các nút bấm, slider và chế độ giao diện sáng/tối.

## Chức năng chính

- Giao diện điều khiển nhà thông minh.
- Chuyển trang giữa các khu vực:
  - Phòng Khách
  - Phòng Ngủ
  - Phòng Bếp
- Bật/tắt đèn bằng nút điều khiển.
- Điều chỉnh độ sáng bằng thanh trượt.
- Hiển thị mô phỏng nhiệt độ và độ ẩm.
- Chuyển đổi chế độ sáng/tối.
- Lưu trạng thái giao diện tối bằng `localStorage`.

## Cấu trúc thư mục

```text
smart-home/
│
├── README.md
├── index.html
├── phongkhach.html
├── phongngu.html
├── phongbep.html
├── style.css
└── app.js
