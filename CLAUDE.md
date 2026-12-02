# TravelVN

Website du lịch (trang khách + admin panel + crawler). Dự án portfolio, xem [README.md](README.md) để biết chức năng.

## Stack
- PHP (code tương thích 7.4+, máy local chạy PHP 8.3 qua Laragon) · **CodeIgniter 3.1.13** · MySQL · Bootstrap · jQuery
- Crawler: `symfony/dom-crawler` + `symfony/css-selector` (Composer)
- Local URL: `http://travelvn.test/` · DB: `travel_hn` (root, mật khẩu rỗng)

## Cấu trúc
- `application/controllers/` — controller trang khách + admin; `crawler/Brand.php` là crawler
- `application/core/MY_Controller.php` — `Admin_Controller` kiểm tra session + role; controller admin phải kế thừa nó
- `application/models/` — mỗi bảng một `*_model.php`, truy vấn qua Query Builder
- `application/views/site/` (khách), `application/views/admin/` (quản trị), `partials/` dùng chung
- `application/config/routes.php` — bảng định tuyến, có comment giải thích từng nhóm
- `database/travel_hn.sql` — dump đầy đủ + dữ liệu mẫu; `database/migrations/YYYY-MM-DD_<mo-ta>.sql` — thay đổi schema

## Quy ước
- Comment trong code viết **tiếng Việt**, theo phong cách đang có.
- Route admin theo mẫu: `admin/<bang>`, `admin/<bang>/(:num)` (offset), `add`, `edit.../(:num)`, `delete.../(:num)` (chỉ POST).
- Truy vấn DB dùng Query Builder / binding, không nối chuỗi SQL từ input. Output trong view phải escape (`html_escape`).
- Form POST giữ CSRF của CI; mật khẩu dùng `password_hash` / `password_verify`.
- Đổi schema: tạo file mới trong `database/migrations/` (đặt tên theo ngày) **và** cập nhật `database/travel_hn.sql`.

## Không được làm
- Không sửa `system/` (core CodeIgniter) hay `vendor/`.
- Không commit `application/config/database.php` với mật khẩu thật, không commit file `.env`/secret.
- Không thêm dòng Claude co-author vào commit/PR.

## Kiểm tra
- Không có test tự động. Sau khi sửa PHP: `php -l <file>` (hook PostToolUse tự chạy), rồi mở trang trên `http://travelvn.test/` để kiểm tra.
