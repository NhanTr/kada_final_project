import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../brand/tokens.css";
import { SiteHeader } from "../components/site-header";

export const metadata: Metadata = {
  title: "[TÊN SẢN PHẨM] | Lớp vận hành cho quán F&B",
  description: "Đơn, tiền, kho và lợi nhuận trong cùng một dòng vận hành.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="vi">
      <body>
        <div className="site-shell">
          <SiteHeader />
          <main className="page">{children}</main>
        </div>
      </body>
    </html>
  );
}
