# Mượn sách - ca kiểm thử

Yêu cầu: LOAN-01 Mượn sách, LOAN-02 Sách tôi mượn, LOAN-03 Trả sách và tiền phạt, LOAN-05 Công cụ đặt hạn trả, LOAN-06 Tất cả lượt mượn.
Quy tắc phạt: $0.50 cho mỗi ngày quá hạn đã bắt đầu. Thời hạn mượn 14 ngày.
(Gia hạn, giới hạn 3 lượt mượn và mức phạt tối đa $20 không được tự động hóa: xem các lỗi đã biết trong [README.md](README.md).)

| ID | Tiêu đề | Yêu cầu | Tự động hóa bằng |
|---|---|---|---|
| TC-01 | Thành viên mới: đăng ký, mượn sách, kiểm tra lượt mượn và hồ sơ, đăng nhập lại | AUTH-01, LOAN-01, LOAN-02, PROF-01 | FLOW-01 (`member-journey.spec.ts`) |
| TC-02 | Bản cuối cùng được chuyển từ thành viên này sang thành viên khác | LOAN-01, LOAN-03 | FLOW-02 (`member-journey.spec.ts`) |
| TC-04 | Các tab lịch sử mượn theo dõi một lượt mượn từ quá hạn đến đã trả | LOAN-02, LOAN-03, PROF-01 | FLOW-04 (`loan-flows.spec.ts`) |
| TC-05 | Quản trị viên tìm, đổi hạn trả và trả sách cho lượt mượn của thành viên | LOAN-02, LOAN-05, LOAN-06 | FLOW-05 (`loan-flows.spec.ts`) |
| TC-14 | Trả đúng hạn: hạn 14 ngày, không phạt, khôi phục tồn kho | LOAN-01, LOAN-03 | FLOW-14 (`borrowing-flows.spec.ts`) |
| TC-15 | Phân trang lịch sử mượn: sáu lượt mỗi trang, mới nhất trước | LOAN-02 | FLOW-15 (`borrowing-flows.spec.ts`) |

---

## TC-01 Thành viên mới: đăng ký, mượn sách, kiểm tra lượt mượn và hồ sơ, đăng nhập lại
- **Điều kiện tiên quyết:** Một cuốn sách có 2 bản; dữ liệu duy nhất của một thành viên mới.

| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Đăng ký thành viên mới | "Account created. Welcome!"; đã đăng nhập |
| 2 | Tìm theo tên sách | Chỉ hiển thị đúng cuốn sách đó |
| 3 | Nhấn *Borrow* | Toast thành công; số bản còn lại 1 of 2 |
| 4 | Mở My Loans | Lượt mượn được liệt kê với trạng thái "Borrowed" |
| 5 | Mở Profile | Tổng lượt mượn 1, lượt mượn đang hoạt động 1, tiền phạt đã trả $0 |
| 6 | Đăng xuất, đăng nhập lại, mở My Loans | Vẫn là lượt mượn duy nhất đó |

## TC-02 Bản cuối cùng được chuyển từ thành viên này sang thành viên khác
- **Điều kiện tiên quyết:** Một cuốn sách có đúng 1 bản; các thành viên A và B.

| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | A mượn cuốn sách | Số bản còn lại 0 of 1; *Borrow* bị vô hiệu hóa |
| 2 | B đăng nhập và tìm cuốn sách | *Borrow* bị vô hiệu hóa với B |
| 3 | A trả sách (My Loans) | Toast "Book returned" |
| 4 | B tìm cuốn sách | Số bản còn lại 1 of 1 |
| 5 | B mượn sách | Thành công; số bản còn lại 0 of 1 |

## TC-04 Các tab lịch sử mượn theo dõi một lượt mượn từ quá hạn đến đã trả
- **Điều kiện tiên quyết:** Một thành viên có một lượt mượn đã trả, một đang hoạt động và một quá hạn (trễ 3 ngày 12 giờ).

| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Mở My Loans | Cả ba lượt mượn được liệt kê |
| 2 | Chọn tab *Active*, rồi *Overdue* | Chỉ lượt mượn đang hoạt động; chỉ lượt mượn quá hạn |
| 3 | Trả lượt mượn quá hạn | Toast hiển thị "Fine charged: $2.00" (4 ngày đã bắt đầu x $0.50) |
| 4 | Chọn tab *Overdue* | Thông báo trống |
| 5 | Chọn tab *Returned* | Lượt mượn đã trả trước đó và lượt vừa trả |
| 6 | Mở Profile | Tổng lượt mượn 3, đang hoạt động 1, tiền phạt đã trả $2 |

## TC-05 Quản trị viên tìm, đổi hạn trả và trả sách cho lượt mượn của thành viên
| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Thành viên mượn một cuốn sách | Thành công |
| 2 | Quản trị viên mở All loans, tìm theo e-mail của thành viên | Lượt mượn được liệt kê |
| 3 | *Set due date* thành 30 ngày kể từ hiện tại | Toast "Due date updated"; danh sách hiển thị ngày mới, trạng thái Borrowed |
| 4 | Thành viên mở My Loans | Cùng hạn trả mới |
| 5 | Quản trị viên trả sách thay cho thành viên | Toast "Book returned" |
| 6 | Thành viên mở My Loans và danh mục sách | Trạng thái Returned; số bản còn lại trở về 2 of 2 |

## TC-14 Trả đúng hạn: hạn 14 ngày, không phạt, khôi phục tồn kho
| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Thành viên có một lượt mượn mới mở My Loans | Hạn trả đúng 14 ngày sau ngày mượn |
| 2 | Nhấn *Return* | Toast thành công, không có tiền phạt |
| 3 | Kiểm tra lượt mượn | Trạng thái Returned; không còn nút Return/Renew; hiển thị ngày trả |
| 4 | Chọn tab *Active*, rồi tab *Returned* | Thông báo trống; lượt mượn đó |
| 5 | Mở danh mục sách | Số bản còn lại trở về 2 of 2; có thể mượn sách lại |
| 6 | Mở Profile | Tổng lượt mượn 2, đang hoạt động 1, tiền phạt $0 |

## TC-15 Phân trang lịch sử mượn: sáu lượt mỗi trang, mới nhất trước
- **Điều kiện tiên quyết:** Một thành viên có 7 lượt mượn đã trả.

| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Mở My Loans | Trang 1 of 2, 7 kết quả; Previous bị vô hiệu hóa; sáu lượt mới nhất, mới nhất trước |
| 2 | Trang tiếp theo | Chỉ còn lượt mượn cũ nhất; Next bị vô hiệu hóa |
| 3 | Trang trước | Lại hiển thị sáu lượt mượn |
| 4 | Chọn tab *Active* | Thông báo trống |
| 5 | Chọn tab *Returned* | Trang 1 of 2, 7 kết quả |
