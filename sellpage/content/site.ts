export const siteContent = {
  brand: {
    name: "AIPay",
    logoSrc: "/logo.svg",
    status: {
      home: "Giao diện minh họa",
      pricing: "Bảng giá rõ ràng",
    },
    homeLabel: "AIPay - về trang chủ",
  },
  navigation: [
    { href: "/#cach-hoat-dong", label: "Cách hoạt động" },
    { href: "/#tinh-nang", label: "Tính năng" },
    { href: "/bang-gia", label: "Bảng giá" },
    { href: "/#dang-ky", label: "Đăng ký pilot" },
  ],
  primaryAction: {
    href: "/#dang-ky",
    label: "Đăng ký pilot",
  },
  footer: {
    copyright: "© 2026 AIPay. Khớp đơn. Rõ tiền. Thấy lãi.",
    links: [
      { href: "/chinh-sach-bao-mat", label: "Chính sách bảo mật" },
      { href: "/dieu-khoan-su-dung", label: "Điều khoản sử dụng" },
    ],
  },
} as const;
