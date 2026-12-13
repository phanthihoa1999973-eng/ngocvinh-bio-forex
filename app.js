/* Dựng phần dùng chung (đầu trang, chân trang, liên hệ...) từ data.js */
(function () {
  "use strict";
  var S = window.SITE || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var web = function (u) { return /^https?:\/\//i.test(u || ""); };
  var okUrl = function (u) { return web(u) || /^(mailto:|tel:)/i.test(u || ""); };

  var line = ' fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  var svg = function (body, attr) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"' + (attr || "") + ">" + body + "</svg>"; };
  var ICONS = {
    whatsapp: svg('<path d="M3.500 20.500l1.300-4.600a8.600 8.600 0 1 1 3.300 3.300z"/><path d="M9 8.200c-.500 2.800 3.800 7 6.800 6.800l.700-1.600-2.300-1.200-.900 1c-1.300-.500-2.500-1.700-3-3l1-.9-1-2.300z" fill="currentColor" stroke="none"/>', ' fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"'),
    zalo: svg('<rect x="2" y="4.5" width="20" height="15" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="12" y="15" text-anchor="middle" font-size="7.4" font-weight="800" font-family="Arial,sans-serif" fill="currentColor">Zalo</text>'),
    telegram: svg('<path fill="currentColor" d="M21.9 4.1 2.7 11.5c-1.3.5-1.3 1.3-.2 1.6l4.9 1.5 1.9 5.8c.2.6.4.8.8.8.5 0 .7-.2 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.8-.8L22.8 5.5c.4-1.5-.6-2.2-.9-1.4zM9 13.8l8.7-5.5c.4-.3.8-.1.5.2L11 15l-.3 3.6z"/>'),
    tiktok: svg('<path fill="currentColor" d="M14 3h3c.3 2.4 1.7 3.9 4 4.2v3c-1.5 0-2.8-.4-4-1.2v6.2a6 6 0 1 1-6-6h.8v3.2a2.9 2.9 0 1 0 2.2 2.8z"/>'),
    facebook: svg('<path fill="currentColor" d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/>'),
    youtube: svg('<rect x="2" y="5" width="20" height="14" rx="4.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path fill="currentColor" d="M10 9l5.5 3L10 15z"/>'),
    email: svg('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>', line),
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>', line),
    qr: svg('<rect x="3.5" y="3.5" width="6" height="6" rx="1"/><rect x="14.5" y="3.5" width="6" height="6" rx="1"/><rect x="3.5" y="14.5" width="6" height="6" rx="1"/><path d="M14.5 14.5h2.5v2.5M20.5 14.5v.01M14.5 20.5h.01M17.5 20.5h3v-3"/>', line),
    book: svg('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>', line),
    trail: svg('<path d="M3 17l5-5 4 3 8-9"/><path d="M15 6h5v5"/>', line),
    star: svg('<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.2 6L12 16.700 6.500 19.600l1.200-6L3.200 9.400l6.100-.8z"/>', line),
    chat: svg('<path d="M21 12a8 8 0 0 1-11.600 7.100L4 20.500l1.400-4.900A8 8 0 1 1 21 12z"/>', line),
    group: svg('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0"/><path d="M16 4.800a3.500 3.500 0 0 1 0 6.500M18 14.300a6.500 6.500 0 0 1 3.500 5.700"/>', line),
    userplus: svg('<circle cx="10" cy="8" r="3.500"/><path d="M3.500 20a6.500 6.500 0 0 1 13 0"/><path d="M19 8v6M16 11h6"/>', line),
    plug: svg('<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>', line),
    help: svg('<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.300-1 .900-1 1.700M12 17v.010"/>', line)
  };
  var icon = function (t) { return ICONS[t] || ICONS.arrow; };

  var all = S.contacts || [];
  var ready = all.filter(function (c) { return okUrl(c.url) || c.qr; });
  var isHome = !!$("#hero");
  var home = isHome ? "" : "index.html";
  var PAGE = document.body.getAttribute("data-page") || "home";

  var openTag = function (c, cls) {
    if (okUrl(c.url)) {
      return '<a class="' + cls + '" href="' + esc(c.url) + '"' + (web(c.url) ? ' target="_blank" rel="noopener"' : "") + ' aria-label="' + esc(c.label) + '">';
    }
    return '<button type="button" class="' + cls + '" data-qr="' + all.indexOf(c) + '" aria-label="' + esc(c.label) + '">';
  };
  var closeTag = function (c) { return okUrl(c.url) ? "</a>" : "</button>"; };
  var btn = function (c) { return openTag(c, "tbtn c-" + esc(c.type)) + icon(c.type) + "<span>" + esc(c.label) + "</span>" + closeTag(c); };

  var avatar = function (cls) {
    return '<span class="avatar ' + cls + '"><b>NV</b><img src="' + esc(S.avatar) + '" alt="' + esc(S.name) + '" onerror="this.remove()"></span>';
  };

  /* ---------- Đầu trang ---------- */
  var header = $("#site-header");
  if (header) {
    var link = function (href, text, key) { return '<a href="' + href + '"' + (PAGE === key ? ' class="on"' : "") + ">" + text + "</a>"; };
    header.className = "site-header";
    header.innerHTML = '<div class="wrap bar">' +
      '<a class="brand" href="' + (isHome ? "#" : "index.html") + '">' + avatar("avatar-xs") + '<span class="t">' + esc(S.brand) + "</span></a>" +
      '<nav class="nav" aria-label="Menu chính">' +
        link(home + "#lien-he", "Liên hệ", "-") + link(home + "#cong-dong", "Cộng đồng", "-") +
        link("khoa-hoc.html", "Khóa học", "course") + link("mo-phong.html", "Mô phỏng", "sim") + link(home + "#hoi-dap", "Hỏi đáp", "-") +
      "</nav>" +
      '<div class="top-actions">' +
        ready.slice(0, 5).map(btn).join("") +
        '<a class="quick" href="khoa-hoc.html" aria-label="Khóa học">' + ICONS.book + "<span>Học</span></a>" +
        '<a class="quick" href="mo-phong.html" aria-label="Mô phỏng Trailing Stop">' + ICONS.trail + "<span>Mô phỏng</span></a>" +
      "</div></div>";
  }

  /* ---------- Khung khóa nâng cao (trang chủ và trang khóa học) ---------- */
  var A = S.advanced;
  var slots = document.querySelectorAll(".adv-slot");
  if (A && slots.length) {
    var advButtons = (A.buttons || []).map(function (type) {
      var c = all.filter(function (x) { return x.type === type; })[0];
      if (!c) return "";
      var cls = "adv-btn c-" + esc(c.type);
      var inner = icon(c.type) + "<span><b>Nhắn " + esc(c.label) + "</b><small>Đăng ký khóa nâng cao</small></span>" + ICONS.arrow;
      if (okUrl(c.url) || c.qr) return openTag(c, cls) + inner + closeTag(c);
      return '<button type="button" class="' + cls + '" data-soon>' + inner + "</button>";
    }).join("");
    Array.prototype.forEach.call(slots, function (slot) {
      slot.innerHTML = '<aside class="adv-box"><div><span class="adv-badge">★ ' + esc(A.badge) + "</span>" +
        "<h3>" + esc(A.title) + "</h3><p>" + esc(A.desc) + "</p>" +
        "<ul>" + (A.points || []).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div>" +
        '<div class="adv-actions">' + advButtons + "</div></aside>";
    });
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-soon]");
      if (b) b.querySelector("small").textContent = "Link đang cập nhật";
    });
  }

  /* ---------- Trang chủ ---------- */
  if (isHome) {
    var zalo = ready.filter(function (c) { return c.type === "zalo"; })[0] || ready[0];
    $("#hero").innerHTML =
      '<div class="wrap hero-grid"><div>' +
        '<span class="eyebrow"><i></i>' + esc(S.title) + "</span>" +
        "<h1>Xin chào, mình là <em>" + esc(S.name) + "</em></h1>" +
        '<p class="slogan">“' + esc(S.slogan) + '”</p>' +
        '<p class="bio">' + esc(S.bio) + "</p>" +
        ((S.stats || []).length ? '<div class="stats">' + S.stats.map(function (x) { return "<div><b>" + esc(x.value) + "</b><span>" + esc(x.label) + "</span></div>"; }).join("") + "</div>" : "") +
        '<div class="cta-row">' +
          '<a class="btn btn-gold" href="khoa-hoc.html">' + ICONS.book + " Học miễn phí</a>" +
          '<a class="btn btn-ghost" href="mo-phong.html">' + ICONS.trail + " Tập Trailing Stop</a>" +
          (zalo ? openTag(zalo, "btn btn-ghost") + icon(zalo.type) + " Nhắn " + esc(zalo.label) + closeTag(zalo) : "") +
        "</div>" +
        '<nav class="shortcuts" aria-label="Đi nhanh tới từng phần">' + [
          ["#khoa-nang-cao", "star", "Khóa nâng cao"],
          ["#dang-ky", "userplus", "Đăng ký sàn", 0],
          ["#dang-ky", "plug", "Kết nối công cụ", 1],
          ["#lien-he", "chat", "Liên hệ"],
          ["#cong-dong", "group", "Cộng đồng"],
          ["#hoi-dap", "help", "Hỏi đáp"]
        ].map(function (s) {
          return '<a class="shortcut" href="' + s[0] + '"' + (s.length > 3 ? ' data-go="' + s[3] + '"' : "") + ">" + ICONS[s[1]] + "<span>" + s[2] + "</span></a>";
        }).join("") + "</nav>" +
      '</div><div class="hero-art"><div class="ring led">' + avatar("") + "</div>" +
        '<div class="chip a"><span class="dot"></span>XAU/USD • Vàng</div>' +
        '<div class="chip b"><span class="dot"></span>Kỷ luật • Quản lý vốn</div>' +
      "</div></div>";

    $("#contact-grid").innerHTML = all.map(function (c) {
      var body = '<span class="badge-ico">' + icon(c.type) + "</span><span><b>" + esc(c.label) + "</b><small>";
      if (!okUrl(c.url) && !c.qr) {
        return '<div class="card contact-card pending c-' + esc(c.type) + '"><div class="cc-main">' + body + "Đang cập nhật</small></span></div></div>";
      }
      return '<div class="card contact-card c-' + esc(c.type) + '">' + openTag(c, "cc-main") + body + esc(c.note || "Bấm để kết nối") + "</small></span>" +
        '<span class="go">' + (okUrl(c.url) ? ICONS.arrow : ICONS.qr) + "</span>" + closeTag(c) +
        (okUrl(c.url) && c.qr ? '<button type="button" class="qr-btn" data-qr="' + all.indexOf(c) + '" aria-label="Mã QR">' + ICONS.qr + "</button>" : "") + "</div>";
    }).join("");

    if ((S.communities || []).length === 1) $("#comm-grid").className = "grid single";
    $("#comm-grid").innerHTML =(S.communities || []).map(function (c) {
      var live = web(c.url);
      return (live ? '<a href="' + esc(c.url) + '" target="_blank" rel="noopener"' : "<div") +
        ' class="card comm c-' + esc(c.type) + (live ? "" : " pending") + '">' +
        (c.cover ? '<img class="cover" src="' + esc(c.cover) + '" alt="' + esc(c.name) + '" width="512" height="512" loading="lazy" onerror="this.remove()">' : "") +
        '<div class="body">' +
        '<div class="row"><span class="badge-ico">' + icon(c.type) + "</span><h3>" + esc(c.name) + "</h3></div>" +
        "<p>" + esc(c.desc) + "</p>" +
        '<span class="link-go">' + (live ? "Tham gia ngay " + ICONS.arrow : "Link đang cập nhật") + "</span></div>" +
        (live ? "</a>" : "</div>");
    }).join("");

    var G = S.guides || {};
    var T = G.tool || {};

    /* Khung giới thiệu sàn; nút bấm mở video đăng ký, nơi có các link đăng ký */
    var B = S.broker;
    if (B && $("#broker-box")) {
      $("#broker-box").innerHTML = '<article class="broker-box"><span class="adv-badge">' + esc(B.badge) + "</span>" +
        "<h3>" + esc(B.title) + "</h3><p>" + esc(B.desc) + "</p>" +
        "<ul>" + (B.points || []).map(function (p) { return "<li><b>" + esc(p[0]) + "</b><span>" + esc(p[1]) + "</span></li>"; }).join("") + "</ul>" +
        '<a class="btn btn-gold" href="#signup-row" data-go="0">' + esc(B.button) + " " + ICONS.arrow + "</a>" +
        '<p class="broker-note">' + esc(B.note) + "</p></article>";
    }
    var groups = [
      { name: "Sàn Dupoin", items: G.items || [] },
      { name: "Kết nối công cụ", items: T.items || [] }
    ].filter(function (x) { return x.items.length; });

    $("#guide-box").innerHTML =
      '<div class="gtabs" role="tablist">' + groups.map(function (x, i) {
        return '<button type="button" role="tab" class="gtab" data-group="' + i + '">' + esc(x.name) + " <small>" + x.items.length + " video</small></button>";
      }).join("") + "</div>" +
      (web(T.url) ? '<div class="tool-box" id="tool-box">' +
        (T.notice ? '<div class="id-notice" role="note"><span class="warn-ico" aria-hidden="true">!</span><div><strong>' + esc(T.noticeTitle) + "</strong><p>" + esc(T.notice) + "</p>" +
          '<span class="notice-actions">' + (T.admin || []).map(function (type) {
            var c = all.filter(function (x) { return x.type === type; })[0];
            if (!c) return "";
            var cls = "notice-btn c-" + esc(c.type);
            var inner = icon(c.type) + "<small>Liên hệ admin qua " + esc(c.label) + "</small>";
            if (okUrl(c.url) || c.qr) return openTag(c, cls) + inner + closeTag(c);
            return '<button type="button" class="' + cls + '" data-soon>' + inner + "</button>";
          }).join("") + "</span></div></div>" : "") +
        '<div><small>Bước đầu: vào trang công cụ</small><a class="btn btn-gold" href="' + esc(T.url) + '" target="_blank" rel="noopener">' + esc(T.url.replace(/^https?:\/\//, "")) + " " + ICONS.arrow + "</a></div>" +
        (T.code ? '<div><small>Mã chia sẻ</small><span class="code-row"><code id="share-code">' + esc(T.code) + '</code><button type="button" class="sbtn" id="copy-code">Sao chép</button></span></div>' : "") +
        (T.image ? '<div class="tool-intro"><img src="' + esc(T.image) + '" alt="' + esc(T.name) + '" loading="lazy"><div><h3>' + esc(T.name) + "</h3><p>" + esc(T.desc) + "</p><ul>" +
          (T.features || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div></div>" : "") +
      "</div>" : "") +
      '<div class="player">' +
        '<div class="player-list" id="g-list" role="tablist" aria-label="Danh sách video"></div>' +
        '<div class="player-view" role="tabpanel"><h3 id="g-title"></h3>' +
          '<div class="cta-row center signup-row" id="signup-row">' + (G.signupLinks || []).filter(function (l) { return web(l.url); }).map(function (l, i) {
            return '<a class="btn ' + (i ? "btn-alt" : "btn-gold") + '" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + " " + ICONS.arrow + "</a>";
          }).join("") + "</div>" +
          '<video id="g-video" controls preload="metadata" playsinline></video>' +
          '<p class="g-tip" id="g-tip"></p></div>' +
      "</div>";

    /* Một khung phát chung: chọn nhóm, rồi bấm mục nào thì đổi video mục đó */
    var items = [];
    var show = function (i) {
      var g = items[i];
      if (!g) return;
      Array.prototype.forEach.call(document.querySelectorAll("#g-list .step"), function (b, k) { b.setAttribute("aria-selected", k === i ? "true" : "false"); });
      var v = $("#g-video");
      v.pause();
      v.setAttribute("src", g.video);
      v.load();
      $("#g-title").textContent = "Bước " + (i + 1) + ": " + g.title;
      $("#g-tip").textContent = g.tip || "";
      $("#g-tip").hidden = !g.tip;
      $("#signup-row").hidden = !g.signup;
    };
    var showGroup = function (n) {
      var group = groups[n];
      if (!group) return;
      items = group.items;
      Array.prototype.forEach.call(document.querySelectorAll(".gtab"), function (b, k) { b.setAttribute("aria-selected", k === n ? "true" : "false"); });
      var isTool = group.items === T.items;
      if ($("#tool-box")) $("#tool-box").hidden = !isTool;
      $("#g-list").innerHTML = items.map(function (g, i) {
        return '<button type="button" role="tab" class="step"><b>' + (i + 1) + "</b><span>" + esc(g.title) + "</span></button>";
      }).join("");
      Array.prototype.forEach.call(document.querySelectorAll("#g-list .step"), function (b, i) { b.onclick = function () { show(i); }; });
      show(0);
    };
    Array.prototype.forEach.call(document.querySelectorAll(".gtab"), function (b, i) { b.onclick = function () { showGroup(i); }; });
    showGroup(0);
    /* nút tắt "Đăng ký sàn" / "Kết nối công cụ": mở đúng nhóm hướng dẫn rồi cuộn tới */
    Array.prototype.forEach.call(document.querySelectorAll("[data-go]"), function (a) {
      a.addEventListener("click", function () { showGroup(Number(a.getAttribute("data-go"))); });
    });

    var copy = $("#copy-code");
    if (copy) copy.onclick = function () {
      var done = function () { copy.textContent = "Đã chép ✓"; setTimeout(function () { copy.textContent = "Sao chép"; }, 1800); };
      var fallback = function () {
        var range = document.createRange();
        range.selectNodeContents($("#share-code"));
        var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
        copy.textContent = "Đã bôi đen, bấm Copy";
      };
      if (navigator.clipboard) navigator.clipboard.writeText(T.code).then(done, fallback); else fallback();
    };
    $("#faq-list").innerHTML = (S.faq || []).map(function (f, i) {
      return '<details class="faq-item"' + (i === 0 ? " open" : "") + "><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
    }).join("");
  }

  /* ---------- Chân trang ---------- */
  var foot = $("#site-footer");
  if (foot) {
    foot.className = "site-footer";
    foot.innerHTML = '<div class="wrap"><div class="foot-top"><span>' + esc(S.footerNote) + "</span>" +
      '<span class="top-actions">' + ready.map(btn).join("") + "</span></div>" +
      '<p class="disc">' + esc(S.disclaimer) + "</p></div>";
  }

  /* ---------- Nút nổi ---------- */
  var floating = (S.floating || []).map(function (t) { return ready.filter(function (c) { return c.type === t; })[0]; }).filter(Boolean);
  if (floating.length) {
    var fl = document.createElement("div");
    fl.className = "float";
    fl.innerHTML = floating.map(function (c) { return openTag(c, "fab c-" + esc(c.type)) + icon(c.type) + closeTag(c); }).join("");
    document.body.appendChild(fl);
  }

  /* ---------- Cửa sổ mã QR ---------- */
  var modal = document.createElement("div");
  modal.className = "modal";
  modal.hidden = true;
  modal.innerHTML = '<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="qr-title">' +
    '<button type="button" class="modal-x" aria-label="Đóng">&times;</button><h3 id="qr-title"></h3><img alt=""><p class="muted">Mở ứng dụng, chọn quét mã QR rồi quét hình này. Nếu đang xem bằng điện thoại, hãy lưu ảnh lại rồi chọn quét từ thư viện ảnh.</p></div>';
  document.body.appendChild(modal);
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-qr]");
    if (b) {
      var c = all[+b.getAttribute("data-qr")];
      if (!c || !c.qr) return;
      $("#qr-title", modal).textContent = "Quét mã QR " + c.label;
      $("img", modal).src = c.qr;
      modal.hidden = false;
      return;
    }
    if (e.target === modal || e.target.closest(".modal-x")) modal.hidden = true;
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") modal.hidden = true; });

  /* ---------- Trang khóa học: thanh cuộn, nút cuối trang, máy tính lot ---------- */
  var endCta = $("#end-cta-actions");
  if (endCta) {
    endCta.innerHTML = '<a class="btn btn-gold" href="mo-phong.html">' + ICONS.trail + " Vào phòng mô phỏng</a>" +
      ready.slice(0, 2).map(function (c) { return openTag(c, "btn btn-ghost") + icon(c.type) + " " + esc(c.label) + closeTag(c); }).join("") +
      '<a class="btn btn-ghost" href="index.html#cong-dong">Vào cộng đồng</a>';
  }
  var bar = $("#progress");
  if (bar) {
    var onScroll = function () {
      var h = document.documentElement;
      bar.style.width = Math.min(100, h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
  var calc = $("#calc");
  if (calc) {
    var f = function (id) { return parseFloat($("#" + id).value) || 0; };
    var fmt = function (n, d) { return n.toLocaleString("vi-VN", { maximumFractionDigits: d, minimumFractionDigits: d }); };
    var run = function () {
      var money = f("c-balance") * f("c-risk") / 100, sl = f("c-sl"), pv = f("c-pv");
      var lot = (sl > 0 && pv > 0) ? Math.floor(money / (sl * pv) * 100 + 1e-9) / 100 : 0;
      $("#o-money").textContent = "$" + fmt(money, 2);
      $("#o-lot").textContent = fmt(lot, 2) + " lot";
      $("#o-tp").textContent = fmt(sl * 2, 0) + " pip";
    };
    calc.addEventListener("input", run);
    run();
  }
})();
