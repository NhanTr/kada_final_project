import Link from "next/link";

const plans = [
  {
    name: "Standard",
    limit: "Tối đa 100 giao dịch/tháng",
    description: "Cho quán bắt đầu số hóa vận hành.",
    features: [
      "Order/POS và bếp/KDS",
      "QR thanh toán và đối soát SePay",
      "Chốt ca, doanh thu và tiền đã thu",
      "Phân quyền cơ bản",
    ],
  },
  {
    name: "Pro",
    limit: "101–1.000 giao dịch/tháng",
    description: "Cho quán bán đa kênh và cần nhìn tiếp đến phần còn lại.",
    features: [
      "Mọi phần của Standard",
      "Website order và Telegram Order",
      "Kho, giá vốn và công nợ cơ bản",
      "Lợi nhuận quản trị tạm tính khi dữ liệu đầy đủ",
    ],
  },
  {
    name: "Pro Max",
    limit: "1.001–1.000.000 giao dịch/tháng",
    description: "Cho chuỗi nhỏ hoặc mô hình có lượng giao dịch lớn.",
    features: [
      "Mọi phần của Pro",
      "Dashboard chuỗi",
      "Audit log, phê duyệt và hạn mức",
      "Chốt ngày và cảnh báo theo chi nhánh",
    ],
  },
];

const roiInputs = [
  "Số chi nhánh, số đơn/ngày và giá trị đơn trung bình",
  "Giờ chốt ca, đối soát thủ công và chi phí nhân sự theo giờ",
  "Giá trị chênh lệch và tỷ lệ cần xử lý thủ công",
  "Phí triển khai và phí thuê bao sau khi được xác nhận",
];

export default function PricingPage() {
  return (
    <main className="pricing-page">
      <header className="site-header">
        <div className="container nav-shell">
          <Link className="brand" href="/" aria-label="[Tên dự án] - về trang chủ">
            <img className="brand-logo" src="/logo.png" alt="" aria-hidden="true" />
            <span>[Tên dự án]</span>
            <span className="brand-status">Đang xác nhận giá</span>
          </Link>
          <nav className="main-nav" aria-label="Điều hướng chính">
            <Link href="/#cach-hoat-dong">Cách hoạt động</Link>
            <Link href="/#tinh-nang">Tính năng</Link>
            <Link href="/#dang-ky">Đăng ký pilot</Link>
          </nav>
          <Link className="button button-primary nav-cta" href="/#dang-ky">
            Đăng ký pilot
          </Link>
        </div>
      </header>

      <section className="pricing-hero" aria-labelledby="pricing-title">
        <div className="container pricing-hero-inner">
          <span className="pricing-kicker">
            <i aria-hidden="true" />
            Bảng giá và ROI
          </span>
          <h1 id="pricing-title">
            Giá trị trước khi
            <br />
            <span>nói về giá.</span>
          </h1>
          <p>
            Quán không đầu tư chỉ để có thêm một màn hình bán hàng. Quán đầu tư
            để đơn, món, tiền, kho và lợi nhuận có thể kiểm tra trên cùng một
            dòng vận hành.
          </p>
        </div>
      </section>

      <section className="pricing-plans" aria-label="Các gói dự kiến">
        <div className="container pricing-grid">
          {plans.map((plan, index) => (
            <article
              className={`pricing-card ${index === 1 ? "is-featured" : ""}`}
              key={plan.name}
            >
              {index === 1 && <span className="popular-label">Bán đa kênh</span>}
              <div className="plan-heading">
                <h2>{plan.name}</h2>
                <p>{plan.description}</p>
              </div>
              <div className="plan-price">
                <strong>Chưa công bố</strong>
                <span>{plan.limit}</span>
              </div>
              <Link
                className={`button plan-button ${
                  index === 1 ? "button-primary" : "button-secondary"
                }`}
                href={`/?goi=${encodeURIComponent(plan.name)}#dang-ky`}
              >
                Trao đổi về pilot <span aria-hidden="true">→</span>
              </Link>
              <div className="plan-divider" />
              <strong className="feature-title">Phạm vi dự kiến:</strong>
              <ul className="plan-features">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <span aria-hidden="true">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="pricing-note container">
          Giá, phí triển khai, giới hạn người dùng/thiết bị, chính sách pilot và
          SLA phải được xác nhận trước khi công bố.
        </p>
      </section>

      <section className="pricing-comparison section" aria-labelledby="roi-title">
        <div className="container">
          <div className="pricing-section-heading">
            <span className="section-kicker">Mô phỏng ROI</span>
            <h2 id="roi-title">Kiểm tra giả định trước khi quyết định.</h2>
            <p>
              ROI là mô phỏng để kiểm tra giả định; không phải cam kết tiết kiệm
              hoặc hoàn vốn.
            </p>
          </div>
          <div className="proof-grid">
            {roiInputs.map((item, index) => (
              <article key={item}>
                <span aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>Đầu vào {index + 1}</h3>
                  <p>{item}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pricing-final-cta">
        <div className="container pricing-final-inner">
          <div>
            <span>Bắt đầu bằng một ca bán hàng</span>
            <h2>Chưa cần chọn gói ngay.</h2>
            <p>
              Chia sẻ quy mô và khâu đang mất thời gian nhất để cùng xác định
              phạm vi pilot phù hợp.
            </p>
          </div>
          <Link className="button button-light button-large" href="/#dang-ky">
            Đăng ký pilot <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <footer className="site-footer pricing-footer">
        <div className="container footer-bottom">
          <p>© 2026 [Tên dự án]. Khớp đơn. Rõ tiền. Thấy lãi.</p>
          <div>
            <Link href="/chinh-sach-bao-mat">Chính sách bảo mật</Link>
            <Link href="/dieu-khoan-su-dung">Điều khoản sử dụng</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
