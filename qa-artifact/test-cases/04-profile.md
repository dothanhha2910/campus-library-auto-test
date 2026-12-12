# Hồ sơ cá nhân - test case

Yêu cầu: PROF-01 Hồ sơ và thống kê, PROF-02 Cập nhật, PROF-03 Đổi mật khẩu, PROF-04 Xóa tài khoản.
(Xóa tài khoản đang còn sách mượn không được tự động hóa: lỗi PROF-2.)

| ID | Tiêu đề | Yêu cầu | Tự động hóa thành |
|---|---|---|---|
| TC-03 | Hồ sơ và vòng đời tài khoản: chỉnh sửa, quy tắc mật khẩu, đăng nhập lại, xóa | PROF-02, 03, 04, AUTH-02 | FLOW-03 (`account-flows.spec.ts`) |
| TC-23 | Chỉnh sửa hồ sơ: kiểm tra tên và số điện thoại, thay đổi đã lưu hiển thị ở mọi nơi | PROF-01, PROF-02 | FLOW-23 (`profile-flows.spec.ts`) |

---

## TC-03 Hồ sơ và vòng đời tài khoản
| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Lưu tên và số điện thoại mới | Toast "Profile updated"; thanh trên cùng hiển thị tên mới |
| 2 | Đổi mật khẩu với mật khẩu hiện tại để trống | Bị từ chối; lỗi hiển thị dưới Current password |
| 3 | Đổi mật khẩu thành: để trống, 7 ký tự, 66 ký tự, trùng mật khẩu hiện tại | Mỗi trường hợp đều bị từ chối; lỗi hiển thị dưới New password |
| 4 | Đổi mật khẩu với mật khẩu hiện tại sai | Bị từ chối; lỗi hiển thị dưới Current password |
| 5 | Đổi mật khẩu đúng cách | Toast "Password updated" |
| 6 | Đăng xuất; đăng nhập bằng mật khẩu cũ | "Invalid email or password" |
| 7 | Đăng nhập bằng mật khẩu mới; mở Profile | Đăng nhập thành công; tên và số điện thoại mới được giữ nguyên |
| 8 | Mở *Delete account*; xác nhận với ô văn bản để trống, rồi với "delete me" | Không xóa gì; hộp thoại vẫn mở |
| 9 | Hủy | Vẫn đang đăng nhập |
| 10 | Mở *Delete account* và nhập DELETE | Toast "Your account has been deleted"; chuyển về màn hình đăng nhập |
| 11 | Đăng nhập lại | "Invalid email or password" |

## TC-23 Chỉnh sửa hồ sơ
| # | Bước | Kết quả mong đợi |
|---|---|---|
| 1 | Mở Profile | Hiển thị tên, e-mail và vai trò "member"; e-mail chỉ đọc; thống kê 0/0/$0 |
| 2 | Lưu tên để trống, 1 ký tự, 51 ký tự, chỉ gồm khoảng trắng | Mỗi trường hợp đều bị từ chối với lỗi Name |
| 3 | Lưu số điện thoại 8 chữ số, 16 chữ số, chữ cái, dấu gạch ngang | Mỗi trường hợp đều bị từ chối với lỗi Phone |
| 4 | Lưu "Al" với 9 chữ số; sau đó 50 ký tự với `+` và 15 chữ số | Cả hai đều được lưu |
| 5 | Lưu tên mới có thừa khoảng trắng và số điện thoại để trống | Được lưu; tên được cắt khoảng trắng và hiển thị trên thanh trên cùng |
| 6 | Tải lại trang | Vẫn đăng nhập; tên được giữ, số điện thoại trống, e-mail không đổi |
