# Campus Library - kiểm thử chức năng tự động

Bộ test Playwright (TypeScript) kiểm tra **chức năng** của Campus Library so với các yêu cầu trong
[README](https://github.com/Dothanhha2910/campus-library#readme) của ứng dụng và trong tài liệu kiểm thử của nhóm (AUTH, BOOK, LOAN, PROF, ADM).
Kiểm thử phi chức năng (hiệu năng, bảo mật, tương thích) nằm ngoài phạm vi.
Bộ test được viết theo đúng **Page Object Model** (xem [Quy tắc POM](#quy-tắc-pom)).

## Yêu cầu trước khi chạy

- **Node.js 22.13 trở lên** (`node -v`); backend của ứng dụng cần phiên bản này để dùng SQLite tích hợp sẵn.
- Ứng dụng cần kiểm thử, được clone **cạnh repository này** và đã cài dependencies:

```
SQA/
├── campus-library/            git clone https://github.com/Dothanhha2910/campus-library.git
│   └── backend/               cd backend && npm install
└── campus-library-auto-test/  repository này
```

Nếu ứng dụng nằm ở nơi khác, đặt biến `CAMPUS_LIBRARY_BACKEND` trỏ tới thư mục `backend`:
`CAMPUS_LIBRARY_BACKEND=/path/to/campus-library/backend npm test`.

## Cách chạy

```bash
cd campus-library-auto-test
npm install
npx playwright install chromium     # chỉ cần lần đầu
npm test                            # kiểm tra POM + chạy toàn bộ test
npm run test:headed                 # xem trình duyệt chạy
npm run test:ui                     # chế độ Playwright UI
npm run typecheck                   # chỉ kiểm tra TypeScript
npm run check:pom                   # chỉ kiểm tra quy tắc POM
npx playwright test -g "FLOW-13"    # chạy một flow
npm run report                      # mở báo cáo HTML của lần chạy gần nhất
```

Playwright tự khởi động backend (`playwright.config.ts`): cổng **3100**, file SQLite riêng trong `.tmp/`,
được seed lại dữ liệu mới ở mỗi lần chạy, bật chế độ giả lập Google. Dữ liệu của ứng dụng trong `backend/data/`
không bị đụng tới và bạn không cần chạy ứng dụng trước.

Bộ test chạy trên ứng dụng ở **trạng thái mặc định** và chỉ chứa các flow đạt ở trạng thái đó.
Các flow làm lộ lỗi của ứng dụng không nằm trong bộ test; chúng được ghi lại thành test case thủ công
(xem [Lỗi đã biết của ứng dụng](#lỗi-đã-biết-của-ứng-dụng)).

**Một test thất bại nghĩa là ứng dụng không hoạt động đúng như đặc tả.**
Tiêu đề và phép kiểm tra của test bám theo các quy tắc đã được tài liệu hóa của ứng dụng; hãy điều tra khi test thất bại, và nếu test đúng thì báo cáo lỗi.

## Cấu trúc thư mục

```
campus-library-auto-test/
├── playwright.config.ts        server, cấu hình trình duyệt
├── qa-artifact/                test case và độ phủ của file test (tài liệu)
├── scripts/check-pom.mjs       kiểm tra quy tắc POM (chạy trước `npm test`)
├── src/
│   ├── pages/                  PAGE OBJECT - nơi duy nhất biết về HTML
│   │   ├── BasePage.ts, AuthPage.ts           hành vi dùng chung
│   │   ├── LoginPage / RegisterPage / BooksPage / LoansPage / ProfilePage
│   │   ├── admin/AdminDashboardPage / AdminUsersPage / AdminLoansPage
│   │   ├── components/         thành phần giao diện tái sử dụng (toast, hộp thoại, phân trang, thanh trên, dòng, thẻ sách)
│   │   ├── support/            hàm chờ + phân tích dữ liệu cho page object
│   │   └── App.ts              registry: mọi page object của một trang trình duyệt
│   ├── api/                    API object chỉ dùng để CHUẨN BỊ dữ liệu (facade Backend)
│   ├── support/                tạo dữ liệu test, Arrange (chuẩn bị qua API), AuthSession
│   ├── fixtures/index.ts       Playwright fixtures: app, backend, arrange, session, seedAdmin
│   └── config/env.ts           tài khoản seed và hằng số quy tắc nghiệp vụ theo đặc tả
└── tests/flows/                SPEC - 24 flow kiểm thử đầu-cuối / hệ thống, chỉ mô tả hành vi
```

Mỗi test là một **hành trình người dùng đi qua nhiều module** (và thường nhiều người), không phải kiểm tra
một field đơn lẻ. Nhiều vai trò lần lượt thao tác trong cùng một trình duyệt qua giao diện thật
(`ui.switchTo(user)` đăng xuất rồi đăng nhập). Dữ liệu không thuộc hành trình được tạo qua API.

| Flow | Hành trình | Spec |
|---|---|---|
| FLOW-01 | Đăng ký -> tìm kiếm -> mượn -> My Loans -> thống kê hồ sơ -> đăng xuất rồi đăng nhập lại | `member-journey` |
| FLOW-02 | Bản cuối cùng: mượn, thành viên thứ hai chờ, trả, thành viên thứ hai mượn | `member-journey` |
| FLOW-03 | Sửa hồ sơ, quy tắc mật khẩu, đổi mật khẩu, hộp thoại xóa tài khoản, xóa | `account-flows` |
| FLOW-04 | Các tab lịch sử mượn theo dõi một khoản mượn từ Overdue sang Returned, tính phạt, hồ sơ khớp | `loan-flows` |
| FLOW-05 | Admin tìm khoản mượn theo email, dời hạn trả, trả hộ thành viên | `loan-flows` |
| FLOW-06 | Form đăng ký và đăng nhập: lỗi, trùng email (khác hoa/thường), sai thông tin, nút demo, phím Enter | `access-flows` |
| FLOW-07 | Chưa đăng nhập / token giả / member không vào được trang được bảo vệ hoặc trang Admin | `access-flows` |
| FLOW-08 | Tìm theo tên, tác giả, ISBN, hoa/thường, khoảng trắng, ký tự đặc biệt | `catalogue-flows` |
| FLOW-09 | Sắp xếp theo tên, tác giả, năm, mới nhất, cả hai chiều | `catalogue-flows` |
| FLOW-10 | Bộ lọc thể loại và "Available only"; sách đã hết bản biến mất khỏi danh sách | `catalogue-flows` |
| FLOW-11 | Member và administrator thấy gì ở danh mục sách; đổi giao diện sáng/tối | `catalogue-flows` |
| FLOW-12 | Admin thêm sách, member tìm thấy, admin sửa, hủy và xác nhận xóa; dashboard thay đổi theo | `book-admin-flows` |
| FLOW-13 | Form sách: kiểm tra từng field, chấp nhận giá trị biên | `book-admin-flows` |
| FLOW-14 | Trả đúng hạn: mượn 14 ngày, không phạt, trả lại tồn kho, mượn lại | `borrowing-flows` |
| FLOW-15 | Phân trang lịch sử mượn: sáu khoản mỗi trang, mới nhất trước | `borrowing-flows` |
| FLOW-16 | Admin All loans: tìm theo thành viên và sách, lọc theo trạng thái | `admin-flows` |
| FLOW-17 | Danh sách người dùng của admin: tìm kiếm, lọc trạng thái và vai trò, phân trang | `admin-flows` |
| FLOW-18 | Vô hiệu hóa chặn đăng nhập, kích hoạt lại khôi phục, nâng và hạ quyền | `admin-flows` |
| FLOW-19 | Dashboard theo dõi sách mới, khoản mượn, lần trả muộn và danh sách mượn nhiều nhất | `admin-flows` |
| FLOW-20 | Form đăng ký: quy tắc field, giá trị biên, phím Enter | `auth-flows` |
| FLOW-21 | Năm lần sai mật khẩu khóa tài khoản, admin mở khóa | `auth-flows` |
| FLOW-22 | Google SSO: đóng hộp thoại, liên kết tài khoản có sẵn, tài khoản chỉ dùng Google không có mật khẩu | `auth-flows` |
| FLOW-23 | Sửa hồ sơ: kiểm tra tên và số điện thoại, thay đổi được lưu ở mọi nơi | `profile-flows` |
| FLOW-24 | Hợp đồng REST: token, kiểm tra vai trò, kiểm tra request, quy tắc mượn | `api-flows` |

24 trường hợp này cũng được viết lại thành test case dạng thủ công (các bước và kết quả mong đợi) trong
[`qa-artifact/test-cases/`](qa-artifact/test-cases/README.md). Các flow này bao phủ những test case nào trong file test của nhóm
(`Campus-Library-Test-Document.xlsx`, 386 test case) được ghi tại
[`qa-artifact/test-document-coverage.md`](qa-artifact/test-document-coverage.md).

## Lỗi đã biết của ứng dụng

Bộ test chạy trên ứng dụng ở trạng thái mặc định và chỉ chứa các flow đạt ở trạng thái đó.
Ứng dụng có các lỗi đã biết (AUTH-1..4, BOOK-1..5, LOAN-1..5, PROF-1..2, ADM-1..4 và hai lỗi phía
front-end); hành vi bị ảnh hưởng bởi các lỗi này **không được tự động hóa**. Danh sách lỗi, cùng các test case thủ công bị chặn bởi chúng, nằm ở
[`qa-artifact/test-cases/README.md`](qa-artifact/test-cases/README.md). Khi một lỗi được sửa, hãy thêm
flow tương ứng vào `tests/flows/`.

## Quy tắc POM

`npm run check:pom` (một phần của `npm test`) sẽ làm build thất bại nếu vi phạm một trong các quy tắc sau.

1. **Spec không chứa selector.** Không có `locator()`, `getByRole()`, CSS, XPath và không dùng `page` thô của Playwright.
   Spec chỉ làm việc với page object, lấy qua fixture `app`.
2. **Mọi locator nằm trong page object**, dưới dạng thành viên private. Các phương thức public là việc người dùng
   làm (`books.search(...)`, `loans.renew(...)`) hoặc đọc (`getFieldError(...)`).
3. **Page object không bao giờ assert.** Chúng trả về giá trị (chuỗi, số, ngày, đối tượng nhỏ) và
   spec chạy `expect` trên đó. Page object chỉ *chờ* điều kiện, không bao giờ chờ thời gian cố định.
4. **Page object không phụ thuộc lẫn nhau.** Phần dùng chung là component (`components/`) hoặc lớp cơ sở;
   registry `App` là nơi duy nhất tạo mọi page object.
5. **Phần giao diện lặp lại là component**: toast, hộp thoại, phân trang, thanh trên, thẻ sách, dòng khoản mượn.
6. **Chuẩn bị dữ liệu qua API, không qua giao diện** (`arrange`, `backend`, `session`), để một test
   chỉ kiểm tra đúng hành vi nêu trong tiêu đề. Spec không bao giờ assert các bước chuẩn bị.

Các phương thức page object có gửi dữ liệu trả về điều người dùng thấy tiếp theo: toast vừa hiện
(`{ type, text }`) hoặc `null` khi form vẫn mở và có lỗi kiểm tra. Nhờ đó một spec có thể kiểm tra cả hai kết quả
bằng cùng một phương thức.

## Viết một flow mới

```ts
import { SEED_ADMIN } from '../../src/config/env';
import { expect, test } from '../../src/fixtures';

test('FLOW-xx member borrows, admin sees the loan', async ({ app, arrange, ui }) => {
  const member = await arrange.member();                 // chuẩn bị qua API
  const book = await arrange.book();

  await ui.signIn(member);                               // form đăng nhập thật
  await app.books.search(book.title);                    // thao tác qua page object
  await app.books.borrow(book.title);

  await ui.switchTo(SEED_ADMIN);                         // đăng xuất, đăng nhập với vai trò khác
  await app.adminLoans.open();
  await app.adminLoans.search(book.title);

  expect(await app.adminLoans.getLoan(book.title).getMemberEmail()).toBe(member.email);
});
```

Nếu thiếu page cần dùng, hãy thêm page object (hoặc một phương thức) trong `src/pages` - không bao giờ thêm
selector vào spec. Dùng `session.signInAs(user)` (chèn token) khi việc đăng nhập không phải là một phần của
hành trình. Khi trình duyệt đã ở trong khu vực Admin, dùng `adminDashboard.refresh()`
thay cho `open()` (điều hướng chỉ đổi hash sẽ không chuyển tab).

## Dữ liệu test và tính độc lập

Các test dùng chung một server và cơ sở dữ liệu và chạy lần lượt (`workers: 1`), nhưng độc lập
với nhau và không phụ thuộc thứ tự:

- mỗi test tự tạo người dùng và sách của riêng mình với tên duy nhất (`uid()`), không dùng dữ liệu seed
  (trừ các kiểm tra chỉ đọc dữ liệu seed);
- các flow cần nhiều sách tạo chúng với một token duy nhất dùng chung rồi tìm theo token đó, nên các
  sách khác trong cơ sở dữ liệu không ảnh hưởng;
- test dashboard so sánh số liệu *trước và sau* khi thay đổi thay vì giá trị tuyệt đối;
- admin seed được dùng cho các bước của admin; admin tạo riêng cho test được hạ quyền lại ở bước teardown.

Khoản mượn trở thành quá hạn thông qua endpoint đổi hạn trả của admin (`arrange.overdueLoan`), nên không test nào
phải chờ thời gian thực trôi qua.

## Gỡ lỗi khi test thất bại

- `npx playwright test <file> --headed` để xem chạy, hoặc `--debug` để chạy từng bước.
- Test thất bại giữ lại ảnh chụp màn hình và trace: `npx playwright show-trace test-results/<test>/trace.zip`.
- Báo cáo HTML (`npm run report`) hiển thị từng bước kèm ảnh chụp màn hình.
