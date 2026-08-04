import type { ReactNode } from "react";

import "../styles/tokens.css";
import "../styles/globals.css";
import "../styles/home.css";
import "../styles/pricing.css";

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
