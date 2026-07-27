import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Chính sách bảo mật",
  description:
    "Cách [Tên dự án] thu thập, sử dụng và lưu trữ thông tin đăng ký pilot.",
};

export default function PrivacyPage() {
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
        <h1>Chính sách bảo mật</h1>
        <p className="legal-lead">
          Chính sách này áp dụng cho thông tin bạn gửi qua biểu mẫu đăng ký dùng
          pilot trên website [Tên dự án].
        </p>

        <h2>1. Thông tin được thu thập</h2>
        <p>
          Chúng tôi nhận họ tên, số điện thoại hoặc email, tên và mô hình kinh
          doanh, số chi nhánh, lượng đơn trung bình mỗi ngày, Telegram username
          nếu bạn tự nguyện cung cấp, nguồn CTA và trạng thái đồng ý liên hệ.
        </p>

        <h2>2. Mục đích sử dụng</h2>
        <p>
          Thông tin được dùng để liên hệ về chương trình pilot, tìm hiểu
          quy trình vận hành thực tế, đánh giá mức độ phù hợp và cải thiện nội
          dung sản phẩm. Chúng tôi không bán thông tin đăng ký hoặc dùng thông
          tin này cho quảng cáo của bên thứ ba.
        </p>

        <h2>3. Lưu trữ và quyền truy cập</h2>
        <p>
          Dữ liệu biểu mẫu được lưu trong hệ thống của dự án và chỉ người có
          nhiệm vụ liên quan mới được truy cập. Sản phẩm vẫn ở giai đoạn ý
          tưởng; quy trình bảo mật chi tiết sẽ tiếp tục được hoàn thiện trước
          khi bắt đầu pilot.
        </p>

        <h2>4. Thời gian lưu và yêu cầu của bạn</h2>
        <p>
          Thông tin được giữ trong thời gian cần thiết cho chương trình thử
          pilot. Bạn có thể yêu cầu xem, sửa hoặc xóa thông tin bằng cách gửi
          email tới hello@ten-du-an.vn.
        </p>

        <h2>5. Thay đổi chính sách</h2>
        <p>
          Nếu phạm vi thu thập hoặc cách sử dụng dữ liệu thay đổi đáng kể,
          phiên bản mới sẽ được cập nhật tại trang này trước khi áp dụng.
        </p>
      </article>
    </main>
  );
}
