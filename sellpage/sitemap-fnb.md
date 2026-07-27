# Sitemap ban đầu — Website chatbot order F&B

## 1. Mục tiêu của cấu trúc

- Giúp chủ quán hiểu trong khoảng 5 giây: sản phẩm dành cho ai, giải quyết vấn đề gì và hoạt động như thế nào.
- Dẫn người xem theo một luồng duy nhất: **nhận ra vấn đề → hiểu giải pháp → thấy giá trị → tin tưởng → đăng ký dùng thử sớm**.
- Giữ phiên bản đầu gọn nhẹ: một landing page chính, một trang xác nhận và hai trang pháp lý.
- Không mô tả sản phẩm như đã hoàn thiện; mọi hình ảnh sản phẩm phải có nhãn **“Giao diện minh họa”** hoặc **“Quy trình dự kiến”**.

## 2. Sơ đồ sitemap

```text
/
├── #trang-chu
│   ├── Thanh điều hướng
│   └── Hero + CTA chính
├── #van-de
│   └── Ba thao tác thủ công phổ biến
├── #cach-hoat-dong
│   ├── Quy trình 4 bước
│   └── Xử lý giao dịch ngoại lệ
├── #tinh-nang
│   ├── Dành cho nhân viên
│   ├── Dành cho chủ quán
│   └── Dành cho kế toán
├── #doi-tuong-su-dung
│   ├── Cà phê và trà sữa
│   ├── Nhà hàng và quán ăn
│   ├── Quầy bán mang đi
│   └── Chuỗi nhiều chi nhánh
├── #demo
│   └── Storyboard quy trình dự kiến
├── #an-toan-minh-bach
│   ├── Quyền truy cập dữ liệu
│   ├── Phân quyền và lịch sử thao tác
│   └── Giới hạn hỗ trợ dữ liệu thuế
├── #dang-ky
│   └── Form đăng ký dùng thử sớm
├── #faq
│   └── Câu hỏi thường gặp
└── #cta-cuoi
    └── CTA đăng ký + Footer

/cam-on
├── Xác nhận đã nhận đăng ký
├── Thời gian dự kiến liên hệ
└── CTA quay lại trang chủ

/chinh-sach-bao-mat
└── Chính sách thu thập, sử dụng và lưu trữ dữ liệu

/dieu-khoan-su-dung
└── Điều khoản sử dụng website và chương trình thử nghiệm
```

## 3. Cấu trúc trang chủ

| Thứ tự | Khu vực | Mục đích | Nội dung chính | Hành động |
|---|---|---|---|---|
| 01 | Hero | Định vị sản phẩm ngay lập tức | Order trên Telegram, QR/mã đơn, tự ghép giao dịch, dashboard dòng tiền | **Đăng ký dùng thử sớm** |
| 02 | Vấn đề hiện tại | Tạo sự đồng cảm | Ghi đơn thủ công, gửi ảnh biên lai, khó đối chiếu cuối ca/kỳ | Xem giải pháp |
| 03 | Cách hoạt động | Làm rõ cơ chế | Chọn món → tạo đơn và QR → ghép giao dịch → cập nhật dashboard | Xem demo |
| 04 | Tính năng | Chứng minh tính hữu ích | Ba nhóm tính năng cho nhân viên, chủ quán và kế toán | Đăng ký dùng thử |
| 05 | Đối tượng sử dụng | Cá nhân hóa thông điệp | Bốn mô hình F&B và tình huống sử dụng tương ứng | Đăng ký theo mô hình |
| 06 | Demo | Giảm độ trừu tượng | Storyboard Telegram → thanh toán → dashboard | Xem quy trình |
| 07 | An toàn & minh bạch | Xây dựng niềm tin | Quyền tối thiểu, phân quyền, lịch sử thao tác và giới hạn hỗ trợ thuế | Xem FAQ |
| 08 | Đăng ký | Thu lead | Thông tin liên hệ và quy mô vận hành | Gửi đăng ký |
| 09 | FAQ | Gỡ rào cản | Cài đặt, ngân hàng, sai mã đơn, xuất dữ liệu, thuế, bảo mật, chi phí | Mở từng câu hỏi |
| 10 | CTA cuối | Chốt chuyển đổi | “Sẵn sàng giảm thao tác thủ công tại quán?” | **Đăng ký dùng thử sớm** |

## 4. Điều hướng chính

### Desktop

- Logo / `[Tên dự án]`
- Cách hoạt động
- Tính năng
- Đối tượng sử dụng
- Câu hỏi thường gặp
- Nút **Đăng ký dùng thử sớm**

### Mobile

- Logo / `[Tên dự án]`
- Menu thu gọn
- Nút CTA cố định hoặc luôn hiện ở vùng dễ chạm
- Các liên kết cuộn đến đúng section trên cùng một trang

## 5. Luồng chuyển đổi chính

```text
Nguồn truy cập
    ↓
Hero: hiểu lợi ích trong 5 giây
    ↓
Vấn đề + quy trình hoạt động
    ↓
Tính năng hoặc tình huống theo mô hình quán
    ↓
Demo + thông tin an toàn
    ↓
Form đăng ký dùng thử
    ↓
/cam-on
```

CTA tại Hero, khu vực tính năng/đối tượng và cuối trang đều dẫn đến `#dang-ky`. Mỗi CTA cần lưu nguồn riêng, ví dụ:

- `hero_primary`
- `features_midpage`
- `solution_card_cafe`
- `solution_card_restaurant`
- `final_cta`

## 6. Cấu trúc form đăng ký

### Bắt buộc

- Họ tên
- Số điện thoại hoặc email
- Tên hoặc mô hình kinh doanh
- Số chi nhánh
- Số đơn trung bình mỗi ngày
- Đồng ý để dự án liên hệ về chương trình thử nghiệm

### Không bắt buộc

- Telegram username

### Trạng thái giao diện

- Mặc định
- Đang gửi
- Dữ liệu chưa hợp lệ
- Lỗi mạng
- Đã tồn tại đăng ký
- Gửi thành công và chuyển đến `/cam-on`

## 7. Metadata và SEO ban đầu

| Trang | Title đề xuất | Mục đích tìm kiếm |
|---|---|---|
| `/` | Chatbot Telegram quản lý order và đối soát thanh toán cho F&B | Chatbot order, quản lý dòng tiền quán ăn, đối soát chuyển khoản |
| `/cam-on` | Đăng ký thành công \| `[Tên dự án]` | Không cần lập chỉ mục |
| `/chinh-sach-bao-mat` | Chính sách bảo mật \| `[Tên dự án]` | Minh bạch dữ liệu |
| `/dieu-khoan-su-dung` | Điều khoản sử dụng \| `[Tên dự án]` | Điều kiện sử dụng |

Trang `/cam-on` nên đặt `noindex`. Canonical của landing page trỏ về `/`.

## 8. Phạm vi phiên bản đầu

### Làm ngay

- Landing page một trang với đầy đủ các section trong sitemap.
- Form đăng ký và trang cảm ơn.
- Chính sách bảo mật và điều khoản sử dụng ở mức phù hợp với chương trình thử nghiệm.
- Theo dõi nhấn CTA, xem demo, gửi form, lỗi form và mở FAQ.

### Để giai đoạn sau

- Trang bảng giá độc lập.
- Trung tâm tài liệu/hướng dẫn.
- Blog hoặc thư viện kiến thức.
- Trang đăng nhập và dashboard sản phẩm.
- Trang giải pháp riêng cho từng mô hình F&B.
- Trang tích hợp ngân hàng hoặc đối tác.

## 9. Nguyên tắc nội dung bắt buộc

- Dùng nhất quán cụm **“ảnh biên lai”**, không dùng “bill”.
- Chỉ nói phần mềm **tổng hợp, chuẩn hóa và xuất dữ liệu hỗ trợ kê khai**.
- Không tuyên bố tự khai thuế, tự nộp thuế hoặc bảo đảm tuân thủ pháp luật.
- Không tuyên bố “an toàn tuyệt đối”.
- Dữ liệu demo phải là dữ liệu giả và không chứa thông tin ngân hàng hoặc khách hàng thật.
