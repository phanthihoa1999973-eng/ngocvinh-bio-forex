/* =====================================================================
   FILE DỮ LIỆU CỦA WEBSITE  —  CHỈ CẦN SỬA FILE NÀY LÀ ĐỔI ĐƯỢC NỘI DUNG
   - Chữ nằm giữa dấu " " là nội dung hiển thị.
   - url để trống "" => thẻ hiện chữ "Đang cập nhật".
   - Đừng xóa dấu phẩy ở cuối dòng và đừng xóa dấu ngoặc.
   ===================================================================== */
window.SITE = {

  /* ---------- 1. THÔNG TIN CÁ NHÂN ---------- */
  name: "Ngọc Vinh",
  brand: "Ngọc Vinh • TST",
  title: "Ngọc Vinh Trade Vàng",
  slogan: "Giao dịch có kế hoạch, dễ hiểu cho người mới.",
  bio: "Mình chia sẻ kiến thức về Forex và vàng theo cách dễ hiểu nhất: có kế hoạch, quản lý vốn rõ ràng và giữ kỷ luật. Bạn mới bắt đầu thì cứ đi theo khóa học miễn phí, rồi tập Trailing Stop trên phòng mô phỏng trước khi dùng tiền thật.",
  avatar: "images/avatar.jpg",
  /* Con số nổi bật (số của bản demo, sửa lại theo số thật; xóa hết thì phần này tự ẩn) */
  stats: [
    { value: "5+",     label: "Năm kinh nghiệm" },
    { value: "1.000+", label: "Thành viên cộng đồng" },
    { value: "3",      label: "Công cụ & chương trình" }
  ],

  /* ---------- 2. LIÊN HỆ ----------
     url: link khi bấm.   qr: ảnh mã QR (nếu có)                          */
  contacts: [
    { type: "zalo",     label: "Zalo",     url: "https://zalo.me/0933775068", note: "0933 775 068", qr: "images/qr-zalo.jpg" },
    { type: "telegram", label: "Telegram", url: "", note: "Bấm để xem mã QR", qr: "images/qr-telegram.jpg" },
    { type: "whatsapp", label: "WhatsApp", url: "", note: "Bấm để xem mã QR", qr: "images/qr-whatsapp.jpg" },
    { type: "tiktok",   label: "TikTok",   url: "https://www.tiktok.com/@ngocvinhtstfinancial?_r=1&_t=ZS-9CCH5tvJi6O", note: "", qr: "" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/share/1FAN87HQck/?mibextid=wwXIfr", note: "", qr: "" },
    { type: "email",    label: "Email",    url: "mailto:Nguyenngocvinh370@gmail.com", note: "Nguyenngocvinh370@gmail.com", qr: "" }
  ],
  floating: ["zalo", "telegram"],

  /* ---------- KHÓA NÂNG CAO (khung nổi bật) ----------
     buttons: 2 kênh liên hệ lấy từ mục contacts ở trên      */
  advanced: {
    badge: "Khóa nâng cao",
    title: "Muốn hiểu thị trường sâu hơn?",
    desc: "Học xong phần cơ bản, bạn nhắn mình để học tiếp khóa nâng cao: hiểu vì sao giá chạy và tự lập kế hoạch cho riêng mình.",
    points: ["Đọc cấu trúc và xu hướng thị trường", "Xác định vùng giá quan trọng", "Tin tức tác động đến vàng thế nào", "Lập kế hoạch và quản lý vốn"],
    buttons: ["zalo", "telegram"]
  },

  /* ---------- 3. CỘNG ĐỒNG ---------- */
  communities: [
    { type: "zalo",     name: "Giao lưu săn vàng",    desc: "Cùng trao đổi nhận định, hỏi đáp khi học và chia sẻ kinh nghiệm giữ kỷ luật.", url: "https://zalo.me/g/noreai298", cover: "images/group-san-vang.jpg" }
  ],

  /* ---------- GIỚI THIỆU SÀN (khung phía trên video hướng dẫn) ----------
     points: mỗi dòng gồm [phần in đậm, phần giải thích]. note: dòng ghi chú pháp lý, rủi ro  */
  broker: {
    badge: "Sàn mình hướng dẫn",
    title: "Giao dịch vàng trên Dupoin, có Ngọc Vinh đồng hành",
    desc: "Mình chọn Dupoin để hướng dẫn anh em vì quy trình dễ làm theo, và mình có sẵn video cho từng bước.",
    points: [
      ["Giao dịch trên MT5", "Quen thuộc, dùng được trên điện thoại và máy tính."],
      ["Video hướng dẫn tiếng Việt", "Từ đăng ký, đăng nhập đến nạp và rút."],
      ["Rút tiền linh hoạt", "Về ngân hàng hoặc USDT."],
      ["Hỗ trợ trực tiếp", "Vướng bước nào cứ nhắn mình qua Zalo, Telegram."],
      ["Công cụ Trailing Stop", "Kết nối MT5 sau khi được duyệt ID."],
      ["Cộng đồng trade vàng", "Cùng trao đổi và giữ kỷ luật."]
    ],
    button: "Mở tài khoản Dupoin",
    note: "Link đăng ký là link giới thiệu, mình có thể nhận hoa hồng. Giao dịch đòn bẩy rủi ro cao, bạn có thể mất toàn bộ vốn."
  },

  /* ---------- 4. HƯỚNG DẪN ĐĂNG KÝ SÀN ----------
     signupLinks: các nút đăng ký (url bắt đầu bằng https://). label là chữ trên nút.
     video      : ví dụ "videos/dang-ky.mp4"                               */
  guides: {
    signupLinks: [
      { label: "Đăng ký Dupoin", url: "https://dupoin.pro/v5byam3uq" }
    ],
    /* Kết nối công cụ: địa chỉ web và mã chia sẻ hiện trên tab "Kết nối công cụ" */
    tool: {
      url: "https://mind.makerfx.net",
      code: "",   /* có mã chia sẻ thì điền vào đây, ô mã sẽ tự hiện */
      name: "Trailing Stop • Miễn phí • MT5",
      desc: "Công cụ giúp bạn quản lý lệnh trên MT5, đỡ phải ngồi canh màn hình cả ngày.",
      features: ["Tự động TP/SL", "Tự động kéo SL dương khi đạt đủ điều kiện", "Tự động DCA"],
      image: "images/trailing-stop.jpg",
      /* ghi chú nổi bật; admin: các kênh trong mục contacts để khách bấm liên hệ */
      noticeTitle: "Lưu ý: phải duyệt ID MT5 trước khi dùng",
      notice: "Để kết nối MT5 vào website này, hãy liên hệ admin để duyệt ID MT5 thì mới sử dụng được công cụ Trailing Stop.",
      admin: ["zalo", "telegram"],
      items: [
        { title: "Đăng ký và liên kết tài khoản MT5", video: "videos/lien-ket-cong-cu.mp4", tip: "Chỉ nhập mật khẩu MT5 khi đúng địa chỉ mind.makerfx.net." },
        { title: "Nhập mã chia sẻ", video: "videos/nhap-ma-chia-se.mp4", tip: "Nhắn admin để nhận mã chia sẻ, KHÔNG dùng mã hiện trong video." }
      ]
    },
    items: [
      /* signup: true => hiện 2 nút đăng ký ngay trên video này */
      { title: "Đăng ký tài khoản Dupoin", signup: true, video: "videos/dang-ky-san.mp4",tip: "Điền đúng thông tin của chính bạn để xác minh tài khoản thuận lợi." },
      { title: "Đăng nhập vào MT5",        video: "videos/dang-nhap-mt5.mp4", tip: "Nên tập trên tài khoản demo trước khi dùng tiền thật." },
      { title: "Nạp tiền",                 video: "videos/nap-tien.mp4",      tip: "Mã QR, nội dung chuyển khoản và địa chỉ ví trong video chỉ là ví dụ. KHÔNG chuyển tiền theo video, hãy dùng thông tin hiện trên tài khoản của chính bạn." },
      { title: "Rút tiền về ngân hàng",    video: "videos/rut-tien.mp4",      tip: "Kiểm tra kỹ tên chủ tài khoản và số tài khoản ngân hàng trước khi gửi lệnh rút." },
      { title: "Rút USDT",                 video: "videos/rut-usdt.mp4",      tip: "Dùng địa chỉ ví của chính bạn và chọn đúng mạng (TRC20). Gửi sai địa chỉ hoặc sai mạng có thể mất tiền." }
    ]
  },

  /* ---------- 5. HỎI ĐÁP ---------- */
  faq: [
    { q: "Mình chưa biết gì, nên bắt đầu từ đâu?", a: "Bạn vào khóa học miễn phí, học từ Bài 1 và làm câu hỏi cuối mỗi bài. Đúng hết thì bài được đánh dấu hoàn thành." },
    { q: "Phòng mô phỏng Trailing Stop có dùng tiền thật không?", a: "Không. Toàn bộ là tiền ảo và giá giả lập, chỉ để bạn hiểu cách điểm cắt lỗ bám theo giá. Kết quả mô phỏng không phản ánh kết quả giao dịch thật." },
    { q: "Tiến độ học có bị mất không?", a: "Tiến độ được lưu ngay trên trình duyệt bạn đang dùng. Đổi máy, đổi trình duyệt hoặc xóa dữ liệu duyệt web thì tiến độ sẽ về từ đầu." },
    { q: "Giao dịch vàng có rủi ro không?", a: "Có, và khá cao. Bạn có thể mất một phần hoặc toàn bộ vốn. Hãy học kỹ, tập trên demo trước và chỉ dùng số tiền bạn chấp nhận mất được." }
  ],

  footerNote: "© 2026 Ngọc Vinh. Mọi quyền được bảo lưu.",
  disclaimer: "Cảnh báo rủi ro: Giao dịch Vàng, Forex và các sản phẩm đòn bẩy tiềm ẩn rủi ro cao và có thể mất toàn bộ vốn. Nội dung trên website chỉ để chia sẻ kiến thức, không phải lời khuyên đầu tư. Hãy tự chịu trách nhiệm với quyết định của mình và tìm hiểu quy định pháp luật tại nơi bạn sinh sống."
};
