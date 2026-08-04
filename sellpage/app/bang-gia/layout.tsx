import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bảng giá",
  description:
    "Bảng giá các gói vận hành F&B theo lượng giao dịch, với phí thuê bao và phí triển khai rõ ràng.",
  alternates: {
    canonical: "/bang-gia",
  },
};

export default function PricingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
