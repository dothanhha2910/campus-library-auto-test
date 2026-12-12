# Test case

Các test case end-to-end / kiểm thử hệ thống của **Campus Library**, mỗi nhóm chức năng một file. Mỗi case có
các bước được đánh số kèm kết quả mong đợi và được hiện thực bằng đúng một flow Playwright tự động trong
[`tests/flows/`](../../tests/flows). Case `TC-nn` được tự động hóa thành `FLOW-nn`.

**24 case, 24 flow tự động, tất cả đều đạt trên ứng dụng ở trạng thái mặc định.**
Chỉ những hành vi mà ứng dụng hiện thực đúng mới được tự động hóa; xem
[Lỗi đã biết](#lỗi-đã-biết-không-tự-động-hóa) để biết phần nào bị loại trừ và lý do.

| File | Nhóm | Case |
|---|---|---|
| [01-authentication.md](01-authentication.md) | Form đăng ký và đăng nhập, khóa tài khoản, Google SSO, kiểm soát truy cập, hợp đồng REST | TC-06, 07, 20, 21, 22, 24 |
| [02-book-catalogue.md](02-book-catalogue.md) | Tìm kiếm, sắp xếp, bộ lọc, giao diện theo vai trò, quản lý sách của quản trị viên | TC-08 .. 13 |
| [03-borrowing.md](03-borrowing.md) | Mượn, trả, tiền phạt, lịch sử mượn, công cụ quản lý khoản mượn của quản trị viên | TC-01, 02, 04, 05, 14, 15 |
| [04-profile.md](04-profile.md) | Hồ sơ, đổi mật khẩu, xóa tài khoản | TC-03, 23 |
| [05-administration.md](05-administration.md) | Tất cả khoản mượn, người dùng, kiểm soát tài khoản, dashboard | TC-16 .. 19 |

Cách các case ánh xạ tới tài liệu kiểm thử thủ công của nhóm (386 case) nằm trong
[`../test-document-coverage.md`](../test-document-coverage.md).

## Lỗi đã biết (không tự động hóa)

Ứng dụng chứa các lỗi (được đăng ký trong `backend/src/bugs.js` của repo ứng dụng, cùng với
hai lỗi front-end). Các flow phụ thuộc vào hành vi đúng ở những vùng này sẽ thất bại trên ứng dụng, nên chúng
**không thuộc bộ kiểm thử**; các case thủ công tương ứng được liệt kê trong tài liệu độ phủ ("Blocked by defect").

| Lỗi | Hành vi |
|---|---|
| AUTH-1 | Mật khẩu 7 ký tự được chấp nhận khi đăng ký (tối thiểu là 8) |
| AUTH-2 | Bộ đếm đăng nhập thất bại không được đặt lại khi đăng nhập thành công |
| AUTH-3 | Tài khoản bị khóa vẫn chấp nhận mật khẩu đúng |
| AUTH-4 | Tài khoản bị vô hiệu hóa vẫn đăng nhập được bằng Google |
| BOOK-1 | Tổng số trang tính sai (17 kết quả hiển thị 2 trang thay vì 3) |
| BOOK-2 | `%` và `_` trong tìm kiếm bị coi là ký tự đại diện |
| BOOK-3 | ISBN 11 và 12 chữ số được chấp nhận |
| BOOK-4 | Sửa sách đặt lại số bản còn lại bằng tổng mới, bỏ qua số bản đang được mượn |
| BOOK-5 | SQL injection qua bộ lọc category |
| LOAN-1 | Khoản mượn đang hoạt động thứ tư được chấp nhận |
| LOAN-2 | Tiền phạt không bị giới hạn ở mức $20 |
| LOAN-3 | Gia hạn tính hạn trả từ hôm nay thay vì kéo dài thêm 7 ngày |
| LOAN-4 | Thành viên có thể trả khoản mượn của thành viên khác |
| LOAN-5 | Một khoản mượn có thể được trả hai lần (tồn kho bị tăng ảo) |
| PROF-1 | Đổi mật khẩu không áp dụng quy tắc "một chữ cái và một chữ số" |
| PROF-2 | Tài khoản đang có sách mượn vẫn có thể bị xóa |
| ADM-1 | Token hiện có của người dùng bị vô hiệu hóa vẫn dùng được |
| ADM-2 | Quản trị viên có thể vô hiệu hóa chính tài khoản của mình |
| ADM-3 | Các khoản mượn đã trả nhưng quá hạn được tính là quá hạn trên dashboard |
| ADM-4 | Bộ lọc vai trò bị bỏ qua khi có cả từ khóa tìm kiếm |
| (front-end) | Làm mới trang, hoặc nhấn Back, sau khi đăng xuất sẽ mở lại ứng dụng ở trạng thái đã đăng nhập |

Khi một lỗi được sửa, hãy thêm flow tương ứng (các case của tài liệu kiểm thử cung cấp các bước) và xóa
lỗi đó khỏi danh sách này.

## Mẫu case

```
ID / Title
Requirements | Priority | Type
Preconditions
Steps (numbered) with expected result per step
Automated as: FLOW-nn (spec file)
```
