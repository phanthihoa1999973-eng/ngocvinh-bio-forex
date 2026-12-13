/* Phòng mô phỏng Trailing Stop: giá giả lập, tiền ảo, chạy hoàn toàn trên trình duyệt */
(function () {
  "use strict";
  var CONTRACT = 100;      /* 1 lot = 100 ounce */
  var TICKS = 16;          /* số lần giá nhảy trong một nến */
  var START_BAL = 1000;
  var $ = function (id) { return document.getElementById(id); };
  var num = function (id) { return parseFloat($(id).value); };
  var money = function (v) { return (v < 0 ? "-$" : "$") + Math.abs(v).toFixed(2); };
  var signed = function (v) { return (v > 0 ? "+" : "") + money(v); };
  var r2 = function (v) { return Math.round(v * 100) / 100; };

  var candles, price, cur, tick, scenario, drift, left;
  var order = null, shadow = null, history = [], balance = START_BAL, timer = null;

  /* ---------- Sinh giá ---------- */
  function gauss() {
    var u = Math.random() || 1e-9, v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  function driftNow(i) {
    var k = i - 40;   /* số nến tính từ lúc người dùng bắt đầu */
    if (scenario === "reverse") return k < 28 ? 0.055 : (k < 60 ? -0.075 : 0.01);
    if (scenario === "down") return -0.04;
    if (scenario === "range") return (4000 - price) * 0.012;
    if (left <= 0) { left = 8 + Math.floor(Math.random() * 20); drift = (Math.random() - 0.5) * 0.14; }
    return drift;
  }
  function nextTick() {
    if (!cur) { cur = { o: price, h: price, l: price, c: price, sl: null }; candles.push(cur); tick = 0; left--; }
    var d = candles.length <= 40 && scenario !== "range" ? 0 : driftNow(candles.length);
    price = r2(price + d + gauss() * 0.34);
    cur.c = price;
    cur.h = Math.max(cur.h, price);
    cur.l = Math.min(cur.l, price);
    check();
    if (order) cur.sl = order.sl;
    if (++tick >= TICKS) cur = null;
    if (candles.length > 400) candles.shift();
  }
  function newChart() {
    if (order) closeOrder(price, "Đổi biểu đồ");
    shadow = null;
    scenario = $("s-scenario").value;
    candles = []; price = 4000; cur = null; drift = 0; left = 0;
    for (var i = 0; i < 40 * TICKS; i++) nextTick();
    update();
  }

  /* ---------- Lệnh ---------- */
  function say(text) { $("msg").textContent = text; }
  function openOrder(dir) {
    if (order) return;
    var lot = num("i-lot"), sl = num("i-sl"), tp = num("i-tp") || 0, trail = $("i-trail").checked;
    var start = num("i-start"), dist = num("i-dist"), step = num("i-step");
    if (!(lot >= 0.01)) return say("Khối lượng tối thiểu là 0,01 lot.");
    if (!(sl > 0)) return say("Hãy đặt cắt lỗ lớn hơn 0. Đừng bao giờ vào lệnh không có cắt lỗ.");
    if (tp < 0) return say("Chốt lời không được là số âm.");
    if (trail && !(dist > 0 && start >= 0 && step >= 0)) return say("Kiểm tra lại thông số Trailing Stop: khoảng cách phải lớn hơn 0.");
    if (balance <= 0) return say("Tài khoản ảo đã hết tiền. Bấm “Xóa kết quả” để làm lại.");
    var base = { dir: dir, lot: lot, entry: price, sl: r2(price - dir * sl), tp: tp ? r2(price + dir * tp) : null };
    order = Object.assign({}, base, { trail: trail, start: start, dist: dist, step: step, moved: false });
    shadow = trail ? { dir: dir, lot: lot, entry: base.entry, sl: base.sl, tp: base.tp, result: null } : null;
    if (cur) cur.sl = order.sl;
    var risk = sl * lot * CONTRACT;
    say("Đã " + (dir > 0 ? "MUA " : "BÁN ") + lot + " lot tại " + price.toFixed(2) + ". Nếu dính cắt lỗ ban đầu bạn mất " + money(risk) +
      " (" + (risk / balance * 100).toFixed(1) + "% số dư)." + (timer ? "" : " Bấm “Chạy giá” để tiếp tục."));
    update();
  }
  function plOf(o, p) { return (p - o.entry) * o.dir * o.lot * CONTRACT; }
  function hit(o) {
    if ((price - o.sl) * o.dir <= 0) return { at: o.sl, why: "sl" };
    if (o.tp !== null && (price - o.tp) * o.dir >= 0) return { at: o.tp, why: "tp" };
    return null;
  }
  function closeOrder(at, why) {
    var pl = r2(plOf(order, at));
    balance = r2(balance + pl);
    history.push({ dir: order.dir, lot: order.lot, entry: order.entry, exit: at, why: why, pl: pl });
    var text = "Đóng lệnh (" + why + "): " + signed(pl) + ".";
    if (shadow) {
      shadow.real = pl;
      text += shadow.result === null ? " Đang chạy tiếp để xem nếu không bật Trailing Stop thì sao…" : " " + compare();
    }
    order = null;
    say(text);
  }
  function compare() {
    var diff = r2(shadow.real - shadow.result);
    return "Nếu không bật Trailing Stop, lệnh này sẽ " + signed(shadow.result) + ". " +
      (diff > 0 ? "Trailing Stop giúp bạn hơn " + money(diff) + "." :
       diff < 0 ? "Lần này Trailing Stop làm bạn kém " + money(-diff) + " (bị quét sớm)." : "Hai cách cho kết quả như nhau.");
  }
  function check() {
    if (order) {
      var h = hit(order);
      if (h) {
        closeOrder(h.at, h.why === "tp" ? "Chốt lời" : (order.moved ? "Trailing Stop" : "Cắt lỗ"));
      } else if (order.trail && (price - order.entry) * order.dir >= order.start) {
        var next = r2(price - order.dir * order.dist), gain = (next - order.sl) * order.dir;
        if (gain > 0 && gain >= order.step - 1e-9) { order.sl = next; order.moved = true; }
      }
    }
    if (shadow && shadow.result === null) {
      var s = hit(shadow);
      if (s) {
        shadow.result = r2(plOf(shadow, s.at));
        if (!order) say("Kết quả so sánh: bạn được " + signed(shadow.real) + ". " + compare());
      }
    }
  }

  /* ---------- Hiển thị ---------- */
  function color(el, v) { el.className = v > 0 ? "up" : v < 0 ? "down" : ""; }
  function update() {
    $("v-price").textContent = price.toFixed(2);
    var pl = order ? plOf(order, price) : 0;
    $("v-pl").textContent = order ? signed(r2(pl)) : "—";
    color($("v-pl"), r2(pl));
    $("v-sl").textContent = order ? order.sl.toFixed(2) : "—";
    $("v-bal").textContent = money(balance);
    $("b-buy").disabled = $("b-sell").disabled = !!order;
    $("b-close").disabled = !order;

    var wins = 0, losses = 0, sum = 0, peak = START_BAL, eq = START_BAL, dd = 0;
    history.forEach(function (t) {
      if (t.pl > 0) wins++; else if (t.pl < 0) losses++;
      sum += t.pl; eq += t.pl; peak = Math.max(peak, eq); dd = Math.max(dd, peak - eq);
    });
    $("t-count").textContent = history.length;
    $("t-wl").textContent = wins + " / " + losses;
    $("t-sum").textContent = signed(r2(sum));
    color($("t-sum"), r2(sum));
    $("t-dd").textContent = money(dd);
    $("t-body").innerHTML = history.length ? history.slice(-8).reverse().map(function (t) {
      return "<tr><td>" + (t.dir > 0 ? "Buy " : "Sell ") + t.lot + "</td><td>" + t.entry.toFixed(2) + "</td><td>" + t.exit.toFixed(2) +
        "</td><td>" + t.why + '</td><td class="' + (t.pl > 0 ? "up" : t.pl < 0 ? "down" : "") + '">' + signed(t.pl) + "</td></tr>";
    }).join("") : '<tr><td colspan="5">Chưa có lệnh nào.</td></tr>';
    draw();
  }

  function draw() {
    var cv = $("chart"), w = cv.clientWidth, h = cv.clientHeight, dpr = window.devicePixelRatio || 1;
    if (!w || !h) return;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    var g = cv.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, h);
    var axis = 62, gap = 9, plot = w - axis;
    var view = candles.slice(-Math.floor(plot / gap));
    var lo = Infinity, hi = -Infinity;
    view.forEach(function (c) { lo = Math.min(lo, c.l); hi = Math.max(hi, c.h); });
    if (order) [order.entry, order.sl, order.tp].forEach(function (v) { if (v !== null) { lo = Math.min(lo, v); hi = Math.max(hi, v); } });
    var pad = Math.max(1, (hi - lo) * 0.08); lo -= pad; hi += pad;
    var y = function (p) { return h - (p - lo) / (hi - lo) * h; };

    g.font = "11px system-ui, sans-serif"; g.textBaseline = "middle";
    for (var i = 1; i < 6; i++) {
      var p = lo + (hi - lo) * i / 6;
      g.strokeStyle = "rgba(255,255,255,.06)"; g.beginPath(); g.moveTo(0, y(p)); g.lineTo(plot, y(p)); g.stroke();
      g.fillStyle = "#7f8fad"; g.fillText(p.toFixed(1), plot + 8, y(p));
    }
    view.forEach(function (c, k) {
      var x = k * gap + gap / 2, up = c.c >= c.o;
      g.strokeStyle = g.fillStyle = up ? "#2ecc8f" : "#ff5d6c";
      g.beginPath(); g.moveTo(x, y(c.h)); g.lineTo(x, y(c.l)); g.stroke();
      g.fillRect(x - 3, Math.min(y(c.o), y(c.c)), 6, Math.max(1, Math.abs(y(c.o) - y(c.c))));
    });
    /* đường bậc thang của điểm cắt lỗ */
    g.strokeStyle = "#ffb020"; g.lineWidth = 2; g.beginPath();
    var prev = false;
    view.forEach(function (c, k) {
      if (c.sl === null) { prev = false; return; }
      var x = k * gap;
      if (prev) g.lineTo(x, y(c.sl)); else g.moveTo(x, y(c.sl));
      g.lineTo(x + gap, y(c.sl)); prev = true;
    });
    g.stroke(); g.lineWidth = 1;

    var level = function (v, col, label, dash) {
      g.strokeStyle = col; g.setLineDash(dash); g.beginPath(); g.moveTo(0, y(v)); g.lineTo(plot, y(v)); g.stroke(); g.setLineDash([]);
      g.fillStyle = col; g.fillRect(plot + 2, y(v) - 9, axis - 4, 18);
      g.fillStyle = "#041022"; g.fillText(v.toFixed(2), plot + 8, y(v));
      if (label) { g.fillStyle = col; g.fillText(label, 8, y(v) - 9); }
    };
    if (order) {
      level(order.entry, "#dbe7ff", "Giá vào", [4, 4]);
      level(order.sl, "#ffb020", order.moved ? "Trailing Stop" : "Cắt lỗ", [7, 4]);
      if (order.tp !== null) level(order.tp, "#2ecc8f", "Chốt lời", [7, 4]);
    }
    level(price, "#4aa8ff", "", [2, 3]);
  }

  /* ---------- Điều khiển ---------- */
  function stop() { if (timer) { clearInterval(timer); timer = null; } $("b-play").textContent = "▶ Chạy giá"; }
  function play() {
    if (timer) return stop();
    $("b-play").textContent = "❚❚ Tạm dừng";
    timer = setInterval(function () {
      var n = +$("s-speed").value;
      for (var i = 0; i < n; i++) nextTick();
      update();
    }, 90);
  }
  $("b-play").onclick = play;
  $("b-step").onclick = function () { stop(); do { nextTick(); } while (cur); update(); };
  $("b-new").onclick = function () { stop(); newChart(); say("Đã tạo biểu đồ mới."); };
  $("s-scenario").onchange = $("b-new").onclick;
  $("b-buy").onclick = function () { openOrder(1); };
  $("b-sell").onclick = function () { openOrder(-1); };
  $("b-close").onclick = function () { if (order) { closeOrder(price, "Đóng tay"); update(); } };
  $("b-reset").onclick = function () {
    order = shadow = null; history = []; balance = START_BAL;
    candles.forEach(function (c) { c.sl = null; });
    say("Đã đưa tài khoản ảo về $1.000."); update();
  };
  $("i-trail").onchange = function () {
    Array.prototype.forEach.call(document.querySelectorAll("#trail-fields input"), function (i) { i.disabled = !$("i-trail").checked; });
  };
  window.addEventListener("resize", draw);

  /* ---------- Máy tính lot ---------- */
  function lotCalc() {
    var risk = (num("k-bal") || 0) * (num("k-risk") || 0) / 100, sl = num("k-sl") || 0;
    var lot = sl > 0 ? Math.floor(risk / (sl * CONTRACT) * 100 + 1e-9) / 100 : 0;
    $("k-out").innerHTML = "Chấp nhận mất " + money(risk) + " → nên vào tối đa <b>" + lot.toFixed(2) + " lot</b>" +
      (sl > 0 && risk > 0 && lot < 0.01 ? "<br>0,01 lot đã vượt mức rủi ro này: hãy bỏ qua lệnh hoặc cắt lỗ gần hơn." : "");
  }
  ["k-bal", "k-risk", "k-sl"].forEach(function (id) { $(id).oninput = lotCalc; });

  lotCalc();
  newChart();
})();
