import Link from "next/link";

import { homeContent } from "../../content/home";

export function HomeHero() {
  const { hero } = homeContent;

  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="container home-hero-grid">
        <div className="home-hero-copy">
          <span className="section-kicker">{hero.kicker}</span>
          <h1 id="home-title">
            {hero.title} <span>{hero.highlightedTitle}</span>
          </h1>
          <p className="home-hero-description">{hero.description}</p>
          <div className="home-hero-actions">
            <Link className="button button-primary button-large" href="#dang-ky">
              Đăng ký pilot <span aria-hidden="true">→</span>
            </Link>
            <Link className="button button-secondary button-large" href="#cach-hoat-dong">
              Xem cách hoạt động
            </Link>
          </div>
          <blockquote>{hero.promise}</blockquote>
        </div>

        <div className="operation-preview" aria-label="Giao diện minh họa quy trình vận hành">
          <span className="preview-badge">Giao diện minh họa</span>
          <div className="preview-order">
            <small>Đơn hàng</small>
            <strong>Một mã xuyên suốt</strong>
            <span>Order → Bếp → Thanh toán</span>
          </div>
          <div className="preview-flow" aria-hidden="true">
            <span>01</span><i /><span>02</span><i /><span>03</span>
          </div>
          <div className="preview-statuses">
            <p><span className="status-dot status-dot-pending" />Đang chờ món</p>
            <p><span className="status-dot status-dot-success" />Tiền đã khớp</p>
            <p><span className="status-dot status-dot-action" />Có dấu vết</p>
          </div>
          <div className="preview-summary">
            <small>Cuối dòng vận hành</small>
            <strong>Doanh thu · Kho · Giá vốn · Lợi nhuận</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
