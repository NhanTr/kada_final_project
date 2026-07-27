import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const baseUrl = new URL(`${protocol}://${host}`);
  const socialImage = new URL("/og.png", baseUrl).toString();

  return {
    metadataBase: baseUrl,
    title: {
      default: "Lớp vận hành F&B: khớp đơn, rõ tiền, thấy lãi",
      template: "%s | [Tên dự án]",
    },
    description:
      "Kết nối đơn hàng, bếp, thanh toán, đối soát, kho và giá vốn để chủ quán F&B nhìn rõ doanh thu, dòng tiền và lợi nhuận.",
    keywords: [
      "phần mềm vận hành F&B",
      "quản lý đơn hàng quán ăn",
      "đối soát SePay",
      "quản lý kho và giá vốn",
      "báo cáo lợi nhuận F&B",
    ],
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: "Khớp đơn. Rõ tiền. Thấy lãi.",
      description:
        "Một dòng vận hành nối đơn, món, tiền, kho và phần lợi nhuận còn lại.",
      type: "website",
      locale: "vi_VN",
      url: baseUrl,
      images: [
        {
          url: socialImage,
          width: 1730,
          height: 909,
          alt: "Khớp đơn. Rõ tiền. Thấy lãi. Lớp vận hành cho quán F&B.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Khớp đơn. Rõ tiền. Thấy lãi.",
      description:
        "Kết nối đơn hàng, bếp, thanh toán, kho và giá vốn trong cùng một luồng.",
      images: [socialImage],
    },
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
