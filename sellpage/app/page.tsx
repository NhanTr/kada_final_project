"use client";

import { FormEvent, useEffect, useState } from "react";

type DemoView = "telegram" | "payment" | "dashboard";
type FormStatus = "idle" | "sending" | "success" | "error" | "duplicate";

const problems = [
  {
    number: "01",
    title: "Đơn và bếp không cùng trạng thái",
    text: "Đơn đến từ quầy, website hoặc Telegram, còn bếp lại theo dõi ở một nơi khác.",
  },
  {
    number: "02",
    title: "Doanh thu và tiền thực nhận khó khớp",
    text: "Khi giao dịch không đi cùng mã đơn, chủ quán phải dò lại từng khoản lúc chốt ca.",
  },
  {
    number: "03",
    title: "Bán được nhưng chưa rõ phần còn lại",
    text: "Kho, giá vốn và chi phí nằm rời rạc nên doanh thu chưa cho biết quán thực sự còn bao nhiêu.",
  },
];

const workflow = [
  {
    step: "01",
    eyebrow: "Nhận đơn",
    title: "Đưa mọi kênh về cùng một loại đơn",
    text: "Quầy, website và Telegram tạo cùng một mã đơn, ghi chú món và lịch sử xử lý.",
  },
  {
    step: "02",
    eyebrow: "Ra món",
    title: "Bếp nhận đúng món và trạng thái",
    text: "Món, ghi chú và tiến độ chế biến đi cùng đơn để từng bộ phận thấy đúng phần việc.",
  },
  {
    step: "03",
    eyebrow: "Đối soát",
    title: "Đối chiếu tiền về theo mã đơn",
    text: "QR và giao dịch SePay được đối chiếu về đúng đơn; ngoại lệ vào hàng chờ có lý do.",
  },
  {
    step: "04",
    eyebrow: "Nhìn phần còn lại",
    title: "Nối doanh thu với kho và giá vốn",
    text: "Dashboard giúp theo dõi tiền đã thu, giá vốn và lợi nhuận quản trị khi dữ liệu chi phí đầy đủ.",
  },
];

const featureGroups = [
  {
    label: "Order/POS và bếp",
    accent: "blue",
    icon: "N",
    items: [
      "Một mã đơn xuyên suốt mọi kênh bán",
      "Món, ghi chú và trạng thái bếp rõ ràng",
      "Phân quyền tạo, sửa hoặc hủy đơn",
    ],
  },
  {
    label: "Thanh toán và đối soát",
    accent: "green",
    icon: "C",
    items: [
      "QR hoặc mã thanh toán riêng theo đơn",
      "Đối soát giao dịch SePay theo điều kiện khớp",
      "Hàng chờ cho thiếu, thừa tiền hoặc sai nội dung",
    ],
  },
  {
    label: "Kho, giá vốn và báo cáo",
    accent: "amber",
    icon: "K",
    items: [
      "Theo dõi nhập, xuất, hủy và điều chỉnh kho",
      "Doanh thu, tiền đã thu, giá vốn và công nợ",
      "Báo cáo theo ngày, ca, món hoặc chi nhánh",
    ],
  },
];

const businessModels = [
  {
    code: "01",
    title: "Cà phê & trà sữa",
    text: "Giữ topping, ghi chú, trạng thái món và nhiều lượt chuyển khoản nhỏ trong cùng một luồng.",
  },
  {
    code: "02",
    title: "Nhà hàng & quán ăn",
    text: "Theo dõi bàn, khu vực, món làm lại và từng station mà vẫn truy được từ món đến tiền.",
  },
  {
    code: "03",
    title: "Quầy bán mang đi",
    text: "Đưa website, Telegram và quầy về cùng hàng chờ; ngoại lệ không bị ép khớp khi thiếu bằng chứng.",
  },
  {
    code: "04",
    title: "Chuỗi nhỏ 1–10 chi nhánh",
    text: "Giữ quyền riêng theo chi nhánh nhưng dùng chung một chuẩn đơn, tiền, kho và báo cáo.",
  },
];

const faqs = [
  {
    q: "Có cần thay toàn bộ hệ thống ngay không?",
    a: "Không. Pilot bắt đầu từ một ca bán hàng để truy từ đơn đến món, tiền, kho và phần lợi nhuận còn lại, rồi mới xác định phạm vi phù hợp.",
  },
  {
    q: "Giao dịch được đối chiếu với đơn như thế nào?",
    a: "Mỗi đơn có mã thanh toán hoặc QR riêng. Giao dịch chỉ chuyển sang đã thanh toán khi nguồn gửi được xác thực và điều kiện khớp đạt yêu cầu.",
  },
  {
    q: "Nếu giao dịch thiếu, thừa tiền hoặc sai nội dung thì sao?",
    a: "Giao dịch được đưa vào hàng chờ ngoại lệ để người có quyền kiểm tra và xử lý; hệ thống không tự ép khớp khi thiếu bằng chứng.",
  },
  {
    q: "Sản phẩm phù hợp với quy mô nào?",
    a: "Định vị hiện tại dành cho quán F&B từ 1–10 chi nhánh. Phạm vi pilot cụ thể sẽ được xác nhận theo mô hình, kênh bán và lượng đơn của quán.",
  },
  {
    q: "Lợi nhuận trên dashboard được tính như thế nào?",
    a: "Đây là lợi nhuận quản trị tạm tính dựa trên dữ liệu đơn hàng, giá vốn và chi phí đã có. Số liệu chỉ có ý nghĩa khi dữ liệu đầu vào đầy đủ.",
  },
  {
    q: "Ai có thể sửa giá, hoàn tiền hoặc điều chỉnh kho?",
    a: "Các thao tác nhạy cảm được phân quyền theo vai trò và chi nhánh, đồng thời lưu lịch sử để chủ quán kiểm tra khi cần.",
  },
  {
    q: "Cần chuẩn bị dữ liệu gì cho buổi pilot đầu tiên?",
    a: "Quán có thể dùng dữ liệu mẫu hoặc một ca đã ẩn thông tin nhạy cảm. Không cần gửi sao kê hay dữ liệu khách hàng.",
  },
  {
    q: "Chi phí và điều kiện pilot đã được chốt chưa?",
    a: "Chưa. Giá, phí triển khai, thời lượng, điều kiện tham gia và SLA cần được xác nhận trước khi công bố.",
  },
];

function trackEvent(event: string, detail: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const eventPayload = { event, ...detail };
  const trackedWindow = window as Window & {
    dataLayer?: Array<Record<string, string>>;
  };
  trackedWindow.dataLayer = trackedWindow.dataLayer ?? [];
  trackedWindow.dataLayer.push(eventPayload);
  window.dispatchEvent(
    new CustomEvent("fnbflow:conversion", { detail: eventPayload }),
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [demoView, setDemoView] = useState<DemoView>("telegram");
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [formMessage, setFormMessage] = useState("");
  const [ctaSource, setCtaSource] = useState("unknown");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const goToForm = (source: string) => {
    setCtaSource(source);
    setFormStatus("idle");
    setFormMessage("");
    trackEvent("signup_click", { source });
    setMenuOpen(false);
    document.getElementById("dang-ky")?.scrollIntoView({ behavior: "smooth" });
  };

  const switchDemo = (view: DemoView) => {
    setDemoView(view);
    trackEvent("demo_view", { screen: view });
  };

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const payload = {
      fullName: String(data.get("fullName") ?? ""),
      contact: String(data.get("contact") ?? ""),
      businessName: String(data.get("businessName") ?? ""),
      businessModel: String(data.get("businessModel") ?? ""),
      branchCount: Number(data.get("branchCount") ?? 1),
      dailyOrders: String(data.get("dailyOrders") ?? ""),
      telegramUsername: String(data.get("telegramUsername") ?? ""),
      consent: data.get("consent") === "on",
      source: ctaSource,
    };

    setFormStatus("sending");
    setFormMessage("");

    try {
      const response = await fetch("/api/early-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.status === 409) {
        setFormStatus("duplicate");
        setFormMessage(
          "Thông tin liên hệ này đã được đăng ký. Chúng tôi sẽ liên hệ theo lượt đăng ký trước đó.",
        );
        trackEvent("signup_duplicate", { source: ctaSource });
        return;
      }

      if (!response.ok) {
        throw new Error("Không thể gửi đăng ký");
      }

      setFormStatus("success");
      trackEvent("signup_complete", { source: ctaSource });
      form.reset();
      window.location.assign("/cam-on");
    } catch {
      setFormStatus("error");
      setFormMessage(
        "Có lỗi khi gửi đăng ký. Vui lòng kiểm tra kết nối và thử lại.",
      );
      trackEvent("signup_error", { source: ctaSource });
    }
  };

  return (
    <main>
      <header className="site-header">
        <div className="container nav-shell">
          <a className="brand" href="#trang-chu" aria-label="[Tên dự án] - về đầu trang">
            <img
              className="brand-logo"
              src="/logo.png"
              alt=""
              aria-hidden="true"
            />
            <span>[Tên dự án]</span>
            <span className="brand-status">Đăng ký pilot</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">Mở menu</span>
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>

          <nav
            id="main-navigation"
            className={`main-nav ${menuOpen ? "is-open" : ""}`}
            aria-label="Điều hướng chính"
          >
            <a href="#cach-hoat-dong" onClick={() => setMenuOpen(false)}>
              Cách hoạt động
            </a>
            <a href="#tinh-nang" onClick={() => setMenuOpen(false)}>
              Tính năng
            </a>
            <a href="#doi-tuong-su-dung" onClick={() => setMenuOpen(false)}>
              Đối tượng sử dụng
            </a>
            <a href="/bang-gia" onClick={() => setMenuOpen(false)}>
              Bảng giá
            </a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>
              Câu hỏi thường gặp
            </a>
          </nav>

          <button
            className="button button-primary nav-cta"
            type="button"
            onClick={() => goToForm("header_nav")}
          >
            Đăng ký pilot
          </button>
        </div>
      </header>

      <section className="hero" id="trang-chu">
        <div className="hero-glow hero-glow-blue" aria-hidden="true" />
        <div className="hero-glow hero-glow-green" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="live-dot" aria-hidden="true" />
              Lớp vận hành cho quán F&amp;B 1–10 chi nhánh
            </div>
            <h1>
              Khớp đơn. Rõ tiền.
              <br />
              <span>Thấy lãi.</span>
            </h1>
            <p className="hero-description">
              Kết nối đơn hàng, bếp, thanh toán, đối soát, kho và giá vốn để
              chủ quán nhìn rõ doanh thu, dòng tiền và phần lợi nhuận còn lại.
            </p>
            <div className="hero-actions">
              <button
                className="button button-primary button-large"
                type="button"
                onClick={() => goToForm("hero_primary")}
              >
                Đăng ký pilot
                <span aria-hidden="true">→</span>
              </button>
              <a
                className="button button-secondary button-large"
                href="#cach-hoat-dong"
                onClick={() => trackEvent("view_workflow", { source: "hero" })}
              >
                Xem cách hoạt động
              </a>
            </div>
            <div className="hero-proof">
              <div className="proof-avatars" aria-hidden="true">
                <span>CF</span>
                <span>QA</span>
                <span>TS</span>
              </div>
              <p>
                Bắt đầu bằng một ca bán hàng cần được làm cho khớp.
              </p>
            </div>
          </div>

          <div className="product-stage" aria-label="Giao diện sản phẩm minh họa">
            <div className="product-label">
              <span className="status-pulse" aria-hidden="true" />
              Giao diện minh họa
            </div>
            <div className="product-window">
              <div className="window-bar">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="window-title">Trung tâm vận hành · Chi nhánh Q.3</div>
                <div className="window-live">
                  <span aria-hidden="true" />
                  Trực tuyến
                </div>
              </div>

              <div className="product-content">
                <div className="telegram-panel">
                  <div className="panel-head">
                    <span className="telegram-logo" aria-hidden="true">
                      ↗
                    </span>
                    <div>
                      <strong>Order Bot</strong>
                      <small>Telegram · đang hoạt động</small>
                    </div>
                  </div>
                  <div className="chat-date">Hôm nay, 10:24</div>
                  <div className="chat-bubble chat-user">
                    <span>Tạo đơn bàn A6</span>
                    <small>10:24 ✓✓</small>
                  </div>
                  <div className="chat-bubble chat-bot">
                    <strong>Đơn #A6-184</strong>
                    <span>02 Cà phê sữa đá</span>
                    <span>01 Bánh croissant</span>
                    <i />
                    <div className="chat-total">
                      <span>Tổng cộng</span>
                      <b>135.000đ</b>
                    </div>
                  </div>
                  <div className="qr-card">
                    <div className="qr-code" aria-label="Mã QR minh họa" />
                    <div>
                      <strong>Quét để thanh toán</strong>
                      <span>Nội dung: A6184</span>
                    </div>
                  </div>
                  <div className="payment-confirm">
                    <span className="check-mark" aria-hidden="true">
                      ✓
                    </span>
                    <div>
                      <strong>Đã nhận 135.000đ</strong>
                      <small>Đã ghép về đơn #A6-184</small>
                    </div>
                  </div>
                </div>

                <div className="dashboard-panel">
                  <div className="dashboard-head">
                    <div>
                      <small>Tổng quan hôm nay</small>
                      <strong>Thứ Sáu, 24/07</strong>
                    </div>
                    <button type="button" aria-label="Tùy chọn dashboard">
                      •••
                    </button>
                  </div>
                  <div className="metric-grid">
                    <div className="metric metric-primary">
                      <span>Tiền đã thu</span>
                      <strong>18,4tr</strong>
                      <small>↗ 12,8%</small>
                    </div>
                    <div className="metric">
                      <span>Đơn đã khớp</span>
                      <strong>142</strong>
                      <small className="metric-good">96,6%</small>
                    </div>
                  </div>
                  <div className="chart-card">
                    <div className="chart-title">
                      <div>
                        <strong>Lợi nhuận quản trị tạm tính</strong>
                        <small>Khi dữ liệu chi phí đầy đủ</small>
                      </div>
                      <span>Hôm nay</span>
                    </div>
                    <div className="bar-chart" aria-label="Biểu đồ doanh thu minh họa">
                      {[42, 55, 47, 72, 64, 82, 93, 76, 88, 98, 74, 66].map(
                        (height, index) => (
                          <span
                            key={index}
                            className={index === 8 ? "active" : ""}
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
                  </div>
                  <div className="reconcile-card">
                    <div className="reconcile-head">
                      <strong>Đối soát giao dịch</strong>
                      <a href="#an-toan-minh-bach">Xem tất cả</a>
                    </div>
                    <div className="transaction">
                      <span className="transaction-icon success" aria-hidden="true">
                        ✓
                      </span>
                      <div>
                        <strong>#A6-184</strong>
                        <small>Đã khớp theo mã đơn · 10:25</small>
                      </div>
                      <b>+135.000đ</b>
                    </div>
                    <div className="transaction">
                      <span className="transaction-icon warning" aria-hidden="true">
                        !
                      </span>
                      <div>
                        <strong>Chưa xác định</strong>
                        <small>Sai nội dung · cần kiểm tra</small>
                      </div>
                      <b>+82.000đ</b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container integration-strip" aria-label="Một quy trình thống nhất">
          <span>Order/POS &amp; bếp</span>
          <i aria-hidden="true">+</i>
          <span>Thanh toán SePay</span>
          <i aria-hidden="true">+</i>
          <span>Kho &amp; giá vốn</span>
          <i aria-hidden="true">+</i>
          <span>Báo cáo lợi nhuận</span>
        </div>
      </section>

      <section className="section problems-section" id="van-de" aria-labelledby="problems-title">
        <div className="container">
          <div className="section-heading center">
            <span className="section-kicker">Vấn đề quen thuộc</span>
            <h2 id="problems-title">Quán không thiếu dữ liệu. Quán thiếu một dòng dữ liệu liền mạch.</h2>
            <p>
              Khi đơn, món, tiền và kho không cùng một mã, chủ quán phải dùng
              trí nhớ để nối lại các khoảng trống cuối ngày.
            </p>
          </div>
          <div className="problem-grid">
            {problems.map((problem) => (
              <article className="problem-card" key={problem.number}>
                <span className="problem-number">{problem.number}</span>
                <div className="problem-icon" aria-hidden="true">
                  {problem.number === "01"
                    ? "↔"
                    : problem.number === "02"
                      ? "⌛"
                      : "≠"}
                </div>
                <h3>{problem.title}</h3>
                <p>{problem.text}</p>
              </article>
            ))}
          </div>
          <div className="unified-callout">
            <span aria-hidden="true">✓</span>
            <p>
              <strong>Một mã. Một luồng. Một sự thật có thể kiểm tra.</strong>{" "}
              Một đơn chỉ xong khi tiền, món và số liệu cùng khớp.
            </p>
          </div>
        </div>
      </section>

      <section className="section workflow-section" id="cach-hoat-dong" aria-labelledby="how-title">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <span className="section-kicker">Cách hoạt động</span>
              <h2 id="how-title">Từ một đơn hàng đến phần thực sự còn lại.</h2>
            </div>
            <p>
              Mỗi bước có trạng thái, người chịu trách nhiệm và dấu vết để chủ
              quán biết việc gì đã xong, việc gì đang chờ.
            </p>
          </div>
          <div className="workflow-grid">
            {workflow.map((item, index) => (
              <article className="workflow-card" key={item.step}>
                <div className="step-top">
                  <span>{item.step}</span>
                  {index < workflow.length - 1 && <i aria-hidden="true">→</i>}
                </div>
                <small>{item.eyebrow}</small>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <div className="exception-note">
            <span className="transaction-icon warning" aria-hidden="true">
              !
            </span>
            <div>
              <strong>Ngoại lệ vẫn nằm trong tầm kiểm soát</strong>
              <p>
                Giao dịch sai nội dung, thiếu tiền hoặc thừa tiền vào hàng chờ
                có lý do để người có quyền kiểm tra, không bị ép khớp.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section features-section" id="tinh-nang" aria-labelledby="features-title">
        <div className="container">
          <div className="section-heading center">
            <span className="section-kicker">Tính năng chính</span>
            <h2 id="features-title">Đơn, món và tiền cùng khớp.</h2>
            <p>
              Mã đơn xuyên suốt nối vận hành tại quán với dòng tiền, kho và
              báo cáo quản trị.
            </p>
          </div>
          <div className="feature-grid">
            {featureGroups.map((group) => (
              <article className={`feature-card ${group.accent}`} key={group.label}>
                <div className="feature-icon" aria-hidden="true">
                  {group.icon}
                </div>
                <h3>{group.label}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>
                      <span aria-hidden="true">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mid-cta">
            <div>
              <span>Bắt đầu bằng một ca bán hàng</span>
              <h3>Cùng truy từ đơn đến tiền, kho và lợi nhuận.</h3>
            </div>
            <button
              type="button"
              className="button button-primary"
              onClick={() => goToForm("features_midpage")}
            >
              Đăng ký pilot
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>

      <section className="section models-section" id="doi-tuong-su-dung" aria-labelledby="models-title">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <span className="section-kicker">Phù hợp nhiều mô hình F&amp;B</span>
              <h2 id="models-title">Cùng một chuẩn khớp, theo từng mô hình quán.</h2>
            </div>
            <p>
              Mỗi mô hình có điểm nghẽn riêng, nhưng đều cần truy được từ món
              đến đơn, tiền và phần còn lại.
            </p>
          </div>
          <div className="model-grid">
            {businessModels.map((model) => (
              <article className="model-card" key={model.code}>
                <span>{model.code}</span>
                <h3>{model.title}</h3>
                <p>{model.text}</p>
                <button
                  type="button"
                  onClick={() =>
                    goToForm(
                      [
                        "solution_card_cafe",
                        "solution_card_restaurant",
                        "solution_card_takeaway",
                        "solution_card_chain",
                      ][Number(model.code) - 1],
                    )
                  }
                >
                  Đăng ký pilot <i aria-hidden="true">→</i>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section demo-section" id="demo" aria-labelledby="demo-title">
        <div className="container demo-grid">
          <div className="demo-copy">
            <span className="section-kicker light">Quy trình dự kiến</span>
            <h2 id="demo-title">Theo dõi một đơn, từ món đến phần tiền đã khớp.</h2>
            <p>
              Storyboard sử dụng dữ liệu giả để mô phỏng trải nghiệm sản phẩm
              đang được phát triển.
            </p>
            <div className="demo-tabs" role="tablist" aria-label="Chọn màn hình demo">
              {(
                [
                  ["telegram", "01", "Telegram"],
                  ["payment", "02", "Xác nhận thanh toán"],
                  ["dashboard", "03", "Dashboard"],
                ] as const
              ).map(([view, number, label]) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={demoView === view}
                  className={demoView === view ? "active" : ""}
                  key={view}
                  onClick={() => switchDemo(view)}
                >
                  <span>{number}</span>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="demo-screen" role="tabpanel" aria-live="polite">
            <div className="demo-window-bar">
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span>Giao diện minh họa · Dữ liệu giả</span>
            </div>
            {demoView === "telegram" && (
              <div className="demo-scene telegram-scene">
                <div className="demo-phone">
                  <div className="phone-top">
                    <span aria-hidden="true">‹</span>
                    <b>Order Bot</b>
                    <small>online</small>
                  </div>
                  <div className="mini-message user">Thêm 2 cà phê sữa, bàn A6</div>
                  <div className="mini-message bot">
                    <b>Đã tạo đơn #A6-184</b>
                    <span>2 × Cà phê sữa đá</span>
                    <strong>90.000đ</strong>
                  </div>
                  <button type="button">Tạo QR thanh toán</button>
                </div>
                <div className="scene-caption">
                  <span>01</span>
                  <div>
                    <strong>Một mã đơn xuyên suốt</strong>
                    <p>Đơn từ Telegram đi cùng món, ghi chú và trạng thái cần xử lý.</p>
                  </div>
                </div>
              </div>
            )}
            {demoView === "payment" && (
              <div className="demo-scene payment-scene">
                <div className="large-qr">
                  <div className="qr-code" aria-label="Mã QR minh họa" />
                  <span>Đơn #A6-184 · 135.000đ</span>
                </div>
                <div className="match-animation">
                  <div className="match-node">
                    <small>Giao dịch đến</small>
                    <strong>+135.000đ</strong>
                    <span>Nội dung A6184</span>
                  </div>
                  <div className="match-line" aria-hidden="true">
                    <i>✓</i>
                  </div>
                  <div className="match-node success-node">
                    <small>Đơn hàng</small>
                    <strong>#A6-184</strong>
                    <span>Đã thanh toán</span>
                  </div>
                </div>
              </div>
            )}
            {demoView === "dashboard" && (
              <div className="demo-scene dashboard-scene">
                <div className="dash-summary">
                  <div>
                    <span>Doanh thu hôm nay</span>
                    <strong>18.420.000đ</strong>
                    <small>↗ 12,8% so với hôm qua</small>
                  </div>
                  <div>
                    <span>Cần kiểm tra</span>
                    <strong>03</strong>
                    <small>2 sai nội dung · 1 thừa tiền</small>
                  </div>
                </div>
                <div className="dash-table">
                  <div className="table-row table-head">
                    <span>Mã đơn</span>
                    <span>Thời gian</span>
                    <span>Giá trị</span>
                    <span>Trạng thái</span>
                  </div>
                  {[
                    ["#A6-184", "10:25", "135.000đ", "Đã khớp"],
                    ["#B2-091", "10:18", "82.000đ", "Cần kiểm tra"],
                    ["#T1-322", "10:12", "240.000đ", "Đã khớp"],
                  ].map((row, index) => (
                    <div className="table-row" key={row[0]}>
                      {row.map((cell, cellIndex) => (
                        <span
                          key={cell}
                          className={
                            cellIndex === 3
                              ? index === 1
                                ? "status-warning"
                                : "status-success"
                              : ""
                          }
                        >
                          {cell}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section safety-section" id="an-toan-minh-bach" aria-labelledby="safety-title">
        <div className="container safety-grid">
          <div className="safety-copy">
            <span className="section-kicker">Dữ liệu có dấu vết</span>
            <h2 id="safety-title">Mỗi chênh lệch cần có nơi để kiểm tra.</h2>
            <p>
              Số liệu chỉ đáng tin khi truy được về đúng đơn, đúng giao dịch và
              đúng người đã thao tác.
            </p>
            <div className="safety-disclaimer">
              <span aria-hidden="true">i</span>
              <p>
                Lợi nhuận trên dashboard là số liệu quản trị tạm tính và phụ
                thuộc vào độ đầy đủ của giá vốn cùng dữ liệu chi phí.
              </p>
            </div>
          </div>
          <div className="safety-list">
            {[
              [
                "Phân quyền theo vai trò",
                "Hủy món, sửa giá, hoàn tiền và điều chỉnh kho chỉ dành cho người có quyền.",
              ],
              [
                "Ba trạng thái rõ ràng",
                "Đã khớp, đang chờ và ngoại lệ luôn có nhãn đi cùng, không chỉ dựa vào màu.",
              ],
              [
                "Lịch sử thao tác",
                "Các thay đổi nhạy cảm có nguồn, người thao tác và lý do để kiểm tra lại.",
              ],
            ].map(([title, text], index) => (
              <article key={title}>
                <span aria-hidden="true">{index === 0 ? "⌁" : index === 1 ? "◇" : "≡"}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section registration-section"
        id="dang-ky"
        aria-labelledby="signup-title"
      >
        <div className="container registration-grid">
          <div className="registration-copy">
            <span className="section-kicker">Đăng ký pilot</span>
            <h2 id="signup-title">Hãy bắt đầu bằng một ca bán hàng cần được làm cho khớp.</h2>
            <p>
              Cho chúng tôi biết mô hình quán, số chi nhánh và số đơn trung
              bình mỗi ngày để xác định khâu cần kiểm tra trước.
            </p>
            <div className="registration-points">
              <div>
                <span aria-hidden="true">01</span>
                <p>Đăng ký chỉ thể hiện mong muốn trao đổi, chưa tạo cam kết tham gia.</p>
              </div>
              <div>
                <span aria-hidden="true">02</span>
                <p>Có thể dùng dữ liệu mẫu hoặc một ca đã ẩn thông tin nhạy cảm.</p>
              </div>
              <div>
                <span aria-hidden="true">03</span>
                <p>Không cần gửi sao kê hay dữ liệu khách hàng.</p>
              </div>
            </div>
          </div>

          <div className="registration-form-card">
            <div className="form-card-heading">
              <span>Thông tin quán</span>
              <strong>Nguồn đăng ký: {ctaSource.replaceAll("_", " ")}</strong>
            </div>
            <form className="signup-form" onSubmit={submitForm}>
              <div className="form-grid">
                <label>
                  <span>Họ tên *</span>
                  <input name="fullName" type="text" autoComplete="name" required />
                </label>
                <label>
                  <span>Số điện thoại hoặc email *</span>
                  <input
                    name="contact"
                    type="text"
                    autoComplete="email"
                    required
                    pattern="(^[^@\s]+@[^@\s]+\.[^@\s]+$)|(^[+0-9][0-9\s.-]{7,17}$)"
                    title="Nhập email hợp lệ hoặc số điện thoại từ 8 đến 18 chữ số"
                  />
                </label>
                <label>
                  <span>Tên quán / thương hiệu *</span>
                  <input name="businessName" type="text" required />
                </label>
                <label>
                  <span>Mô hình kinh doanh *</span>
                  <select name="businessModel" required defaultValue="">
                    <option value="" disabled>
                      Chọn mô hình
                    </option>
                    <option>Quán cà phê / trà sữa</option>
                    <option>Nhà hàng / quán ăn</option>
                    <option>Quầy bán mang đi</option>
                    <option>Chuỗi nhiều chi nhánh</option>
                    <option>Khác</option>
                  </select>
                </label>
                <label>
                  <span>Số chi nhánh *</span>
                  <input
                    name="branchCount"
                    type="number"
                    min="1"
                    max="999"
                    defaultValue="1"
                    required
                  />
                </label>
                <label>
                  <span>Số đơn trung bình mỗi ngày *</span>
                  <select name="dailyOrders" required defaultValue="">
                    <option value="" disabled>
                      Chọn số lượng
                    </option>
                    <option value="under-50">Dưới 50 đơn</option>
                    <option value="50-100">50–100 đơn</option>
                    <option value="101-300">101–300 đơn</option>
                    <option value="over-300">Trên 300 đơn</option>
                  </select>
                </label>
                <label className="full-width">
                  <span>Telegram username (không bắt buộc)</span>
                  <input
                    name="telegramUsername"
                    type="text"
                    placeholder="@username"
                    pattern="^@?[A-Za-z0-9_]{5,32}$"
                    title="Username gồm 5–32 ký tự chữ, số hoặc dấu gạch dưới"
                  />
                </label>
              </div>
              <label className="consent">
                <input name="consent" type="checkbox" required />
                <span>
                  Tôi đồng ý để dự án liên hệ về chương trình thử nghiệm và xử
                  lý thông tin theo{" "}
                  <a href="/chinh-sach-bao-mat">chính sách bảo mật</a>.
                </span>
              </label>

              {(formStatus === "error" || formStatus === "duplicate") && (
                <div
                  className={`form-message ${formStatus}`}
                  role={formStatus === "error" ? "alert" : "status"}
                >
                  <span aria-hidden="true">{formStatus === "error" ? "!" : "i"}</span>
                  {formMessage}
                </div>
              )}

              <button
                className="button button-primary button-submit"
                type="submit"
                disabled={formStatus === "sending" || formStatus === "success"}
              >
                {formStatus === "sending" || formStatus === "success" ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    {formStatus === "success"
                      ? "Đang chuyển trang..."
                      : "Đang gửi đăng ký..."}
                  </>
                ) : (
                  <>
                    Gửi đăng ký
                    <span aria-hidden="true">→</span>
                  </>
                )}
              </button>
              <small className="form-note">
                Bằng việc gửi đăng ký, bạn xác nhận đã đọc điều khoản và hiểu
                  rằng chính sách và điều kiện pilot sẽ được xác nhận trước khi
                  triển khai.
              </small>
            </form>
          </div>
        </div>
      </section>

      <section className="section faq-section" id="faq" aria-labelledby="faq-title">
        <div className="container faq-grid">
          <div className="faq-intro">
            <span className="section-kicker">Câu hỏi thường gặp</span>
            <h2 id="faq-title">Bạn đang cân nhắc điều gì?</h2>
            <p>
              Những phần chưa được xác nhận sẽ được nói rõ trước khi quán tham
              gia pilot.
            </p>
            <button
              type="button"
              className="text-link"
              onClick={() => goToForm("faq_direct")}
            >
              Tôi muốn trao đổi trực tiếp <span aria-hidden="true">→</span>
            </button>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                onToggle={(event) => {
                  if (event.currentTarget.open) {
                    trackEvent("faq_open", { question: faq.q });
                  }
                }}
              >
                <summary>
                  {faq.q}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta" id="cta-cuoi">
        <div className="container final-cta-inner">
          <div>
            <span>Đăng ký pilot · Chưa tạo cam kết tham gia</span>
            <h2>Mang theo một ca bán hàng cần được làm cho khớp.</h2>
            <p>
              Cùng truy từ đơn đến món, tiền, kho và lợi nhuận để thấy chỗ nào
              trong vận hành đang lệch.
            </p>
          </div>
          <button
            type="button"
            className="button button-light button-large"
            onClick={() => goToForm("final_cta")}
          >
            Đăng ký pilot
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <a className="brand" href="#trang-chu">
              <span className="brand-mark" aria-hidden="true">
                F
              </span>
              <span>[Tên dự án]</span>
            </a>
            <p>
              Khớp đơn. Rõ tiền. Thấy lãi. Lớp vận hành giúp quán F&amp;B nối
              đơn hàng, bếp, thanh toán, kho và giá vốn trong cùng một luồng.
            </p>
          </div>
          <div className="footer-links">
            <div>
              <strong>Sản phẩm</strong>
              <a href="#cach-hoat-dong">Cách hoạt động</a>
              <a href="#tinh-nang">Tính năng</a>
              <a href="#doi-tuong-su-dung">Đối tượng sử dụng</a>
              <a href="/bang-gia">Bảng giá</a>
            </div>
            <div>
              <strong>Thông tin</strong>
              <a href="#an-toan-minh-bach">An toàn &amp; minh bạch</a>
              <a href="#faq">Câu hỏi thường gặp</a>
              <button type="button" onClick={() => goToForm("footer_contact")}>
                Liên hệ
              </button>
            </div>
            <div>
              <strong>Liên hệ</strong>
              <a href="mailto:hello@ten-du-an.vn">hello@ten-du-an.vn</a>
              <a href="https://t.me/ten_du_an">Telegram @ten_du_an</a>
            </div>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 [Tên dự án]. Mọi thứ phải khớp.</span>
          <div>
            <a href="/chinh-sach-bao-mat">Chính sách bảo mật</a>
            <a href="/dieu-khoan-su-dung">Điều khoản sử dụng</a>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className="mobile-sticky-cta"
        onClick={() => goToForm("mobile_sticky")}
      >
        Đăng ký pilot <span aria-hidden="true">→</span>
      </button>
    </main>
  );
}
