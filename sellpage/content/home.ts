export const homeContent = {
  hero: {
    kicker: "Lớp vận hành cho quán F&B",
    title: "Biết quán lời bao nhiêu,",
    highlightedTitle: "trước khi ngày bán hàng kết thúc.",
    description:
      "AIPay là lớp vận hành cho quán F&B. Hệ thống nối order, bếp, thanh toán, kho, giá vốn và báo cáo để chủ quán nhìn thấy doanh thu, dòng tiền và lợi nhuận trong cùng một luồng.",
    promise: "Một đơn chỉ xong khi tiền, món và số liệu cùng khớp.",
  },
  problem: {
    kicker: "Vấn đề hiện tại",
    title: "Quán không thiếu dữ liệu. Quán thiếu một dòng dữ liệu liền mạch.",
    paragraphs: [
      "Một đơn đến từ quầy, website hoặc Telegram. Bếp nhận một trạng thái khác. Khách gửi ảnh chuyển khoản. Tồn kho nằm trong một file riêng. Cuối ngày, người chủ phải ghép lại những phần không cùng một mã.",
      "Khi mỗi bước có trạng thái, người chịu trách nhiệm và dấu vết, chủ quán không còn phải dùng trí nhớ để nối các khoảng trống.",
    ],
  },
  workflow: {
    kicker: "Cách hoạt động",
    title: "Một mã. Một luồng. Một sự thật có thể kiểm tra.",
    steps: [
      "Khách đặt món tại quầy, bàn, website hoặc Telegram.",
      "Đơn nhận mã riêng, đi cùng ghi chú món và trạng thái bếp.",
      "QR và giao dịch được đối chiếu về đúng đơn; ngoại lệ vào hàng chờ có lý do.",
      "Kho, giá vốn và báo cáo quản trị cập nhật theo dòng vận hành.",
    ],
  },
  features: {
    kicker: "Tính năng",
    title: "Từ lúc nhận đơn đến khi nhìn thấy phần còn lại.",
    pricingAction: {
      href: "/bang-gia",
      label: "Xem bảng giá",
      description: "Chọn gói theo lượng giao dịch và phạm vi vận hành của quán.",
    },
    items: [
      {
        title: "Order/POS và bếp trong một dòng vận hành",
        description:
          "Mỗi kênh bán tạo cùng một loại đơn, cùng mã đơn và cùng lịch sử. Nhân viên có thể tạo, sửa hoặc hủy đơn theo quyền; bếp nhìn đúng món, ghi chú và trạng thái cần xử lý.",
      },
      {
        title: "Telegram Order",
        description:
          "Khách có thể xem menu, tạo giỏ hàng và theo dõi đơn trong Telegram. Nhân viên nhận thông báo nhanh, nhưng trạng thái chuẩn vẫn nằm trong hệ thống lõi thay vì bị mắc kẹt trong lịch sử chat.",
      },
      {
        title: "Thanh toán và đối soát SePay",
        description:
          "Mỗi đơn có mã thanh toán hoặc QR riêng. Giao dịch chỉ chuyển sang đã thanh toán khi nguồn gửi được xác thực và điều kiện khớp đạt yêu cầu. Thiếu tiền, thừa tiền hoặc sai nội dung được đưa vào hàng chờ để người có quyền xử lý.",
      },
      {
        title: "Kho và giá vốn",
        description:
          "Món bán ra đi cùng định lượng nguyên liệu, tồn kho và giá vốn theo công thức. Nhập, xuất, hủy, kiểm kho và điều chỉnh cần có nguồn, người thao tác và lý do.",
      },
      {
        title: "Báo cáo tài chính quản trị",
        description:
          "Dashboard tách doanh thu, tiền đã thu, công nợ, dòng tiền, giá vốn và lợi nhuận. Số liệu có thể xem theo ngày, ca, món, nhân viên, kênh hoặc chi nhánh.",
      },
      {
        title: "Phân quyền và audit log",
        description:
          "Hủy món, sửa giá, hoàn tiền, đối soát tay và điều chỉnh kho là các hành động nhạy cảm. Phân quyền theo vai trò và chi nhánh, kèm lịch sử thao tác, giúp quán mở rộng mà không mở rộng vùng mù.",
      },
    ],
  },
  solutions: {
    kicker: "Đối tượng sử dụng",
    title: "Theo đúng cách từng mô hình quán vận hành.",
    items: [
      {
        title: "Cà phê và trà sữa",
        description:
          "Quán cần xử lý nhanh đơn tại quầy, topping, ghi chú và nhiều lượt chuyển khoản nhỏ. Một luồng order–bếp–thanh toán giúp nhân viên biết đơn nào đang chờ và giao dịch nào cần kiểm tra.",
      },
      {
        title: "Nhà hàng và quán ăn",
        description:
          "Bàn, khu vực, tách/gộp/chuyển bàn, nhiều station và món làm lại đều cần dấu vết. Bếp chỉ thấy phần việc của mình; chủ quán vẫn truy được từ món đến đơn, tiền và giá vốn.",
      },
      {
        title: "Take-away và bán online",
        description:
          "Website, Telegram và quầy có thể cùng đổ về một hàng chờ. QR theo đơn giúp hạn chế dò giao dịch bằng tay; ngoại lệ không bị ép khớp khi thiếu bằng chứng.",
      },
      {
        title: "Chuỗi nhỏ 1–10 chi nhánh",
        description:
          "Mỗi chi nhánh có dữ liệu và quyền riêng, nhưng toàn chuỗi dùng cùng một chuẩn đơn, tiền, kho và báo cáo. Chủ quán nhìn được nơi nào có ngoại lệ, chênh lệch hoặc thời gian chốt ca cần chú ý.",
      },
    ],
  },
  pilot: {
    kicker: "Đăng ký pilot",
    title: "Bắt đầu bằng một ca bán hàng",
    description:
      "Cho chúng tôi biết mô hình quán, số chi nhánh, số đơn trung bình mỗi ngày và khâu đang mất thời gian nhất. Buổi đầu có thể dùng dữ liệu mẫu hoặc ca đã ẩn thông tin nhạy cảm; không cần gửi sao kê hay dữ liệu khách hàng.",
    preparationTitle: "Thông tin cần chuẩn bị",
    preparation: [
      "Họ tên và cách liên hệ.",
      "Tên hoặc mô hình kinh doanh.",
      "Số chi nhánh và kênh bán.",
      "Số đơn trung bình mỗi ngày.",
      "Khâu vận hành muốn kiểm tra trước.",
    ],
    pendingNote:
      "Chính sách pilot, thời lượng, điều kiện tham gia và kênh tiếp nhận đang được xác nhận.",
  },
} as const;
