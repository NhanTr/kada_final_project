import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bảng giá",
  description:
    "Phạm vi dự kiến của các gói vận hành F&B và những đầu vào cần có để mô phỏng ROI.",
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
