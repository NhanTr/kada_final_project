import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Đăng ký pilot thành công",
  description: "Đăng ký pilot đã được ghi nhận.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <main className="utility-page">
      <div className="utility-shell">
        <Link className="brand" href="/" aria-label="[Tên dự án] - về trang chủ">
          <span className="brand-mark" aria-hidden="true">
            F
          </span>
          <span>[Tên dự án]</span>
        </Link>
        <section className="utility-card success-card">
          <span className="utility-icon" aria-hidden="true">
            ✓
          </span>
          <p className="utility-kicker">Đăng ký pilot đã được ghi nhận</p>
          <h1>Cảm ơn bạn đã chia sẻ ca bán hàng cần làm cho khớp.</h1>
          <p>
            Đội ngũ sẽ liên hệ để tìm hiểu luồng từ đơn đến món, tiền, kho và
            lợi nhuận hiện tại. Đây chưa phải xác nhận tham gia pilot chính thức.
          </p>
          <div className="utility-note">
            <strong>Trong lúc chờ</strong>
            <span>
              Bạn có thể chuẩn bị số đơn trung bình, các kênh bán và khâu vận
              hành đang mất thời gian nhất. Có thể dùng dữ liệu mẫu hoặc ca đã
              ẩn thông tin nhạy cảm.
            </span>
          </div>
          <Link className="button button-primary button-large" href="/">
            Quay lại trang chủ <span aria-hidden="true">→</span>
          </Link>
        </section>
      </div>
    </main>
  );
}
