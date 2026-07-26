const solutionCards = [
  {
    number: "01",
    title: "Cà phê & trà sữa",
    description:
      "Xử lý nhanh topping, ghi chú và nhiều lượt chuyển khoản nhỏ. Nhân viên biết đơn nào đang chờ, giao dịch nào cần kiểm tra.",
    tags: ["Topping rõ ràng", "QR theo đơn"],
  },
  {
    number: "02",
    title: "Nhà hàng & quán ăn",
    description:
      "Theo dõi bàn, khu vực, tách gộp và nhiều station. Bếp chỉ thấy phần việc của mình, chủ quán vẫn truy được toàn bộ dòng vận hành.",
    tags: ["Dấu vết thao tác", "Đồng bộ bếp"],
  },
  {
    number: "03",
    title: "Take-away & bán online",
    description:
      "Đơn từ website, Telegram và quầy cùng đổ về một hàng chờ. Ngoại lệ thanh toán không bị ép khớp khi chưa đủ bằng chứng.",
    tags: ["Một hàng chờ", "Đối soát tự động"],
  },
  {
    number: "04",
    title: "Chuỗi nhỏ 1–10 chi nhánh",
    description:
      "Mỗi chi nhánh có quyền và dữ liệu riêng nhưng cùng dùng một chuẩn đơn, tiền, kho và báo cáo để chủ quán nhìn toàn chuỗi.",
    tags: ["Phân quyền", "Báo cáo chuỗi"],
  },
];

const pilotMetrics = [
  {
    value: "01",
    title: "Thời gian tạo đơn",
    description: "Đo tốc độ tạo đơn và tỷ lệ nhân viên phải nhập lại.",
  },
  {
    value: "02",
    title: "Tốc độ khớp tiền",
    description: "Đo thời gian từ lúc tiền về đến khi đơn đổi trạng thái.",
  },
  {
    value: "03",
    title: "Ngoại lệ cần xử lý",
    description: "Theo dõi số lượng, giá trị và tuổi của giao dịch chênh lệch.",
  },
  {
    value: "04",
    title: "Thời gian chốt ngày",
    description: "Đo chênh lệch kho, giá vốn và thời gian chuẩn bị báo cáo.",
  },
];

function ProductPreview() {
  return (
    <div className="product-preview" aria-label="Giao diện vận hành minh họa">
      <div className="preview-label">
        <span />
        Giao diện minh họa
      </div>

      <div className="preview-toolbar">
        <div className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <p>Trung tâm vận hành · Chi nhánh Q.3</p>
        <span className="online-dot">Trực tuyến</span>
      </div>

      <div className="preview-body">
        <div className="order-panel">
          <div className="bot-card">
            <div className="bot-icon">↗</div>
            <p>
              <strong>Order Bot</strong>
              <span>Telegram · đang hoạt động</span>
            </p>
          </div>

          <div className="chat-time">Hôm nay, 10:24</div>
          <div className="chat-bubble">Tạo đơn bàn A6</div>

          <div className="receipt-card">
            <strong>Đơn #A6-184</strong>
            <p>02 Cà phê sữa đá</p>
            <p>01 Bánh croissant</p>
            <div>
              <span>Tổng cộng</span>
              <b>135.000đ</b>
            </div>
          </div>

          <div className="payment-card">
            <div className="fake-qr" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <p>
              <strong>Quét để thanh toán</strong>
              <span>Nội dung: A6184</span>
            </p>
          </div>

          <div className="matched-card">
            <span>✓</span>
            <p>
              <strong>Đã nhận 135.000đ</strong>
              <small>Đã ghép với đơn #A6-184</small>
            </p>
          </div>
        </div>

        <div className="dashboard-panel">
          <div className="dashboard-heading">
            <p>
              <span>Tổng quan hôm nay</span>
              <strong>Thứ Sáu, 24/07</strong>
            </p>
            <button type="button" aria-label="Mở tùy chọn">
              •••
            </button>
          </div>

          <div className="stat-row">
            <article className="stat-card stat-card--orange">
              <span>Doanh thu</span>
              <strong>18,4tr</strong>
              <small>↗ 12,8%</small>
            </article>
            <article className="stat-card">
              <span>Đơn đã thanh toán</span>
              <strong>142</strong>
              <small>96,6%</small>
            </article>
          </div>

          <article className="chart-card">
            <div className="card-title">
              <p>
                <strong>Doanh thu theo giờ</strong>
                <small>Đơn vị: triệu đồng</small>
              </p>
              <span>Hôm nay</span>
            </div>
            <div className="bar-chart" aria-label="Biểu đồ doanh thu minh họa">
              {[34, 49, 41, 61, 55, 72, 84, 66, 78, 91, 64, 56].map(
                (height, index) => (
                  <i
                    key={`${height}-${index}`}
                    className={index === 8 ? "is-active" : ""}
                    style={{ height: `${height}%` }}
                  />
                ),
              )}
            </div>
            <div className="chart-axis">
              <span>8h</span>
              <span>11h</span>
              <span>14h</span>
              <span>17h</span>
              <span>20h</span>
            </div>
          </article>

          <article className="reconcile-card">
            <div className="card-title">
              <strong>Đối soát giao dịch</strong>
              <span>Xem tất cả</span>
            </div>
            <div className="transaction-row">
              <i className="transaction-icon transaction-icon--success">✓</i>
              <p>
                <strong>#A6-184</strong>
                <small>Đã khớp theo mã đơn · 10:25</small>
              </p>
              <b>+135.000đ</b>
            </div>
            <div className="transaction-row">
              <i className="transaction-icon transaction-icon--pending">!</i>
              <p>
                <strong>Chưa xác định</strong>
                <small>Sai nội dung · cần kiểm tra</small>
              </p>
              <b>+82.000đ</b>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}

export default function SolutionsPage() {
  return (
    <>
      <section className="hero" id="giai-phap">
        <div className="hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">
              <span />
              Lớp vận hành cho quán F&amp;B
            </p>
            <h1>
              Mỗi mô hình một nhịp bán.
              <em>Mọi dữ liệu cùng khớp.</em>
            </h1>
            <p className="hero__lead">
              Kết nối order, bếp, thanh toán, kho và báo cáo trong một dòng vận
              hành. Chủ quán nhìn rõ đơn đang ở đâu, tiền đã về chưa và phần nào
              cần xử lý.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="#doi-tuong">
                Xem giải pháp <span>→</span>
              </a>
              <a className="button button--secondary" href="#van-de">
                Vấn đề được giải quyết
              </a>
            </div>
            <div className="hero__proof">
              <div className="avatar-stack" aria-hidden="true">
                <span>CF</span>
                <span>NH</span>
                <span>TA</span>
              </div>
              <p>
                Thiết kế cho quán cà phê, nhà hàng, take-away và chuỗi nhỏ
                1–10 chi nhánh.
              </p>
            </div>
          </div>

          <ProductPreview />
        </div>

        <div className="flow-strip" aria-label="Dòng vận hành">
          <span>Order đa kênh</span>
          <b>+</b>
          <span>Bếp &amp; trạng thái</span>
          <b>+</b>
          <span>QR &amp; đối soát</span>
          <b>+</b>
          <span>Kho &amp; giá vốn</span>
          <b>+</b>
          <span>Báo cáo lợi nhuận</span>
        </div>
      </section>

      <section className="problem-section section" id="van-de">
        <div className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">
              <span />
              Vấn đề hiện tại
            </p>
            <h2>Quán không thiếu dữ liệu. Quán thiếu một dòng liền mạch.</h2>
          </div>
          <p>
            Một đơn đến từ quầy, website hoặc Telegram. Bếp nhận một trạng thái
            khác, khách gửi ảnh chuyển khoản, tồn kho nằm trong một file riêng.
            Cuối ngày, người chủ phải tự ghép lại những phần không cùng một mã.
          </p>
        </div>

        <div className="problem-flow">
          <article>
            <span>01</span>
            <h3>Đơn nằm ở nhiều nơi</h3>
            <p>Nhân viên chuyển đổi giữa quầy, chat và màn hình bếp.</p>
          </article>
          <i>→</i>
          <article>
            <span>02</span>
            <h3>Tiền thiếu dấu vết</h3>
            <p>Khách gửi ảnh biên lai, nhân viên dò giao dịch bằng tay.</p>
          </article>
          <i>→</i>
          <article>
            <span>03</span>
            <h3>Cuối ngày mới thấy lệch</h3>
            <p>Đơn, tiền, tồn kho và số báo cáo không cùng một nguồn.</p>
          </article>
        </div>

        <blockquote>
          <span>“</span>
          Một mã xuyên suốt giúp từng trạng thái, người chịu trách nhiệm và
          giao dịch đều có thể kiểm tra.
        </blockquote>
      </section>

      <section className="solutions-section section" id="doi-tuong">
        <div className="section-heading">
          <p className="eyebrow">
            <span />
            Giải pháp theo mô hình
          </p>
          <h2>Một hệ vận hành. Vừa đúng nhịp bán của từng quán.</h2>
          <p>
            Không ép mọi mô hình vào một quy trình cứng. Mỗi quán giữ cách phục
            vụ phù hợp, nhưng đơn, món, tiền và số liệu dùng chung một chuẩn.
          </p>
        </div>

        <div className="solution-grid">
          {solutionCards.map((card) => (
            <article className="solution-card" key={card.number}>
              <div className="solution-card__top">
                <span>{card.number}</span>
                <i aria-hidden="true">↗</i>
              </div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <div className="tag-list">
                {card.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pilot-section section" id="pilot">
        <div className="pilot-panel">
          <div className="pilot-copy">
            <p className="eyebrow eyebrow--light">
              <span />
              Điều cần đo trong pilot
            </p>
            <h2>Bắt đầu bằng một ca bán hàng cần được làm cho khớp.</h2>
            <p>
              Không cần thay toàn bộ hệ thống ngay. Chọn một ca gần nhất, truy
              từ đơn đến tiền, kho và báo cáo rồi đo chính xác điểm đang mất
              thời gian.
            </p>
            <a className="button button--primary" href="/solutions#pilot">
              Đăng ký pilot <span>→</span>
            </a>
          </div>

          <div className="metric-grid">
            {pilotMetrics.map((metric) => (
              <article key={metric.value}>
                <span>{metric.value}</span>
                <h3>{metric.title}</h3>
                <p>{metric.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
