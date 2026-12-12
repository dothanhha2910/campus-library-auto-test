# Xác thực - ca kiểm thử

Yêu cầu: AUTH-01 Đăng ký, AUTH-02 Đăng nhập và khóa tài khoản, AUTH-03 Google SSO, AUTH-04 Phiên làm việc và kiểm soát truy cập.
Tự động hóa: `tests/flows/` (Playwright, Page Object Model). Tất cả các ca dưới đây đều đạt trên ứng dụng mặc định.

| ID | Tiêu đề | Yêu cầu | Tự động hóa bằng |
|---|---|---|---|
| TC-06 | Biểu mẫu đăng ký và đăng nhập | AUTH-01, AUTH-02 | FLOW-06 (`access-flows.spec.ts`) |
| TC-07 | Kiểm soát truy cập với người dùng chưa đăng nhập, token giả mạo và thành viên | AUTH-04, ADM | FLOW-07 (`access-flows.spec.ts`) |
| TC-20 | Quy tắc và giá trị biên của các trường biểu mẫu đăng ký | AUTH-01 | FLOW-20 (`auth-flows.spec.ts`) |
| TC-21 | Khóa tài khoản sau năm lần sai mật khẩu và quản trị viên mở khóa | AUTH-02, ADM-05 | FLOW-21 (`auth-flows.spec.ts`) |
| TC-22 | Đăng nhập một lần bằng Google: hộp thoại, liên kết, tài khoản chỉ dùng Google | AUTH-03 | FLOW-22 (`auth-flows.spec.ts`) |
| TC-24 | Hợp đồng REST: token, kiểm tra vai trò, xác thực yêu cầu, quy tắc mượn sách | AUTH-04, BOOK, LOAN, ADM | FLOW-24 (`api-flows.spec.ts`) |

---

## TC-06 Biểu mẫu đăng ký và đăng nhập
- **Yêu cầu:** AUTH-01, AUTH-02 | **Mức ưu tiên:** Cao | **Loại:** E2E, UI
- **Điều kiện tiên quyết:** Chưa đăng nhập; một e-mail duy nhất có chữ hoa lẫn chữ thường (`Mixed.<id>@Example.COM`), tên và mật khẩu hợp lệ.

| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Mở Register và gửi biểu mẫu trống | Không tạo gì; hiện lỗi dưới Name, E-mail và Password |
| 2 | Gửi dữ liệu hợp lệ | Toast "Account created. Welcome!"; đã đăng nhập |
| 3 | Mở Profile | E-mail được hiển thị bằng chữ thường |
| 4 | Đăng xuất, đăng ký lại với cùng e-mail viết HOA | Bị từ chối: "Email is already registered" |
| 5 | Đăng nhập với e-mail viết HOA | Đăng nhập thành công; thanh trên cùng hiển thị tên |
| 6 | Đăng xuất; kiểm tra trường mật khẩu | Các ký tự bị che |
| 7 | Gửi biểu mẫu đăng nhập trống | Không có gì xảy ra; chưa đăng nhập |
| 8 | Đăng nhập với e-mail không tồn tại, mật khẩu sai, và mật khẩu đúng nhưng e-mail viết thường | Mỗi trường hợp: "Invalid email or password"; chưa đăng nhập |
| 9 | Nhấn nút demo "Admin" | Trường e-mail hiển thị `admin@library.test` |
| 10 | Đăng nhập bằng tài khoản thành viên bằng phím Enter | Thành công; vai trò là thành viên |

## TC-07 Kiểm soát truy cập với người dùng chưa đăng nhập, token giả mạo và thành viên
- **Yêu cầu:** AUTH-04, ADM | **Mức ưu tiên:** Cao | **Loại:** E2E, UI, hai vai trò

| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Khi chưa đăng nhập, mở `#/loans` | Hiển thị màn hình đăng nhập; không có thanh trên cùng |
| 2 | Lưu một token không hợp lệ và tải lại trang | Màn hình đăng nhập; không có thanh trên cùng |
| 3 | Đăng nhập với vai trò thành viên | Không có mục menu "Admin" |
| 4 | Mở `#/admin` | Được chuyển hướng về `#/books` |
| 5 | Đăng nhập với vai trò quản trị viên, mở Admin | Bảng điều khiển được tải |

## TC-20 Quy tắc và giá trị biên của các trường biểu mẫu đăng ký
- **Yêu cầu:** AUTH-01 | **Mức ưu tiên:** Cao | **Loại:** E2E, UI

| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Kiểm tra trường mật khẩu; gửi biểu mẫu trống | Bị che; hiện lỗi dưới mọi trường |
| 2 | Name: 1 ký tự, 51 ký tự, chỉ gồm dấu cách | Mỗi trường hợp bị từ chối với lỗi Name |
| 3 | E-mail: không có `@`, không có tên miền, phần mở rộng 1 ký tự, có dấu cách bên trong, 101 ký tự | Mỗi trường hợp bị từ chối với lỗi E-mail |
| 4 | Password: từ 65 ký tự trở lên, chỉ có chữ cái, chỉ có chữ số | Mỗi trường hợp bị từ chối với lỗi Password |
| 5 | Đăng ký với tên 50 ký tự, e-mail 100 ký tự và mật khẩu 8 ký tự chứa dấu cách và ký hiệu, dùng phím Enter | Tạo tài khoản thành công, đã đăng nhập |
| 6 | Kiểm tra thanh trên cùng và Profile | Hiển thị tên, vai trò thành viên, e-mail hiển thị đúng như đã đăng ký |

## TC-21 Khóa tài khoản sau năm lần sai mật khẩu và quản trị viên mở khóa
- **Yêu cầu:** AUTH-02, ADM-05 | **Mức ưu tiên:** Cao | **Loại:** E2E, UI, hai vai trò
- **Điều kiện tiên quyết:** Một tài khoản thành viên.

| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Nhập sai mật khẩu bốn lần | Mỗi lần: "Invalid email or password" |
| 2 | Nhập sai mật khẩu lần thứ năm | Thông báo cho biết tài khoản đã bị khóa |
| 3 | Đăng nhập với vai trò quản trị viên, vào Users, tìm thành viên, nhấn *Unlock* | Toast thành công |
| 4 | Thành viên đăng nhập với mật khẩu đúng | Đăng nhập thành công |
| 5 | Đăng xuất; nhập sai mật khẩu một lần | Lại hiện thông báo thông thường "Invalid email or password" |

## TC-22 Đăng nhập một lần bằng Google: hộp thoại, liên kết, tài khoản chỉ dùng Google
- **Yêu cầu:** AUTH-03 | **Mức ưu tiên:** Cao | **Loại:** E2E, UI, hai vai trò (chế độ giả lập Google)
- **Điều kiện tiên quyết:** Một thành viên hiện có dùng mật khẩu; một e-mail mới cho tài khoản chỉ dùng Google.

| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Kiểm tra nút Google, mở hộp thoại rồi hủy | Nút được bật; không có gì xảy ra; chưa đăng nhập |
| 2 | Tiếp tục với Google bằng e-mail của thành viên viết HOA | Đăng nhập thành công; Profile hiển thị "Google linked", cùng e-mail, biểu mẫu mật khẩu được bật |
| 3 | Đăng xuất; tiếp tục với Google bằng một e-mail mới | Tạo tài khoản và đăng nhập thành công |
| 4 | Mở Profile | Biểu mẫu mật khẩu bị vô hiệu hóa kèm lời giải thích |
| 5 | Với vai trò quản trị viên, tìm cả hai e-mail trong Users | Mỗi e-mail một dòng; dòng đầu có hai phương thức đăng nhập, dòng thứ hai có một |

## TC-24 Hợp đồng REST: token, kiểm tra vai trò, xác thực yêu cầu, quy tắc mượn sách
- **Yêu cầu:** AUTH-04, AUTH-01/02, BOOK, LOAN, ADM | **Mức ưu tiên:** Cao | **Loại:** API
- **Điều kiện tiên quyết:** Một thành viên, một cuốn sách, một lượt mượn; quản trị viên có sẵn từ dữ liệu khởi tạo.

| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Gọi 10 endpoint được bảo vệ khi không có token, token bị sửa và token rác | Luôn trả về 401 |
| 2 | Gọi 10 endpoint của quản trị viên với vai trò thành viên | Luôn trả về 403 |
| 3 | Gọi cùng các endpoint đọc với vai trò quản trị viên; `GET /auth/me` với vai trò thành viên | 200; e-mail của thành viên |
| 4 | Đăng ký với body trống, sai kiểu dữ liệu, e-mail trùng viết HOA | 400, 400, 409 |
| 5 | Đăng nhập thiếu trường, với chuỗi SQL injection, và e-mail viết HOA có khoảng trắng thừa | 400, 401, 200 |
| 6 | Danh sách sách với `pageSize`, `page`, `sort`, `order`, `available` không hợp lệ; trang vượt xa phạm vi | Mỗi trường hợp 400; `items` rỗng |
| 7 | Id sách/lượt mượn/người dùng không tồn tại hoặc sai định dạng; bộ lọc trạng thái lượt mượn và vai trò không hợp lệ | 404 / 400 |
| 8 | Mượn trùng, mượn sách đã hết, gia hạn/trả sách không phải của mình, gia hạn lần hai, ngày không hợp lệ | 409 / 403 / 409 / 400 |
| 9 | Trả sách; gia hạn hoặc đổi hạn trả; mượn bản sao vừa được giải phóng | Tồn kho được khôi phục; 409; 409; 201 |
