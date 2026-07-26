import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Giải pháp vận hành F&B | [TÊN SẢN PHẨM]",
  description:
    "Kết nối order, bếp, thanh toán, kho và báo cáo để quán F&B vận hành trên một dòng dữ liệu có thể kiểm tra.",
};

const navItems = [
  { href: "/solutions#van-de", label: "Vấn đề" },
  { href: "/solutions#giai-phap", label: "Giải pháp" },
  { href: "/solutions#doi-tuong", label: "Đối tượng sử dụng" },
  { href: "/solutions#pilot", label: "Chỉ số pilot" },
];

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="vi">
      <body>
        <div className="site-shell">
          <header className="site-header">
            <div className="site-header__inner">
              <Link className="brand" href="/solutions" aria-label="Trang giải pháp">
                <span className="brand__mark" aria-hidden="true">
                  <i />
                  <b />
                </span>
                <span className="brand__name">[TÊN SẢN PHẨM]</span>
                <span className="brand__badge">Sắp ra mắt</span>
              </Link>

              <nav className="site-nav" aria-label="Điều hướng chính">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href}>
                    {item.label}
                  </Link>
                ))}
              </nav>

              <Link className="button button--header" href="/solutions#pilot">
                Đăng ký pilot
              </Link>
            </div>
          </header>

          <main>{children}</main>

          <footer className="site-footer">
            <div className="site-footer__inner">
              <p>
                <strong>[TÊN SẢN PHẨM]</strong>
                <span>Khớp đơn. Rõ tiền. Thấy lãi.</span>
              </p>
              <p>Giải pháp vận hành cho quán F&amp;B từ 1–10 chi nhánh.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
