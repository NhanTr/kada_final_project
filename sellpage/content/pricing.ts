export type PricingPlan = {
  name: string;
  monthlyPrice: string;
  implementationFee: string;
  limit: string;
  description: string;
  features: readonly string[];
  badge?: string;
  featured?: boolean;
};

export const pricingContent = {
  hero: {
    kicker: "Bảng giá",
    title: "Chọn gói phù hợp",
    highlightedTitle: "với quy mô quán.",
    description:
      "Mỗi gói có mức phí thuê bao, phí triển khai và giới hạn giao dịch được công bố rõ ràng để quán dễ cân nhắc.",
  },
  plans: [
    {
      name: "Standard",
      monthlyPrice: "299.000đ",
      implementationFee: "499.000đ",
      limit: "Tối đa 100 giao dịch/tháng",
      description: "Cho quán bắt đầu số hóa vận hành.",
      features: [
        "Order/POS và bếp/KDS",
        "QR thanh toán và đối soát SePay",
        "Chốt ca, doanh thu và tiền đã thu",
        "Phân quyền cơ bản",
      ],
    },
    {
      name: "Pro",
      monthlyPrice: "499.000đ",
      implementationFee: "499.000đ",
      limit: "101–1.000 giao dịch/tháng",
      description: "Cho quán bán đa kênh và cần nhìn tiếp đến phần còn lại.",
      badge: "Bán đa kênh",
      featured: true,
      features: [
        "Mọi phần của Standard",
        "Website order và Telegram Order",
        "Kho, giá vốn và công nợ cơ bản",
        "Lợi nhuận quản trị tạm tính khi dữ liệu đầy đủ",
      ],
    },
    {
      name: "Pro Max",
      monthlyPrice: "999.000đ",
      implementationFee: "599.000đ",
      limit: "1.001–1.000.000 giao dịch/tháng",
      description: "Cho chuỗi nhỏ hoặc mô hình có lượng giao dịch lớn.",
      features: [
        "Mọi phần của Pro",
        "Dashboard chuỗi",
        "Audit log, phê duyệt và hạn mức",
        "Chốt ngày và cảnh báo theo chi nhánh",
      ],
    },
  ] satisfies readonly PricingPlan[],
  note: "Phí thuê bao tính theo tháng. Phí triển khai chỉ thu một lần.",
  finalAction: {
    kicker: "Bắt đầu bằng một ca bán hàng",
    title: "Chọn gói theo lượng giao dịch.",
    description:
      "Chia sẻ quy mô và khâu đang mất thời gian nhất để cùng xác định phạm vi triển khai phù hợp.",
  },
} as const;
