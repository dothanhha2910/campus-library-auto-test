# Mức độ bao phủ của `Campus-Library-Test-Document.xlsx` bởi các flow tự động

Workbook liệt kê **386 test case thủ công** (ID `DK_`, `DN_`, `GG_`, `PH_`, `SA_`, `QS_`, `MT_`, `TS_`, `GH_`, `HS_`, `MK_`, `QT_`, `DB_`), mỗi thành viên nhóm một trang tính. Tệp này ghi lại test case nào được 24 flow Playwright trong `tests/flows/` thực thi **và kiểm tra (assert)**. Các flow được mô tả trong [`test-cases/`](test-cases/README.md).

## Chú giải trạng thái

| Trạng thái | Ý nghĩa |
|---|---|
| Đã phủ | Một flow đạt thực hiện đủ các bước và kiểm tra kết quả mong đợi của test case. |
| Một phần | Một flow đạt chỉ phủ một phần test case (ví dụ một trong nhiều giá trị biên, hoặc cùng quy tắc nhưng qua điểm truy cập khác). |
| Bị chặn do lỗi | Hành vi đã được đặc tả, nhưng ứng dụng hiện tại có lỗi đã biết (ID trong `backend/src/bugs.js`). Flow cho case này sẽ thất bại nên không được tự động hóa. Bổ sung khi lỗi được sửa. |
| Chưa tự động hóa | Không có flow nào phủ. Chủ yếu là kiểm tra giao diện / bố cục, bàn phím và responsive, quy tắc phụ thuộc thời gian (token hết hạn, hết thời gian khóa), kiểm tra cơ sở dữ liệu, các case backend ngừng hoạt động và body quá lớn, cùng các biến thể chỉ qua API của những quy tắc đã được phủ qua giao diện. |

## Tổng hợp

| Nhóm (tiền tố ID) | Trang tính trong workbook | Tổng | Đã phủ | Một phần | Bị chặn do lỗi | Chưa tự động hóa |
|---|---|---|---|---|---|---|
| Đăng ký (`DK_`) | Nguyễn Thị Kim Oanh - Xác thực | 46 | 30 | 1 | 1 | 14 |
| Đăng nhập (`DN_`) | Nguyễn Thị Kim Oanh - Xác thực | 30 | 16 | 2 | 2 | 10 |
| Google SSO (`GG_`) | Nguyễn Thị Kim Oanh - Xác thực | 16 | 7 | 0 | 1 | 8 |
| Phiên / đăng xuất (`PH_`) | Nguyễn Thị Kim Oanh - Xác thực | 11 | 4 | 1 | 2 | 4 |
| Danh mục: tìm kiếm, lọc, sắp xếp, phân trang (`SA_`) | Nguyễn Minh Hoàng - Danh mục sách | 56 | 28 | 5 | 7 | 16 |
| Quản lý sách (admin) (`QS_`) | Nguyễn Minh Hoàng - Danh mục sách | 59 | 41 | 0 | 6 | 12 |
| Mượn sách (`MT_`) | Thanh Sáng - Mượn trả sách | 23 | 12 | 1 | 1 | 9 |
| Trả sách và tiền phạt (`TS_`) | Thanh Sáng - Mượn trả sách | 24 | 12 | 2 | 5 | 5 |
| Gia hạn và danh sách khoản mượn (`GH_`) | Thanh Sáng - Mượn trả sách | 24 | 15 | 0 | 2 | 7 |
| Hồ sơ (`HS_`) | Đào Minh Tùng - Hồ sơ & Quản trị | 30 | 22 | 1 | 0 | 7 |
| Mật khẩu và xóa tài khoản (`MK_`) | Đào Minh Tùng - Hồ sơ & Quản trị | 27 | 11 | 2 | 3 | 11 |
| Quản lý người dùng (admin) (`QT_`) | Đào Minh Tùng - Hồ sơ & Quản trị | 28 | 16 | 1 | 4 | 7 |
| Dashboard (`DB_`) | Đào Minh Tùng - Hồ sơ & Quản trị | 12 | 7 | 1 | 1 | 3 |
| **Tổng** | | **386** | **221** | **17** | **35** | **113** |

**238 trên 386 test case (61%) được phủ toàn bộ hoặc một phần** bởi 24 flow. Mỗi *chức năng chính* của workbook (đăng ký, đăng nhập và khóa tài khoản, Google SSO, phiên và kiểm soát truy cập, tìm kiếm/lọc/sắp xếp danh mục, quản lý sách của quản trị viên, mượn sách, trả sách và tiền phạt, danh sách khoản mượn, hồ sơ, mật khẩu, xóa tài khoản, quản lý người dùng, dashboard) đều có ít nhất một flow đạt. Hai chức năng chỉ được tự động hóa một phần do lỗi: *gia hạn* (chỉ phủ các quy tắc từ chối, qua API; gia hạn thành công lại dời hạn trả sai hướng, LOAN-3) và *tiền phạt* (quy tắc phạt được phủ đến vài ngày trễ hạn; mức trần $20 bị hỏng, LOAN-2). Bảng dưới đây cho biết chi tiết từng test case đã và chưa được phủ.

Các vùng chức năng **không** được tự động hóa do lỗi đã biết: độ dài tối thiểu của mật khẩu khi đăng ký (AUTH-1), thực thi khóa tài khoản và đặt lại bộ đếm (AUTH-3, AUTH-2), đăng nhập Google của tài khoản đã bị vô hiệu hóa (AUTH-4), tổng số trang và tìm kiếm `%`/`_` cùng injection ở category (BOOK-1, 2, 5), độ dài ISBN (BOOK-3), sửa sách đang có bản cho mượn (BOOK-4), giới hạn 3 khoản mượn (LOAN-1), mức trần tiền phạt (LOAN-2), hạn trả khi gia hạn (LOAN-3), trả khoản mượn của người khác hoặc khoản đã trả (LOAN-4, 5), độ phức tạp mật khẩu khi đổi (PROF-1), xóa tài khoản còn khoản mượn (PROF-2), token cũ của người dùng bị vô hiệu hóa (ADM-1), admin tự vô hiệu hóa (ADM-2), bộ đếm quá hạn trên dashboard (ADM-3), bộ lọc vai trò kèm từ khóa tìm kiếm (ADM-4), và nút tải lại / Back sau khi đăng xuất.

## Chi tiết từng test case

### Đăng ký (`DK_`, trang tính "Nguyễn Thị Kim Oanh - Xác thực")

| ID | Tóm tắt | Trạng thái | Flow / lý do |
|---|---|---|---|
| DK_001 | Check giao diện mặc định của màn hình "Register" | Chưa tự động hóa |  |
| DK_002 | Check bố cục, căn chỉnh, font, size, màu sắc, placeholder | Chưa tự động hóa |  |
| DK_003 | Check xử lý khi nhấn "Tab" từ bàn phím | Chưa tự động hóa |  |
| DK_004 | Check xử lý khi nhấn "Shift+Tab" từ bàn phím | Chưa tự động hóa |  |
| DK_005 | Check chuyển qua lại giữa tab "Sign in" và "Register" | Chưa tự động hóa |  |
| DK_006 | Check field Password che ký tự | Đã phủ | FLOW-20 |
| DK_007 | Check hiển thị khi thu nhỏ cửa sổ trình duyệt (< 980px) | Chưa tự động hóa |  |
| DK_008 | Để trống field "Full name" | Đã phủ | FLOW-20 |
| DK_009 | Check độ dài tối thiểu - 1 ký tự (biên dưới - 1) | Đã phủ | FLOW-20 |
| DK_010 | Check độ dài tối thiểu - 2 ký tự (biên dưới) | Một phần | FLOW-23 (biên 2 ký tự trên tên hồ sơ; đăng ký dùng biên 50 ký tự) |
| DK_011 | Check độ dài tối đa - 50 ký tự (biên trên) | Đã phủ | FLOW-20 |
| DK_012 | Check độ dài tối đa - 51 ký tự (biên trên + 1) | Đã phủ | FLOW-20 |
| DK_013 | Nhập toàn khoảng trắng | Đã phủ | FLOW-20 |
| DK_014 | Nhập space vào trước/sau họ tên | Chưa tự động hóa |  |
| DK_015 | Nhập HTML/JavaScript vào field "Full name" | Chưa tự động hóa |  |
| DK_016 | Để trống field "Email" | Đã phủ | FLOW-20 |
| DK_017 | Email thiếu ký tự @ | Đã phủ | FLOW-20 |
| DK_018 | Email thiếu phần domain | Đã phủ | FLOW-20 |
| DK_019 | Email có phần mở rộng domain 1 ký tự | Đã phủ | FLOW-20 |
| DK_020 | Email chứa khoảng trắng giữa chuỗi | Đã phủ | FLOW-20 |
| DK_021 | Check độ dài tối đa - 100 ký tự (biên trên) | Đã phủ | FLOW-20 |
| DK_022 | Check độ dài tối đa - 101 ký tự (biên trên + 1) | Đã phủ | FLOW-20 |
| DK_023 | Email đã tồn tại trong hệ thống | Đã phủ | FLOW-06 |
| DK_024 | Email đã tồn tại nhưng khác chữ hoa/thường | Đã phủ | FLOW-06 |
| DK_025 | Email có chữ hoa được chuẩn hóa thành chữ thường | Đã phủ | FLOW-06 |
| DK_026 | Để trống field "Password" | Đã phủ | FLOW-20 |
| DK_027 | Check độ dài tối thiểu - 7 ký tự (biên dưới - 1) | Bị chặn do lỗi | AUTH-1 (mật khẩu 7 ký tự vẫn được chấp nhận) |
| DK_028 | Check độ dài tối thiểu - 8 ký tự (biên dưới) | Đã phủ | FLOW-20 |
| DK_029 | Check độ dài tối đa - 64 ký tự (biên trên) | Chưa tự động hóa |  |
| DK_030 | Check độ dài tối đa - 65 ký tự (biên trên + 1) | Đã phủ | FLOW-20 |
| DK_031 | Mật khẩu chỉ có chữ cái | Đã phủ | FLOW-20 |
| DK_032 | Mật khẩu chỉ có chữ số | Đã phủ | FLOW-20 |
| DK_033 | Mật khẩu có ký tự đặc biệt và khoảng trắng | Đã phủ | FLOW-20 |
| DK_034 | Đăng ký thành công với dữ liệu hợp lệ | Đã phủ | FLOW-01, 06, 20 |
| DK_035 | Đăng ký thành công khi nhấn phím Enter | Đã phủ | FLOW-20 |
| DK_036 | Submit form khi để trống tất cả các field | Đã phủ | FLOW-06, 20 |
| DK_037 | Nhấn nút đăng ký 2 lần liên tiếp rất nhanh | Chưa tự động hóa |  |
| DK_038 | Tài khoản mới có quyền member (không có quyền admin) | Đã phủ | FLOW-20 |
| DK_039 | Mật khẩu được lưu dạng băm trong cơ sở dữ liệu | Chưa tự động hóa |  |
| DK_040 | Đăng ký khi backend không hoạt động | Chưa tự động hóa |  |
| DK_041 | Đăng ký thành công qua API | Đã phủ | FLOW-24 |
| DK_042 | Đăng ký qua API khi body rỗng | Đã phủ | FLOW-24 |
| DK_043 | Đăng ký qua API với email đã tồn tại | Đã phủ | FLOW-24 |
| DK_044 | Đăng ký qua API với kiểu dữ liệu sai | Đã phủ | FLOW-24 |
| DK_045 | Đăng ký qua API với JSON sai cú pháp | Chưa tự động hóa |  |
| DK_046 | Đăng ký qua API với body quá lớn | Chưa tự động hóa |  |

### Đăng nhập (`DN_`, trang tính "Nguyễn Thị Kim Oanh - Xác thực")

| ID | Tóm tắt | Trạng thái | Flow / lý do |
|---|---|---|---|
| DN_001 | Check giao diện mặc định của màn hình "Sign in" | Chưa tự động hóa |  |
| DN_002 | Check các nút "Admin"/"Member" trong khung Demo accounts | Đã phủ | FLOW-06 |
| DN_003 | Check xử lý khi nhấn "Tab" từ bàn phím | Chưa tự động hóa |  |
| DN_004 | Check bố cục, font, placeholder và dark mode | Chưa tự động hóa |  |
| DN_005 | Để trống field "Email" | Một phần | FLOW-06 (gửi form rỗng) |
| DN_006 | Email không tồn tại trong hệ thống | Đã phủ | FLOW-06 |
| DN_007 | Email đúng nhưng khác chữ hoa/thường | Đã phủ | FLOW-06 |
| DN_008 | Email có khoảng trắng đầu/cuối (qua API) | Chưa tự động hóa |  |
| DN_009 | Để trống field "Password" | Một phần | FLOW-06 (gửi form rỗng) |
| DN_010 | Mật khẩu sai | Đã phủ | FLOW-03, 06, 21 |
| DN_011 | Mật khẩu phân biệt chữ hoa/thường | Đã phủ | FLOW-06 |
| DN_012 | Đăng nhập thành công với tài khoản member | Đã phủ | FLOW-01, 06, 21 |
| DN_013 | Đăng nhập thành công với tài khoản admin | Đã phủ | FLOW-05, 07, 18 |
| DN_014 | Đăng nhập khi nhấn phím Enter | Đã phủ | FLOW-06 |
| DN_015 | Đăng nhập tài khoản đã bị vô hiệu hóa (deactivated) | Đã phủ | FLOW-18 |
| DN_016 | Khóa tài khoản sau 5 lần đăng nhập sai liên tiếp | Đã phủ | FLOW-21 |
| DN_017 | Đăng nhập bằng mật khẩu ĐÚNG khi tài khoản đang bị khóa | Bị chặn do lỗi | AUTH-3 (tài khoản bị khóa vẫn chấp nhận mật khẩu đúng) |
| DN_018 | Đăng nhập bằng mật khẩu SAI khi tài khoản đang bị khóa | Chưa tự động hóa |  |
| DN_019 | Tự mở khóa sau khi hết thời gian khóa | Chưa tự động hóa |  |
| DN_020 | Admin mở khóa tài khoản bị khóa | Đã phủ | FLOW-21 |
| DN_021 | Bộ đếm đăng nhập sai được reset sau khi đăng nhập thành công | Bị chặn do lỗi | AUTH-2 (bộ đếm lần sai không được đặt lại) |
| DN_022 | Đăng nhập bằng form với tài khoản chỉ có Google | Chưa tự động hóa |  |
| DN_023 | Người dùng đã đăng nhập truy cập lại trang đăng nhập | Chưa tự động hóa |  |
| DN_024 | Truy cập trang yêu cầu đăng nhập khi chưa đăng nhập | Đã phủ | FLOW-07 |
| DN_025 | Member truy cập trực tiếp trang Admin | Đã phủ | FLOW-07 |
| DN_026 | Đăng nhập thành công qua API | Đã phủ | FLOW-24 |
| DN_027 | Đăng nhập qua API thiếu field bắt buộc | Đã phủ | FLOW-24 |
| DN_028 | Đăng nhập qua API với dữ liệu SQL injection | Đã phủ | FLOW-24 |
| DN_029 | Đăng nhập qua API với kiểu dữ liệu sai | Chưa tự động hóa |  |
| DN_030 | Đăng nhập khi tài khoản bị khóa trả đúng status | Chưa tự động hóa |  |

### Google SSO (`GG_`, trang tính "Nguyễn Thị Kim Oanh - Xác thực")

| ID | Tóm tắt | Trạng thái | Flow / lý do |
|---|---|---|---|
| GG_001 | Check hiển thị nút "Continue with Google" | Đã phủ | FLOW-22 |
| GG_002 | Check nút Google khi chưa cấu hình Google | Chưa tự động hóa |  |
| GG_003 | Check hộp thoại Google mock | Đã phủ | FLOW-22 |
| GG_004 | Đóng hộp thoại Google mock mà không đăng nhập | Đã phủ | FLOW-22 |
| GG_005 | Email Google để trống (mock) | Chưa tự động hóa |  |
| GG_006 | Gửi credential rỗng qua API | Chưa tự động hóa |  |
| GG_007 | Gửi credential không hợp lệ qua API (Google thật) | Chưa tự động hóa |  |
| GG_008 | Gọi API Google khi server chưa cấu hình | Chưa tự động hóa |  |
| GG_009 | Tên hiển thị Google dài hơn 50 ký tự | Chưa tự động hóa |  |
| GG_010 | Đăng nhập Google lần đầu với email mới - tự tạo tài khoản | Đã phủ | FLOW-22 |
| GG_011 | Đăng nhập Google với email đã có tài khoản thường - liên kết tài khoản | Đã phủ | FLOW-22 |
| GG_012 | Đăng nhập Google lần thứ hai cùng email - không tạo tài khoản trùng | Chưa tự động hóa |  |
| GG_013 | Đăng nhập Google với email khác chữ hoa/thường | Đã phủ | FLOW-22 |
| GG_014 | Đăng nhập Google với tài khoản đã bị vô hiệu hóa | Bị chặn do lỗi | AUTH-4 (tài khoản Google đã vô hiệu hóa vẫn đăng nhập được) |
| GG_015 | Tài khoản chỉ có Google không đổi được mật khẩu | Đã phủ | FLOW-22 |
| GG_016 | Đăng nhập Google thật (Google OAuth) | Chưa tự động hóa |  |

### Phiên / đăng xuất (`PH_`, trang tính "Nguyễn Thị Kim Oanh - Xác thực")

| ID | Tóm tắt | Trạng thái | Flow / lý do |
|---|---|---|---|
| PH_001 | Đăng xuất thành công | Đã phủ | FLOW-01, 07 |
| PH_002 | Tải lại trang (F5) sau khi đăng xuất | Bị chặn do lỗi | tải lại trang sau khi đăng xuất khiến người dùng đăng nhập lại |
| PH_003 | Nhấn nút Back của trình duyệt sau khi đăng xuất | Bị chặn do lỗi | nút Back sau khi đăng xuất mở lại ứng dụng |
| PH_004 | Giữ phiên khi tải lại trang | Một phần | FLOW-23 (tải lại trang vẫn giữ phiên) |
| PH_005 | Đăng xuất ở tab này, thao tác ở tab khác | Chưa tự động hóa |  |
| PH_006 | Gọi API không có token | Đã phủ | FLOW-07, 24 |
| PH_007 | Gọi API với scheme Authorization sai | Chưa tự động hóa |  |
| PH_008 | Gọi API với token bị sửa đổi | Đã phủ | FLOW-07, 24 |
| PH_009 | Gọi API với token hết hạn | Chưa tự động hóa |  |
| PH_010 | Lấy thông tin người dùng hiện tại bằng token hợp lệ | Đã phủ | FLOW-24 |
| PH_011 | Token còn hiệu lực sau khi đăng xuất (ghi nhận hành vi) | Chưa tự động hóa |  |

### Danh mục: tìm kiếm, lọc, sắp xếp, phân trang (`SA_`, trang tính "Nguyễn Minh Hoàng - Danh mục sách")

| ID | Tóm tắt | Trạng thái | Flow / lý do |
|---|---|---|---|
| SA_001 | Check giao diện mặc định của màn hình "Book catalogue" | Chưa tự động hóa |  |
| SA_002 | Check nội dung thẻ sách | Đã phủ | FLOW-11 |
| SA_003 | Check tên sách quá dài | Chưa tự động hóa |  |
| SA_004 | Check trạng thái đang tải dữ liệu | Chưa tự động hóa |  |
| SA_005 | Check trạng thái không có kết quả | Đã phủ | FLOW-08 |
| SA_006 | Check sách hết bản (0 bản) | Đã phủ | FLOW-11 |
| SA_007 | Check phân quyền hiển thị nút quản trị | Đã phủ | FLOW-11 |
| SA_008 | Check dark mode và responsive | Chưa tự động hóa |  |
| SA_009 | Tìm theo tên sách | Đã phủ | FLOW-08 |
| SA_010 | Tìm không phân biệt chữ hoa/thường | Đã phủ | FLOW-08 |
| SA_011 | Tìm theo tác giả | Đã phủ | FLOW-08 |
| SA_012 | Tìm theo ISBN đầy đủ | Đã phủ | FLOW-08 |
| SA_013 | Tìm theo một phần ISBN | Đã phủ | FLOW-08 |
| SA_014 | Từ khóa có khoảng trắng đầu/cuối | Đã phủ | FLOW-08 |
| SA_015 | Tìm với ký tự % (phải coi là ký tự thường) | Bị chặn do lỗi | BOOK-2 (% bị coi là ký tự đại diện) |
| SA_016 | Tìm với ký tự _ (phải coi là ký tự thường) | Bị chặn do lỗi | BOOK-2 (_ bị coi là ký tự đại diện) |
| SA_017 | Tìm với dấu nháy đơn | Đã phủ | FLOW-08 |
| SA_018 | Tìm với chuỗi rất dài (500 ký tự) | Chưa tự động hóa |  |
| SA_019 | Tìm với mã HTML/JavaScript | Đã phủ | FLOW-08 |
| SA_020 | Xóa từ khóa tìm kiếm | Đã phủ | FLOW-08 |
| SA_021 | Tìm kiếm khi đang ở trang 3 | Chưa tự động hóa |  |
| SA_022 | Lọc theo thể loại "Programming" | Một phần | FLOW-10 |
| SA_023 | Lọc theo thể loại "Software Quality" | Một phần | FLOW-10 |
| SA_024 | Lọc theo thể loại "AI" | Một phần | FLOW-10 |
| SA_025 | Kết hợp thể loại và từ khóa | Một phần | FLOW-10 |
| SA_026 | Đổi thể loại khi đang ở trang 3 | Chưa tự động hóa |  |
| SA_027 | Quay lại "All categories" | Đã phủ | FLOW-10 |
| SA_028 | Bật "Available only" | Đã phủ | FLOW-10 |
| SA_029 | Kết hợp "Available only" và thể loại | Đã phủ | FLOW-10 |
| SA_030 | Bật "Available only" khi đang ở trang 3 | Chưa tự động hóa |  |
| SA_031 | Sách mượn hết bản biến mất khỏi danh sách Available only | Đã phủ | FLOW-10 |
| SA_032 | Sắp xếp theo Title tăng dần (mặc định) | Đã phủ | FLOW-09 |
| SA_033 | Sắp xếp theo Title giảm dần | Đã phủ | FLOW-09 |
| SA_034 | Sắp xếp theo Author tăng dần | Đã phủ | FLOW-09 |
| SA_035 | Sắp xếp theo Year tăng dần | Đã phủ | FLOW-09 |
| SA_036 | Sắp xếp theo Year giảm dần | Đã phủ | FLOW-09 |
| SA_037 | Sắp xếp theo Newest giảm dần | Đã phủ | FLOW-09 |
| SA_038 | Sắp xếp kết hợp bộ lọc và phân trang | Một phần | FLOW-09 |
| SA_039 | Check số trang và tổng kết quả | Bị chặn do lỗi | BOOK-1 (tổng số trang sai) |
| SA_040 | Truy cập trang cuối cùng | Bị chặn do lỗi | BOOK-1 (tổng số trang sai) |
| SA_041 | Check nút "<" và ">" ở trang đầu và trang cuối | Chưa tự động hóa |  |
| SA_042 | Không trùng/thiếu sách giữa các trang | Chưa tự động hóa |  |
| SA_043 | Chỉ có 1 trang kết quả | Chưa tự động hóa |  |
| SA_044 | Lấy danh sách sách thành công | Chưa tự động hóa |  |
| SA_045 | Kiểm tra totalPages khi pageSize=10 | Bị chặn do lỗi | BOOK-1 (tổng số trang sai) |
| SA_046 | Kiểm tra pageSize lớn nhất | Chưa tự động hóa |  |
| SA_047 | Page nằm ngoài khoảng dữ liệu | Đã phủ | FLOW-24 |
| SA_048 | Page không hợp lệ | Đã phủ | FLOW-24 |
| SA_049 | pageSize không hợp lệ | Đã phủ | FLOW-24 |
| SA_050 | sort / order / available không hợp lệ | Đã phủ | FLOW-24 |
| SA_051 | Lọc category bằng chuỗi SQL injection | Bị chặn do lỗi | BOOK-5 (SQL injection ở category) |
| SA_052 | Lọc category với dấu nháy đơn | Bị chặn do lỗi | BOOK-5 (SQL injection ở category) |
| SA_053 | Lấy danh sách thể loại | Chưa tự động hóa |  |
| SA_054 | Lấy chi tiết sách tồn tại | Chưa tự động hóa |  |
| SA_055 | Lấy chi tiết sách không tồn tại / id sai | Chưa tự động hóa |  |
| SA_056 | Gọi API sách khi chưa đăng nhập | Đã phủ | FLOW-24 |

### Quản lý sách (admin) (`QS_`, trang tính "Nguyễn Minh Hoàng - Danh mục sách")

| ID | Tóm tắt | Trạng thái | Flow / lý do |
|---|---|---|---|
| QS_001 | Check giao diện hộp thoại "Add a new book" | Chưa tự động hóa |  |
| QS_002 | Check hộp thoại "Edit book" điền sẵn dữ liệu | Đã phủ | FLOW-12 |
| QS_003 | Check hộp thoại xác nhận xóa | Đã phủ | FLOW-12 |
| QS_004 | Đóng hộp thoại không lưu thay đổi | Chưa tự động hóa |  |
| QS_005 | Để trống field "Title" | Đã phủ | FLOW-13 |
| QS_006 | Title chỉ có khoảng trắng | Chưa tự động hóa |  |
| QS_007 | Title dài đúng 150 ký tự (biên trên) | Đã phủ | FLOW-13 |
| QS_008 | Title dài 151 ký tự (biên trên + 1) | Đã phủ | FLOW-13 |
| QS_009 | Title chứa mã HTML | Chưa tự động hóa |  |
| QS_010 | Để trống field "Author" | Đã phủ | FLOW-13 |
| QS_011 | Author dài 100 ký tự (biên trên) | Đã phủ | FLOW-13 |
| QS_012 | Author dài 101 ký tự (biên trên + 1) | Đã phủ | FLOW-13 |
| QS_013 | Để trống field "Category" | Đã phủ | FLOW-13 |
| QS_014 | Category dài 50 ký tự (biên trên) | Đã phủ | FLOW-13 |
| QS_015 | Category dài 51 ký tự (biên trên + 1) | Đã phủ | FLOW-13 |
| QS_016 | Để trống field "ISBN" | Đã phủ | FLOW-13 |
| QS_017 | ISBN 9 chữ số (biên dưới - 1) | Đã phủ | FLOW-13 |
| QS_018 | ISBN 10 chữ số (hợp lệ) | Đã phủ | FLOW-13 |
| QS_019 | ISBN 11 chữ số (không hợp lệ) | Bị chặn do lỗi | BOOK-3 (ISBN 11 chữ số vẫn được chấp nhận) |
| QS_020 | ISBN 12 chữ số (không hợp lệ) | Bị chặn do lỗi | BOOK-3 (ISBN 12 chữ số vẫn được chấp nhận) |
| QS_021 | ISBN 13 chữ số (hợp lệ) | Đã phủ | FLOW-13 |
| QS_022 | ISBN 14 chữ số (biên trên + 1) | Đã phủ | FLOW-13 |
| QS_023 | ISBN chứa chữ cái hoặc dấu gạch ngang | Đã phủ | FLOW-13 |
| QS_024 | ISBN đã tồn tại | Đã phủ | FLOW-13 |
| QS_025 | Để trống field "Year" | Đã phủ | FLOW-13 |
| QS_026 | Year = 1899 (biên dưới - 1) | Đã phủ | FLOW-13 |
| QS_027 | Year = 1900 (biên dưới) | Đã phủ | FLOW-13 |
| QS_028 | Year = năm hiện tại (biên trên) | Đã phủ | FLOW-13 |
| QS_029 | Year = năm hiện tại + 1 (biên trên + 1) | Đã phủ | FLOW-13 |
| QS_030 | Để trống field "Total copies" | Đã phủ | FLOW-13 |
| QS_031 | Total copies = 0 (biên dưới - 1) | Đã phủ | FLOW-13 |
| QS_032 | Total copies = 1 (biên dưới) | Đã phủ | FLOW-13 |
| QS_033 | Total copies = 100 (biên trên) | Đã phủ | FLOW-13 |
| QS_034 | Total copies = 101 (biên trên + 1) | Đã phủ | FLOW-13 |
| QS_035 | Total copies là số âm | Đã phủ | FLOW-13 |
| QS_036 | Thêm sách thành công | Đã phủ | FLOW-12 |
| QS_037 | Thêm sách với thể loại mới | Đã phủ | FLOW-12 |
| QS_038 | Sửa thông tin sách thành công | Đã phủ | FLOW-12 |
| QS_039 | Sửa sách và giữ nguyên ISBN của chính nó | Đã phủ | FLOW-12 |
| QS_040 | Sửa ISBN trùng với sách khác | Chưa tự động hóa |  |
| QS_041 | Tăng tổng số bản khi đang có người mượn | Bị chặn do lỗi | BOOK-4 (số bản còn lại bị đặt lại khi sửa) |
| QS_042 | Giảm tổng số bản xuống bằng đúng số bản đang mượn | Bị chặn do lỗi | BOOK-4 |
| QS_043 | Giảm tổng số bản xuống thấp hơn số bản đang mượn | Bị chặn do lỗi | BOOK-4 |
| QS_044 | Lưu sách không đổi gì khi đang có người mượn | Bị chặn do lỗi | BOOK-4 |
| QS_045 | Xóa sách chưa từng được mượn | Đã phủ | FLOW-12 |
| QS_046 | Xóa sách đang có người mượn | Chưa tự động hóa |  |
| QS_047 | Xóa sách đã được trả hết (có lịch sử mượn) | Chưa tự động hóa |  |
| QS_048 | Hủy thao tác xóa | Đã phủ | FLOW-12 |
| QS_049 | Member không thể thêm/sửa/xóa sách (qua giao diện) | Đã phủ | FLOW-11 |
| QS_050 | Thống kê Dashboard cập nhật sau khi thêm/xóa sách | Đã phủ | FLOW-12 |
| QS_051 | Tên sách mới hiển thị ở màn hình khoản mượn | Đã phủ | FLOW-01 |
| QS_052 | Thêm sách qua API khi chưa đăng nhập | Đã phủ | FLOW-24 |
| QS_053 | Thêm sách qua API bằng tài khoản member | Đã phủ | FLOW-24 |
| QS_054 | Thêm sách qua API với body rỗng | Chưa tự động hóa |  |
| QS_055 | Thêm sách qua API thành công | Chưa tự động hóa |  |
| QS_056 | Thêm sách qua API với ISBN trùng | Chưa tự động hóa |  |
| QS_057 | Thêm sách qua API với kiểu dữ liệu sai | Chưa tự động hóa |  |
| QS_058 | Sửa / xóa sách không tồn tại | Chưa tự động hóa |  |
| QS_059 | Xóa sách qua API bằng member | Đã phủ | FLOW-24 |

### Mượn sách (`MT_`, trang tính "Thanh Sáng - Mượn trả sách")

| ID | Tóm tắt | Trạng thái | Flow / lý do |
|---|---|---|---|
| MT_001 | Check nút "Borrow" trên thẻ sách | Đã phủ | FLOW-01, 02 |
| MT_002 | Check thông báo và số bản sau khi mượn thành công | Đã phủ | FLOW-01, 02 |
| MT_003 | Check tiêu đề và mô tả màn hình "My Loans" | Chưa tự động hóa |  |
| MT_004 | Check hiển thị một khoản mượn | Đã phủ | FLOW-04 |
| MT_005 | Check hiển thị thông báo lỗi khi mượn thất bại (UI) | Chưa tự động hóa |  |
| MT_006 | Mượn sách còn bản - hạn trả đúng 14 ngày | Đã phủ | FLOW-14 (hạn trả = ngày mượn + 14 ngày) |
| MT_007 | Mượn sách đã hết bản | Một phần | FLOW-11 |
| MT_008 | Mượn bản cuối cùng của sách | Đã phủ | FLOW-01, 02 |
| MT_009 | Hai người mượn cùng lúc bản cuối cùng | Chưa tự động hóa |  |
| MT_010 | Mượn đủ 3 sách (đến giới hạn) | Chưa tự động hóa |  |
| MT_011 | Mượn quyển thứ 4 - vượt giới hạn | Bị chặn do lỗi | LOAN-1 (khoản mượn thứ 4 vẫn được chấp nhận) |
| MT_012 | Mượn lại sách đang mượn | Đã phủ | FLOW-24 |
| MT_013 | Được mượn thêm sau khi trả 1 sách | Đã phủ | FLOW-14 |
| MT_014 | Không thể mượn khi có sách quá hạn | Chưa tự động hóa |  |
| MT_015 | Mượn lại được sau khi trả sách quá hạn | Chưa tự động hóa |  |
| MT_016 | Thứ tự kiểm tra: sách hết bản ưu tiên trước giới hạn 3 sách | Chưa tự động hóa |  |
| MT_017 | Mượn sách với bookId không tồn tại | Đã phủ | FLOW-24 |
| MT_018 | Mượn sách với bookId không hợp lệ | Đã phủ | FLOW-24 |
| MT_019 | Mượn sách khi chưa đăng nhập | Đã phủ | FLOW-24 |
| MT_020 | Khoản mượn mới hiển thị đầu danh sách My Loans | Đã phủ | FLOW-15 |
| MT_021 | Số bản trên Dashboard giảm sau khi mượn | Đã phủ | FLOW-19 |
| MT_022 | Nhấn nút Borrow hai lần liên tiếp rất nhanh | Chưa tự động hóa |  |
| MT_023 | Mượn sách không làm thay đổi số bản của sách khác | Chưa tự động hóa |  |

### Trả sách và tiền phạt (`TS_`, trang tính "Thanh Sáng - Mượn trả sách")

| ID | Tóm tắt | Trạng thái | Flow / lý do |
|---|---|---|---|
| TS_001 | Check nút "Return" và nhãn trạng thái | Đã phủ | FLOW-04, 14 |
| TS_002 | Check hiển thị khoản mượn quá hạn | Đã phủ | FLOW-04 |
| TS_003 | Trả sách đúng hạn - không phạt | Đã phủ | FLOW-14 |
| TS_004 | Quá hạn 12 giờ (< 1 ngày) - phạt 1 ngày | Chưa tự động hóa |  |
| TS_005 | Quá hạn đúng 1 ngày + 1 phút - phạt 2 ngày | Chưa tự động hóa |  |
| TS_006 | Quá hạn 4.5 ngày - phạt 5 ngày | Một phần | FLOW-04, 16 |
| TS_007 | Quá hạn đúng 40 ngày - phạt bằng mức tối đa | Bị chặn do lỗi | LOAN-2 (tiền phạt không bị giới hạn mức trần) |
| TS_008 | Quá hạn 41 ngày - phạt bị giới hạn tối đa 20$ | Bị chặn do lỗi | LOAN-2 (tiền phạt không bị giới hạn mức trần) |
| TS_009 | Quá hạn rất lâu (1 năm) - vẫn tối đa 20$ | Bị chặn do lỗi | LOAN-2 (tiền phạt không bị giới hạn mức trần) |
| TS_010 | Phạt tạm tính hiển thị trên khoản chưa trả | Một phần | FLOW-16 |
| TS_011 | Trả sách đúng hạn trên giao diện | Đã phủ | FLOW-14 |
| TS_012 | Trả sách quá hạn trên giao diện | Đã phủ | FLOW-04 |
| TS_013 | Tiền phạt được cộng vào Profile và Dashboard | Đã phủ | FLOW-04, 19 |
| TS_014 | Khoản đã trả chuyển đúng tab | Đã phủ | FLOW-04, 14 |
| TS_015 | Hết quá hạn thì được mượn tiếp | Chưa tự động hóa |  |
| TS_016 | Trả lại khoản mượn đã trả | Bị chặn do lỗi | LOAN-5 (khoản mượn có thể được trả hai lần) |
| TS_017 | Member trả khoản mượn của người khác | Bị chặn do lỗi | LOAN-4 (member trả được khoản mượn của member khác) |
| TS_018 | Admin trả hộ khoản mượn của member | Đã phủ | FLOW-05 |
| TS_019 | Trả khoản mượn không tồn tại / id sai | Chưa tự động hóa |  |
| TS_020 | Admin đặt hạn trả bằng nút "Set due date" | Đã phủ | FLOW-05 |
| TS_021 | Đặt hạn trả với ngày không hợp lệ | Đã phủ | FLOW-24 |
| TS_022 | Đặt hạn trả cho khoản đã trả | Đã phủ | FLOW-24 |
| TS_023 | Member không dùng được công cụ đặt hạn trả | Đã phủ | FLOW-24 |
| TS_024 | Đặt hạn trả cho khoản mượn không tồn tại | Chưa tự động hóa |  |

### Gia hạn và danh sách khoản mượn (`GH_`, trang tính "Thanh Sáng - Mượn trả sách")

| ID | Tóm tắt | Trạng thái | Flow / lý do |
|---|---|---|---|
| GH_001 | Check nút "Renew" và nhãn "Renewed" | Chưa tự động hóa |  |
| GH_002 | Check trạng thái rỗng của danh sách | Đã phủ | FLOW-04, 14 |
| GH_003 | Gia hạn thành công - cộng thêm 7 ngày vào hạn trả hiện tại | Bị chặn do lỗi | LOAN-3 (gia hạn tính từ hôm nay) |
| GH_004 | Gia hạn khi hạn trả còn xa - phải cộng vào hạn cũ | Bị chặn do lỗi | LOAN-3 (gia hạn tính từ hôm nay) |
| GH_005 | Gia hạn lần thứ hai | Đã phủ | FLOW-24 |
| GH_006 | Gia hạn khoản mượn đã quá hạn | Chưa tự động hóa |  |
| GH_007 | Gia hạn khoản mượn đã trả | Đã phủ | FLOW-24 |
| GH_008 | Gia hạn khoản mượn của người khác | Đã phủ | FLOW-24 |
| GH_009 | Admin gia hạn khoản mượn của member | Chưa tự động hóa |  |
| GH_010 | Gia hạn khoản mượn không tồn tại | Chưa tự động hóa |  |
| GH_011 | Tab All hiển thị mọi khoản mượn của tôi | Đã phủ | FLOW-04, 14 |
| GH_012 | Tab "Active" | Đã phủ | FLOW-04, 14 |
| GH_013 | Tab "Overdue" | Đã phủ | FLOW-04, 14 |
| GH_014 | Tab "Returned" | Đã phủ | FLOW-04, 14 |
| GH_015 | Phân trang danh sách khoản mượn (6 khoản/trang) | Đã phủ | FLOW-15 |
| GH_016 | Danh sách sắp xếp mới nhất trước | Đã phủ | FLOW-15 |
| GH_017 | Lọc theo status không hợp lệ | Đã phủ | FLOW-24 |
| GH_018 | Phân trang khoản mượn không hợp lệ | Chưa tự động hóa |  |
| GH_019 | Lọc status=overdue / active / returned | Chưa tự động hóa |  |
| GH_020 | Admin xem tất cả khoản mượn | Đã phủ | FLOW-16 |
| GH_021 | Admin tìm kiếm khoản mượn | Đã phủ | FLOW-16 |
| GH_022 | Tìm kiếm với ký tự % và _ | Chưa tự động hóa |  |
| GH_023 | Admin lọc theo trạng thái | Đã phủ | FLOW-16 |
| GH_024 | Member gọi API xem tất cả khoản mượn | Đã phủ | FLOW-24 |

### Hồ sơ (`HS_`, trang tính "Đào Minh Tùng - Hồ sơ & Quản trị")

| ID | Tóm tắt | Trạng thái | Flow / lý do |
|---|---|---|---|
| HS_001 | Check giao diện mặc định của màn hình "My profile" | Một phần | FLOW-23 |
| HS_002 | Check field Email chỉ đọc | Đã phủ | FLOW-23 |
| HS_003 | Check nhãn "Google linked" cho tài khoản Google | Đã phủ | FLOW-22 |
| HS_004 | Check bố cục, căn chỉnh, responsive | Chưa tự động hóa |  |
| HS_005 | Để trống field "Full name" | Đã phủ | FLOW-23 |
| HS_006 | Full name 1 ký tự (biên dưới - 1) | Đã phủ | FLOW-23 |
| HS_007 | Full name 2 ký tự (biên dưới) | Đã phủ | FLOW-23 |
| HS_008 | Full name 50 ký tự (biên trên) | Đã phủ | FLOW-23 |
| HS_009 | Full name 51 ký tự (biên trên + 1) | Đã phủ | FLOW-23 |
| HS_010 | Full name chỉ có khoảng trắng | Đã phủ | FLOW-23 |
| HS_011 | Full name có space đầu/cuối | Đã phủ | FLOW-23 |
| HS_012 | Full name chứa HTML/JavaScript | Chưa tự động hóa |  |
| HS_013 | Để trống Phone | Đã phủ | FLOW-23 |
| HS_014 | Phone 9 chữ số (biên dưới) | Đã phủ | FLOW-23 |
| HS_015 | Phone 8 chữ số (biên dưới - 1) | Đã phủ | FLOW-23 |
| HS_016 | Phone 15 chữ số (biên trên) | Đã phủ | FLOW-23 |
| HS_017 | Phone 16 chữ số (biên trên + 1) | Đã phủ | FLOW-23 |
| HS_018 | Phone bắt đầu bằng dấu + | Đã phủ | FLOW-23 |
| HS_019 | Phone chứa chữ cái | Đã phủ | FLOW-23 |
| HS_020 | Phone chứa dấu gạch/khoảng trắng hoặc dấu + ở giữa | Đã phủ | FLOW-23 |
| HS_021 | Thông tin hồ sơ hiển thị đúng | Đã phủ | FLOW-23 |
| HS_022 | Thống kê khoản mượn trên hồ sơ | Đã phủ | FLOW-01, 04, 14 |
| HS_023 | Cập nhật hồ sơ thành công | Đã phủ | FLOW-03, 23 |
| HS_024 | Tên mới hiển thị ở các màn hình khác | Đã phủ | FLOW-23 |
| HS_025 | Cập nhật hồ sơ bằng phím Enter | Chưa tự động hóa |  |
| HS_026 | Không thể đổi email qua API | Chưa tự động hóa |  |
| HS_027 | Xem hồ sơ | Chưa tự động hóa |  |
| HS_028 | Xem hồ sơ khi chưa đăng nhập | Đã phủ | FLOW-24 |
| HS_029 | Cập nhật hồ sơ với name thiếu hoặc sai kiểu | Chưa tự động hóa |  |
| HS_030 | Cập nhật hồ sơ với phone sai kiểu | Chưa tự động hóa |  |

### Mật khẩu và xóa tài khoản (`MK_`, trang tính "Đào Minh Tùng - Hồ sơ & Quản trị")

| ID | Tóm tắt | Trạng thái | Flow / lý do |
|---|---|---|---|
| MK_001 | Check giao diện thẻ "Change password" | Chưa tự động hóa |  |
| MK_002 | Check thẻ Change password với tài khoản Google | Đã phủ | FLOW-22 |
| MK_003 | Check hộp thoại "Delete your account?" | Một phần | FLOW-03 |
| MK_004 | Để trống Current password | Đã phủ | FLOW-03 |
| MK_005 | Current password sai | Đã phủ | FLOW-03 |
| MK_006 | Để trống New password | Đã phủ | FLOW-03 |
| MK_007 | New password 7 ký tự (biên dưới - 1) | Đã phủ | FLOW-03 |
| MK_008 | New password 8 ký tự (biên dưới) | Chưa tự động hóa |  |
| MK_009 | New password 64 ký tự (biên trên) | Chưa tự động hóa |  |
| MK_010 | New password 65 ký tự (biên trên + 1) | Một phần | FLOW-03 (66 ký tự bị từ chối; chưa thử đúng biên 65 ký tự) |
| MK_011 | New password chỉ có chữ cái | Bị chặn do lỗi | PROF-1 (mật khẩu chỉ có chữ cái vẫn được chấp nhận khi đổi) |
| MK_012 | New password chỉ có chữ số | Bị chặn do lỗi | PROF-1 (mật khẩu chỉ có chữ số vẫn được chấp nhận khi đổi) |
| MK_013 | New password trùng Current password | Đã phủ | FLOW-03 |
| MK_014 | Đổi mật khẩu thành công | Đã phủ | FLOW-03 |
| MK_015 | Đổi mật khẩu bằng phím Enter | Chưa tự động hóa |  |
| MK_016 | Mật khẩu mới được lưu dạng băm | Chưa tự động hóa |  |
| MK_017 | Tài khoản chỉ có Google đổi mật khẩu qua API | Chưa tự động hóa |  |
| MK_018 | Đổi mật khẩu qua API khi chưa đăng nhập | Chưa tự động hóa |  |
| MK_019 | Xóa tài khoản - để trống ô xác nhận | Đã phủ | FLOW-03 |
| MK_020 | Xóa tài khoản - gõ sai chữ xác nhận | Đã phủ | FLOW-03 |
| MK_021 | Xóa tài khoản đang có sách chưa trả | Bị chặn do lỗi | PROF-2 (vẫn cho xóa khi còn sách đang mượn) |
| MK_022 | Xóa tài khoản thành công sau khi trả hết sách | Đã phủ | FLOW-03 |
| MK_023 | Dữ liệu liên quan sau khi xóa tài khoản | Chưa tự động hóa |  |
| MK_024 | Đăng ký lại bằng email đã xóa | Chưa tự động hóa |  |
| MK_025 | Admin cuối cùng không thể xóa tài khoản | Chưa tự động hóa |  |
| MK_026 | Hủy hộp thoại xóa tài khoản | Đã phủ | FLOW-03 |
| MK_027 | Xóa tài khoản qua API không có xác nhận | Chưa tự động hóa |  |

### Quản lý người dùng (admin) (`QT_`, trang tính "Đào Minh Tùng - Hồ sơ & Quản trị")

| ID | Tóm tắt | Trạng thái | Flow / lý do |
|---|---|---|---|
| QT_001 | Check giao diện tab "Users" | Chưa tự động hóa |  |
| QT_002 | Check dòng của chính admin | Đã phủ | FLOW-17 |
| QT_003 | Check phân quyền menu Admin | Đã phủ | FLOW-11 |
| QT_004 | Tìm theo tên | Đã phủ | FLOW-17 |
| QT_005 | Tìm theo email | Đã phủ | FLOW-17 |
| QT_006 | Tìm kiếm không có kết quả | Đã phủ | FLOW-17 |
| QT_007 | Tìm kiếm với ký tự % và _ | Chưa tự động hóa |  |
| QT_008 | Lọc theo vai trò Admins | Đã phủ | FLOW-17 |
| QT_009 | Lọc theo trạng thái Deactivated | Đã phủ | FLOW-17 |
| QT_010 | Kết hợp từ khóa tìm kiếm và bộ lọc vai trò | Bị chặn do lỗi | ADM-4 (bộ lọc vai trò bị bỏ qua khi có từ khóa tìm kiếm) |
| QT_011 | Kết hợp bộ lọc vai trò và trạng thái | Chưa tự động hóa |  |
| QT_012 | Phân trang danh sách người dùng (8 người/trang) | Đã phủ | FLOW-17 |
| QT_013 | Nâng member thành admin | Đã phủ | FLOW-18 |
| QT_014 | Hạ admin xuống member | Đã phủ | FLOW-18 |
| QT_015 | Admin đổi vai trò của chính mình | Bị chặn do lỗi | ADM-2 liên quan (tự đổi vai trò) |
| QT_016 | Đổi vai trò với giá trị không hợp lệ | Chưa tự động hóa |  |
| QT_017 | Vô hiệu hóa một người dùng | Đã phủ | FLOW-18 |
| QT_018 | Người dùng bị vô hiệu hóa không đăng nhập được | Đã phủ | FLOW-18 |
| QT_019 | Người dùng đang đăng nhập bị vô hiệu hóa - token cũ | Bị chặn do lỗi | ADM-1 (token của người dùng đã vô hiệu hóa vẫn dùng được) |
| QT_020 | Kích hoạt lại người dùng | Đã phủ | FLOW-18 |
| QT_021 | Admin vô hiệu hóa chính mình | Bị chặn do lỗi | ADM-2 (admin tự vô hiệu hóa được chính mình) |
| QT_022 | Vô hiệu hóa với giá trị không hợp lệ | Chưa tự động hóa |  |
| QT_023 | Mở khóa tài khoản bị khóa | Đã phủ | FLOW-21 |
| QT_024 | Mở khóa người dùng không tồn tại | Chưa tự động hóa |  |
| QT_025 | Member gọi API Admin | Đã phủ | FLOW-24 |
| QT_026 | Gọi API Admin khi chưa đăng nhập | Đã phủ | FLOW-24 |
| QT_027 | Danh sách người dùng với tham số không hợp lệ | Một phần | FLOW-24 (bộ lọc vai trò không hợp lệ) |
| QT_028 | Thao tác với id người dùng không hợp lệ | Chưa tự động hóa |  |

### Dashboard (`DB_`, trang tính "Đào Minh Tùng - Hồ sơ & Quản trị")

| ID | Tóm tắt | Trạng thái | Flow / lý do |
|---|---|---|---|
| DB_001 | Check giao diện tab "Dashboard" | Chưa tự động hóa |  |
| DB_002 | Check trạng thái chưa có khoản mượn | Chưa tự động hóa |  |
| DB_003 | Giá trị thống kê ban đầu | Chưa tự động hóa |  |
| DB_004 | Registered users tăng khi có người đăng ký | Đã phủ | FLOW-19 |
| DB_005 | Active loans và Copies on shelf khi có người mượn | Đã phủ | FLOW-19 |
| DB_006 | Overdue loans chỉ đếm khoản đang mượn đã quá hạn | Bị chặn do lỗi | ADM-3 (khoản đã trả bị tính là quá hạn) |
| DB_007 | Fines collected cộng dồn tiền phạt đã thu | Đã phủ | FLOW-19 |
| DB_008 | Most borrowed books - thứ tự và số lượt | Một phần | FLOW-19 (sách mượn nhiều nhất hiển thị đúng số lượt) |
| DB_009 | Most borrowed books - tối đa 5 sách | Đã phủ | FLOW-19 |
| DB_010 | Số liệu thay đổi khi admin thêm/xóa sách | Đã phủ | FLOW-12, 19 |
| DB_011 | Admin lấy thống kê | Đã phủ | FLOW-19 |
| DB_012 | Member lấy thống kê | Đã phủ | FLOW-24 |
