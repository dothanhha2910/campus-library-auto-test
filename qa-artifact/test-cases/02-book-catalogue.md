# Danh mục sách - ca kiểm thử

Yêu cầu: BOOK-01 Liệt kê/tìm kiếm/sắp xếp/phân trang, BOOK-02 Bộ lọc, BOOK-04..06 Thêm, sửa, xóa (quản trị viên).

| ID | Tiêu đề | Yêu cầu | Tự động hóa bằng |
|---|---|---|---|
| TC-08 | Tìm kiếm theo tên sách, tác giả và ISBN | BOOK-01 | FLOW-08 (`catalogue-flows.spec.ts`) |
| TC-09 | Sắp xếp theo tên sách, tác giả, năm và mới nhất | BOOK-01 | FLOW-09 (`catalogue-flows.spec.ts`) |
| TC-10 | Bộ lọc danh mục và "Available only" | BOOK-02, LOAN-01 | FLOW-10 (`catalogue-flows.spec.ts`) |
| TC-11 | Nội dung mỗi vai trò nhìn thấy trên danh mục sách | BOOK-01, AUTH-04 | FLOW-11 (`catalogue-flows.spec.ts`) |
| TC-12 | Vòng đời sách: thêm, sửa, xóa | BOOK-04, 05, 06, ADM-01 | FLOW-12 (`book-admin-flows.spec.ts`) |
| TC-13 | Kiểm tra hợp lệ và giá trị biên của biểu mẫu sách | BOOK-04, 05 | FLOW-13 (`book-admin-flows.spec.ts`) |

---

## TC-08 Tìm kiếm theo tên sách, tác giả và ISBN
- **Điều kiện tiên quyết:** Ba cuốn sách có chung một từ duy nhất trong tên sách và tác giả; một thành viên đã đăng nhập.

| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Tìm từ chung | Ba cuốn sách, theo thứ tự tên sách |
| 2 | Tìm từ đó viết HOA và có dấu cách ở hai bên | Cùng ba cuốn sách |
| 3 | Tìm một tác giả; một ISBN đầy đủ; một phần của ISBN | Mỗi lần ra cuốn sách tương ứng |
| 4 | Tìm chuỗi không khớp với gì | Thông báo "No results" |
| 5 | Tìm `O'Brien's` và `<b>bold</b>` | Không có lỗi; được xử lý như văn bản thuần |
| 6 | Xóa nội dung tìm kiếm | Danh mục sách được liệt kê lại |

## TC-09 Sắp xếp
- **Điều kiện tiên quyết:** Ba cuốn sách (Alpha 2001, Bravo 2020, Charlie 2010) với các tác giả Cara, Bert, Abe và một từ chung.

| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Tìm từ chung | Sắp xếp mặc định là Title tăng dần: Alpha, Bravo, Charlie |
| 2 | Đặt thứ tự giảm dần | Charlie, Bravo, Alpha |
| 3 | Sắp xếp theo Author tăng dần | Charlie, Bravo, Alpha |
| 4 | Sắp xếp theo Year tăng dần, rồi giảm dần | Alpha, Charlie, Bravo, rồi Bravo, Charlie, Alpha |
| 5 | Sắp xếp theo Newest | Charlie, Bravo, Alpha (sách thêm sau cùng đứng đầu) |

## TC-10 Bộ lọc danh mục và "Available only"
- **Điều kiện tiên quyết:** Danh mục X có một cuốn 1 bản và một cuốn 2 bản; một cuốn 2 bản thuộc danh mục Y.

| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Mở danh sách danh mục | X và Y có trong các lựa chọn |
| 2 | Lọc theo X, rồi bật "Available only" | Cả hai cuốn của X đều được liệt kê |
| 3 | Mượn bản cuối cùng của cuốn 1 bản | Cuốn sách biến khỏi danh sách chỉ-còn-sách |
| 4 | Tắt "Available only" | Cuốn sách xuất hiện lại và hiển thị 0 of 1 |
| 5 | Chọn "All categories" và tìm từ chung | Sách của X và Y đều được liệt kê |

## TC-11 Nội dung mỗi vai trò nhìn thấy trên danh mục sách
| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Với vai trò thành viên, tìm một cuốn sách | Thẻ sách hiển thị tác giả, danh mục, năm, ISBN và "2/2 available" |
| 2 | Kiểm tra các điều khiển | Không có nút sửa/xóa, không có "Add book"; menu: Books, My Loans, Profile |
| 3 | Tìm cuốn sách hết hàng có sẵn trong dữ liệu khởi tạo | "0/0 available"; *Borrow* bị vô hiệu hóa |
| 4 | Chuyển đổi giao diện sáng/tối | Giao diện thay đổi |
| 5 | Đăng nhập với vai trò quản trị viên | Có nút sửa/xóa trên thẻ sách, "Add book", thêm mục menu "Admin" |

## TC-12 Vòng đời sách: thêm, sửa, xóa
| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Quản trị viên ghi lại các số liệu trên bảng điều khiển | - |
| 2 | Thêm một cuốn sách với danh mục mới và 3 bản | Toast thành công; thẻ sách hiển thị "3/3 available" |
| 3 | Mở bảng điều khiển | Số sách +1, số bản trên kệ +3 |
| 4 | Đăng nhập với vai trò thành viên | Danh mục mới có trong bộ lọc; tìm thấy cuốn sách |
| 5 | Quản trị viên sửa sách, giữ nguyên ISBN: 5 bản, năm 1999 | Thành công; "5/5 available", năm 1999 |
| 6 | Nhấn xóa, rồi Cancel | Sách vẫn còn; hộp thoại nêu tên cuốn sách |
| 7 | Nhấn xóa và xác nhận | Thành công; sách biến mất; số sách trên bảng điều khiển trở về giá trị ban đầu |

## TC-13 Kiểm tra hợp lệ và giá trị biên của biểu mẫu sách
| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Gửi biểu mẫu trống | Không lưu gì; có lỗi ở cả sáu trường |
| 2 | Title 151, author 101, category 51 ký tự | Mỗi trường hợp bị từ chối |
| 3 | ISBN 9 hoặc 14 chữ số, có chữ cái, trùng với sách hiện có | Mỗi trường hợp bị từ chối |
| 4 | Year 1899 và năm sau; copies 0, 101 và -3 | Mỗi trường hợp bị từ chối |
| 5 | Lưu sách với tên 150 ký tự, tác giả 100 ký tự, danh mục 50 ký tự, ISBN 10 chữ số, năm 1900, 100 bản | Đã lưu |
| 6 | Lưu sách với ISBN 13 chữ số, năm hiện tại và 1 bản | Đã lưu |
