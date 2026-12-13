/* Chia chặng, trắc nghiệm cuối bài và lưu tiến độ trên trình duyệt.
   Muốn sửa câu hỏi: mỗi câu là [câu hỏi, [các đáp án], vị trí đáp án đúng (tính từ 0), giải thích] */
(function () {
  "use strict";
  var QUIZ = {
    "bai-1": [
      ["Forex là thị trường mua bán gì?", ["Cổ phiếu công ty", "Đồng tiền của các nước", "Bất động sản"], 1, "Forex là thị trường ngoại hối."],
      ["Nhận định nào đúng?", ["Forex giúp làm giàu nhanh", "Chỉ có lời khi giá tăng", "Có thể lỗ nếu đoán sai hướng giá"], 2, "Mua hay bán đều có thể lãi hoặc lỗ."]
    ],
    "bai-2": [
      ["EUR/USD = 1,0850 nghĩa là gì?", ["1 euro đổi được 1,0850 đô la", "1 đô la đổi được 1,0850 euro", "Phí giao dịch là 1,0850"], 0, "Đồng đứng trước là món hàng, đồng đứng sau cho biết giá."],
      ["Spread là gì?", ["Tiền lãi qua đêm", "Chênh lệch giữa giá mua và giá bán", "Số tiền nạp tối thiểu"], 1, "Đây là phần phí bạn trả cho sàn."]
    ],
    "bai-3": [
      ["Đòn bẩy cao có tác dụng gì?", ["Chỉ tăng lãi", "Tăng cả lãi lẫn lỗ", "Giảm rủi ro"], 1, "Đòn bẩy nhân cả hai chiều."],
      ["Người mới nên bắt đầu với khối lượng nào?", ["1,00 lot", "0,50 lot", "0,01 lot"], 2, "Giai đoạn đầu là để học."]
    ],
    "bai-vang": [
      ["Với 1 lot = 100 ounce, mua 0,01 lot, vàng tăng 3 USD thì lời khoảng bao nhiêu?", ["3 USD", "30 USD", "300 USD"], 0, "0,01 lot = 1 ounce, tăng 3 USD thì lời khoảng 3 USD."],
      ["Tin nào thường làm vàng chạy mạnh?", ["CPI, NFP, lãi suất Mỹ", "Kết quả xổ số", "Dự báo thời tiết"], 0, "Đây là các tin kinh tế quan trọng của Mỹ."]
    ],
    "bai-4": [
      ["Stop Loss dùng để làm gì?", ["Tự chốt lời", "Tự đóng lệnh để không lỗ thêm", "Tăng khối lượng"], 1, "Luôn đặt cắt lỗ cho mọi lệnh. Lưu ý giá chạy quá nhanh có thể khớp lệch."],
      ["Với lệnh Buy, Trailing Stop dời điểm cắt lỗ thế nào?", ["Dời lên theo giá, không dời ngược xuống", "Dời xuống khi giá giảm", "Đứng yên"], 0, "Cắt lỗ chỉ đi theo hướng có lợi."]
    ],
    "bai-5": [
      ["Khung giờ Việt Nam nào thường sôi động nhất?", ["04:00 – 06:00", "19:00 – 23:00", "11:00 – 13:00"], 1, "Phiên London và New York chạy cùng nhau."],
      ["Khi sắp có tin lớn, người mới nên làm gì?", ["Vào lệnh thật lớn", "Đứng ngoài quan sát", "Bỏ cắt lỗ"], 1, "Giá có thể giật mạnh rất bất ngờ."]
    ],
    "bai-6": [
      ["Nến tăng là nến có đặc điểm gì?", ["Giá đóng cao hơn giá mở", "Giá đóng thấp hơn giá mở", "Không có râu"], 0, "Phe mua đang thắng trong khoảng thời gian đó."],
      ["Hỗ trợ giống như hình ảnh nào?", ["Trần nhà", "Sàn nhà", "Cửa sổ"], 1, "Vùng giá hay bật lên từ phía dưới."]
    ],
    "bai-7": [
      ["Mỗi lệnh nên chấp nhận mất tối đa bao nhiêu?", ["1–2% tài khoản", "20% tài khoản", "Toàn bộ"], 0, "Để vài lệnh thua không làm cháy tài khoản."],
      ["Vốn 1.000 USD, rủi ro 1%. Số tiền tối đa mất một lệnh là?", ["1 USD", "10 USD", "100 USD"], 1, "1% của 1.000 là 10 USD."]
    ],
    "bai-8": [
      ["Vừa thua xong và rất muốn gỡ, nên làm gì?", ["Vào lệnh gấp đôi", "Dừng lại, nghỉ ngơi", "Bỏ cắt lỗ"], 1, "Cảm xúc lúc đó dễ dẫn tới quyết định xấu."],
      ["Nhật ký giao dịch giúp gì?", ["Nhận ra lỗi mình hay mắc", "Đảm bảo thắng", "Giảm spread"], 0, "Đọc lại để sửa thói quen."]
    ],
    "bai-9": [
      ["Trước khi dùng tiền thật nên làm gì?", ["Vay thêm vốn", "Tập trên tài khoản demo", "Theo kèo người lạ"], 1, "Tập ít nhất 1–3 tháng."],
      ["Lời hứa “cam kết lợi nhuận” nghĩa là gì?", ["Cơ hội tốt", "Dấu hiệu cần tránh xa", "Quy định của sàn"], 1, "Không ai đảm bảo được lợi nhuận."]
    ],
    "bai-10": [
      ["Đâu là sai lầm phổ biến?", ["Đặt cắt lỗ trước khi vào lệnh", "Vào lệnh quá lớn so với vốn", "Ghi nhật ký"], 1, "Quá lớn và quá vội là hai lỗi chính."],
      ["Giao dịch bằng tiền đi vay thì sao?", ["Nên làm khi chắc kèo", "Không nên", "Tùy phiên"], 1, "Áp lực trả nợ làm mất kỷ luật."]
    ]
  };
  var STAGES = { "bai-1": "Chặng 1 · Làm quen", "bai-4": "Chặng 2 · Lệnh & biểu đồ", "bai-7": "Chặng 3 · Vốn & tâm lý" };
  var KEY = "hnt-course-v1";
  var ids = Object.keys(QUIZ);
  var done = {};
  try { done = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { done = {}; }
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) { /* trình duyệt chặn lưu */ } };
  var el = function (tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

  Object.keys(STAGES).forEach(function (id) {
    var a = document.querySelector('.toc a[href="#' + id + '"]');
    if (a) a.parentNode.insertBefore(el("span", "stage-title", STAGES[id]), a);
  });

  var box = document.getElementById("course-progress");
  var render = function () {
    var n = ids.filter(function (i) { return done[i]; }).length;
    box.innerHTML = '<div class="track"><div class="fill" style="width:' + (n / ids.length * 100) + '%"></div></div>' +
      "<p><span>Đã hoàn thành " + n + "/" + ids.length + " bài" + (n === ids.length ? " · Chúc mừng bạn!" : "") + "</span>" +
      (n ? '<button type="button" id="reset-progress">Học lại từ đầu</button>' : "") + "</p>";
    ids.forEach(function (i) {
      var a = document.querySelector('.toc a[href="#' + i + '"]');
      if (a) a.classList.toggle("done", !!done[i]);
    });
    var r = document.getElementById("reset-progress");
    if (r) r.onclick = function () { done = {}; save(); location.reload(); };
  };

  ids.forEach(function (id) {
    var sec = document.getElementById(id);
    if (!sec) return;
    var quiz = el("div", "quiz"), solved = {};
    quiz.appendChild(el("h3", "", "Kiểm tra nhanh"));
    var result = el("p", "quiz-result", done[id] ? "✓ Bạn đã hoàn thành bài này." : "");
    QUIZ[id].forEach(function (q, qi) {
      var wrap = el("div", "q"), opts = el("div", "opts"), why = el("p", "why", "");
      wrap.appendChild(el("p", "", (qi + 1) + ". " + q[0]));
      q[1].forEach(function (text, oi) {
        var b = el("button", "", text);
        b.type = "button";
        b.onclick = function () {
          Array.prototype.forEach.call(opts.children, function (c) { c.classList.remove("right", "wrong"); });
          var ok = oi === q[2];
          b.classList.add(ok ? "right" : "wrong");
          why.textContent = ok ? "Đúng rồi. " + q[3] : "Chưa đúng, bạn thử lại nhé.";
          solved[qi] = ok;
          if (QUIZ[id].every(function (_, i) { return solved[i]; })) {
            done[id] = true; save(); render();
            result.textContent = "✓ Đúng hết! Bài này đã được đánh dấu hoàn thành.";
          }
        };
        opts.appendChild(b);
      });
      wrap.appendChild(opts);
      wrap.appendChild(why);
      quiz.appendChild(wrap);
    });
    quiz.appendChild(result);
    var cta = sec.querySelector(".end-cta");
    if (cta) sec.insertBefore(quiz, cta); else sec.appendChild(quiz);
  });
  render();

  /* Đánh dấu mục đang đọc */
  var links = Array.prototype.slice.call(document.querySelectorAll(".toc a"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    Array.prototype.forEach.call(document.querySelectorAll(".article section[id]"), function (s) { io.observe(s); });
  }
})();
