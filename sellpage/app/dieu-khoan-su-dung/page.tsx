import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Điều khoản sử dụng",
  description:
    "Điều kiện sử dụng website và chương trình pilot của [Tên dự án].",
};

export default function TermsPage() {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <div className="legal-container">
          <Link className="brand" href="/">
            <span className="brand-mark" aria-hidden="true">
              F
            </span>
            <span>[Tên dự án]</span>
          </Link>
          <Link className="legal-back" href="/">
            ← Về trang chủ
          </Link>
        </div>
      </header>
      <article className="legal-container legal-article">
        <p className="utility-kicker">Cập nhật ngày 24/07/2026</p>
        <h1>Điều khoản sử dụng</h1>
        <p className="legal-lead">
          Website giới thiệu sản phẩm và thu đăng ký pilot. Việc
          gửi biểu mẫu không tạo hợp đồng mua bán hoặc cam kết cung cấp dịch vụ.
        </p>

        <h2>1. Trạng thái sản phẩm</h2>
        <p>
          Mọi màn hình, QR, dashboard và
          quy trình trên website đều là giao diện minh họa hoặc quy trình dự
          kiến, có thể thay đổi trong quá trình phát triển.
        </p>

        <h2>2. Chương trình pilot</h2>
        <p>
          Đăng ký chỉ thể hiện mong muốn được liên hệ. Việc lựa chọn quán tham
          gia, thời điểm pilot, phạm vi tính năng và điều kiện sử dụng sẽ
          được trao đổi riêng khi chương trình sẵn sàng.
        </p>

        <h2>3. Dữ liệu quản trị</h2>
        <p>
          Dashboard có thể tổng hợp doanh thu, tiền đã thu, công nợ, giá vốn và
          lợi nhuận quản trị. Kết quả phụ thuộc vào độ đầy đủ và chính xác của
          dữ liệu đầu vào, không phải cam kết về lợi nhuận.
        </p>

        <h2>4. Nội dung được phép sử dụng</h2>
        <p>
          Bạn có thể xem và chia sẻ đường dẫn website cho mục đích tìm hiểu.
          Không được sao chép giao diện, nội dung hoặc nhận diện để gây nhầm lẫn
          rằng một bên khác là chủ sở hữu dự án.
        </p>

        <h2>5. Liên hệ</h2>
        <p>
          Câu hỏi về website hoặc chương trình pilot có thể gửi tới
          hello@ten-du-an.vn.
        </p>
      </article>
    </main>
  );
}
