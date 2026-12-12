# Quản trị - test case

Yêu cầu: ADM-01 Dashboard, ADM-02 Danh sách người dùng, ADM-03 Vai trò, ADM-04 Kích hoạt/vô hiệu hóa, LOAN-06 Tất cả khoản mượn.
(Token cũ của người dùng bị vô hiệu hóa, tự vô hiệu hóa tài khoản và bộ đếm quá hạn trên dashboard không được tự động hóa: lỗi ADM-1, ADM-2, ADM-3.)

| ID | Tiêu đề | Yêu cầu | Tự động hóa thành |
|---|---|---|---|
| TC-16 | Tất cả khoản mượn: tìm kiếm và lọc theo trạng thái | LOAN-06 | FLOW-16 (`admin-flows.spec.ts`) |
| TC-17 | Danh sách người dùng: tìm kiếm, lọc theo trạng thái và vai trò, phân trang | ADM-02 | FLOW-17 (`admin-flows.spec.ts`) |
| TC-18 | Vô hiệu hóa, kích hoạt lại, nâng quyền, hạ quyền | ADM-03, ADM-04 | FLOW-18 (`admin-flows.spec.ts`) |
| TC-19 | Dashboard phản ánh đúng thư viện | ADM-01 | FLOW-19 (`admin-flows.spec.ts`) |

---

## TC-16 Tất cả khoản mượn: tìm kiếm và lọc theo trạng thái
- **Điều kiện tiên quyết:** Alice có một khoản mượn đang hoạt động và một khoản đã trả; Bob có một khoản mượn quá hạn (3 ngày 12 giờ).

| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Mở All loans, tìm theo e-mail của Alice | Hai khoản mượn của cô ấy |
| 2 | Lọc Active; Returned; Overdue | Khoản đang hoạt động; khoản đã trả; thông báo rỗng |
| 3 | Tìm theo e-mail của Bob | Khoản mượn của anh ấy; tên thành viên đúng; trạng thái Overdue; phạt $2.00; có nút *Return* |
| 4 | Trạng thái All, tìm theo tên sách đầu tiên | Chỉ khoản mượn đó |

## TC-17 Danh sách người dùng: tìm kiếm, lọc theo trạng thái và vai trò, phân trang
- **Điều kiện tiên quyết:** 10 thành viên có chung một từ trong tên; một trong số họ bị vô hiệu hóa.

| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Tìm từ chung | Trang 1 trên 2, 10 kết quả, 8 dòng; trang 2 có 2 |
| 2 | Tìm theo e-mail của một thành viên | Một dòng: tên, vai trò member, trạng thái Active |
| 3 | Tìm văn bản không khớp với ai | Thông báo rỗng |
| 4 | Tìm từ chung, lọc *Deactivated* | Chỉ thành viên bị vô hiệu hóa |
| 5 | Lọc *Active* | 8 dòng ở trang đầu |
| 6 | Xóa tìm kiếm, lọc vai trò *Admin* | Hiển thị quản trị viên có sẵn, không có thành viên; dòng của chính mình được đánh dấu "you" và bộ chọn vai trò bị vô hiệu hóa |

## TC-18 Vô hiệu hóa, kích hoạt lại, nâng quyền, hạ quyền
| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Quản trị viên vô hiệu hóa một thành viên | Thành công; trạng thái Deactivated; nút chuyển thành *Activate* |
| 2 | Thành viên thử đăng nhập | Lỗi cho biết tài khoản đã bị vô hiệu hóa |
| 3 | Quản trị viên kích hoạt thành viên | Thành công; thành viên đăng nhập được; không có menu Admin |
| 4 | Quản trị viên nâng quyền thành viên | Thành công; sau khi đăng nhập thành viên có menu Admin và vai trò admin |
| 5 | Quản trị viên hạ quyền thành viên | Thành công; menu Admin biến mất |

## TC-19 Dashboard phản ánh đúng thư viện
| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Ghi lại các số liệu trên dashboard | - |
| 2 | Thêm một cuốn sách (6 bản), 4 thành viên mới mượn, một người trong số đó (trễ 3 ngày 12 giờ) trả sách | - |
| 3 | Làm mới dashboard | Sách +1, người dùng +4, khoản mượn đang hoạt động +3, bản trên kệ +3, tiền phạt đã thu +$2.00 |
| 4 | Kiểm tra *Most borrowed* | Tối đa 5 dòng; cuốn sách xuất hiện với 4 lượt mượn; sắp xếp theo số lượt mượn |
