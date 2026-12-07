(function () {
  "use strict";
  var W = window.WEDDING;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  // Luôn chạy hiệu ứng & tự cuộn, kể cả khi máy khách tắt hiệu ứng động của hệ điều hành
  var reduceMotion = false;

  /* ---------- Tham số trên link: ?nha=trai|gai & ?to=Tên khách ---------- */
  var params = new URLSearchParams(location.search);
  var sideParam = (params.get("nha") || "").toLowerCase();
  var lockedSide = W.sides[sideParam] ? sideParam : null;
  var side = lockedSide || W.defaultSide;
  var guest = (params.get("to") || params.get("khach") || "").trim().slice(0, 80);
  // ?gio=17:00 → giờ của "Bữa tiệc chung vui" riêng cho link này
  var partyTime = (params.get("gio") || "").trim().slice(0, 20);

  if (guest) {
    var og = $("#opGuest");
    og.textContent = "Thân mời: " + guest;
    og.hidden = false;
    var gl = $("#guestLine");
    gl.innerHTML = "Thân mời<br><b></b>";
    gl.querySelector("b").textContent = guest;
    gl.hidden = false;
    var nameInput = $('#rsvpForm [name="name"]');
    if (nameInput) nameInput.value = guest;
  }
  if (lockedSide) {
    $("#sideTabs").hidden = true;
    document.title = W.sides[side].ceremony.charAt(0) + W.sides[side].ceremony.slice(1).toLowerCase() +
      " · Quang Hưng & Trà My";
  }

  /* ---------- Máy Save the Date ---------- */
  var ITEM = 40; // chiều cao một ô (px) – khớp với CSS
  var reels = $$(".reel");
  var fillers = ["♥", "♡", "01", "12", "♥", "LOVE", "♡", "26", "♥", "07"];
  reels.forEach(function (reel, k) {
    var strip = reel.querySelector(".strip");
    var html = "";
    var n = 22 + k * 6;
    for (var i = 0; i < n; i++) {
      var v = i < 3 ? "♥" : fillers[(i * 7 + k * 3) % fillers.length];
      html += '<span class="' + (v.length > 2 ? "w" : "") + '">' + v + "</span>";
    }
    html += '<span class="final">' + reel.dataset.final + '</span><span>♥</span>';
    strip.innerHTML = html;
    reel._target = n; // chỉ số ô đích
    strip.style.transform = "translateY(" + (-(1 * ITEM - ITEM)) + "px)";
  });

  var spun = false;
  function pullLever() {
    if (spun) return;
    spun = true;
    $("#lever").classList.add("pulled");
    $("#opHint").textContent = "♥ ♥ ♥";
    setTimeout(function () { $("#lever").classList.remove("pulled"); }, 650);
    reels.forEach(function (reel, k) {
      var strip = reel.querySelector(".strip");
      var dur = reduceMotion ? 0.2 : 1.6 + k * 0.55;
      strip.style.transition = "transform " + dur + "s cubic-bezier(.15,.75,.25,1.04)";
      strip.style.transform = "translateY(" + (-(reel._target * ITEM - ITEM)) + "px)";
    });
    var total = reduceMotion ? 300 : (1.6 + 2 * 0.55) * 1000 + 250;
    setTimeout(function () {
      $("#machine").classList.add("won");
      $("#opHint").hidden = true;
      var b = $("#btnOpen");
      b.hidden = false;
      requestAnimationFrame(function () { b.classList.add("show"); });
    }, total);
  }

  // Gạt cần: bấm hoặc kéo xuống
  (function () {
    var lever = $("#lever"), startY = null;
    lever.addEventListener("click", pullLever);
    lever.addEventListener("pointerdown", function (e) { startY = e.clientY; });
    window.addEventListener("pointerup", function (e) {
      if (startY !== null && e.clientY - startY > 20) pullLever();
      startY = null;
    });
    $("#machine").addEventListener("click", function (e) {
      if (!e.target.closest("#lever")) pullLever();
    });
  })();

  $("#btnOpen").addEventListener("click", openCard);

  function openCard() {
    var op = $("#opener");
    op.classList.add("leaving");
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);
    setTimeout(function () { op.remove(); }, 900);
    $("#fab").hidden = false;
    playMusic();
    startPetals();
    if (W.autoScroll !== false && !reduceMotion) setTimeout(autoScrollStart, 2500);
  }

  /* ---------- Tự động cuộn ---------- */
  var AS = { on: false, paused: false, y: 0, last: 0, timer: null, speed: W.autoScrollSpeed || 38 };
  var asBtn = $("#btnScroll");
  function asSetBtn() {
    asBtn.classList.toggle("active", AS.on);
    asBtn.setAttribute("aria-label", AS.on ? "Tắt tự cuộn" : "Bật tự cuộn");
    asBtn.textContent = AS.on ? "❚❚" : "▼";
  }
  function autoScrollStart() {
    AS.on = true; AS.paused = false; AS.y = window.scrollY; AS.last = 0;
    asSetBtn();
    requestAnimationFrame(asStep);
  }
  function autoScrollStop() { AS.on = false; clearTimeout(AS.timer); asSetBtn(); }
  function asStep(t) {
    if (!AS.on) return;
    if (!AS.paused && lb.hidden && !document.hidden) {
      var dt = AS.last ? Math.min(100, t - AS.last) : 16;
      var max = document.documentElement.scrollHeight - innerHeight;
      if (Math.abs(window.scrollY - AS.y) > 2) AS.y = window.scrollY; // khách đã tự cuộn
      AS.y = Math.min(max, AS.y + AS.speed * dt / 1000);
      var de = document.documentElement;
      de.style.scrollBehavior = "auto";
      window.scrollTo(0, AS.y);
      de.style.scrollBehavior = "";
      if (AS.y >= max - 1) { autoScrollStop(); return; }
    }
    AS.last = t;
    requestAnimationFrame(asStep);
  }
  function asUserPause(e) {
    if (!AS.on || (e && e.target && e.target.closest && e.target.closest(".fab"))) return;
    AS.paused = true;
    clearTimeout(AS.timer);
    AS.timer = setTimeout(function () { AS.y = window.scrollY; AS.paused = false; }, 5000);
  }
  ["wheel", "touchstart", "touchmove", "keydown", "mousedown"].forEach(function (ev) {
    window.addEventListener(ev, asUserPause, { passive: true });
  });
  asBtn.addEventListener("click", function () { AS.on ? autoScrollStop() : autoScrollStart(); });

  /* ---------- Nhạc nền ---------- */
  var audio = $("#bgm"), musicBtn = $("#btnMusic");
  if (W.music) {
    audio.src = W.music;
    audio.volume = 0.7;
    audio.preload = "auto";
    musicBtn.hidden = false;
    audio.addEventListener("error", function () { musicBtn.hidden = true; });
  }
  function playMusic() {
    if (!W.music) return;
    var p = audio.play();
    musicBtn.classList.add("playing");
    if (p && p.catch) p.catch(function () { musicBtn.classList.remove("playing"); });
  }
  musicBtn.addEventListener("click", function () {
    if (audio.paused) { audio.play(); musicBtn.classList.add("playing"); }
    else { audio.pause(); musicBtn.classList.remove("playing"); }
  });

  /* ---------- Đếm ngược ---------- */
  var cd = $("[data-countdown]");
  function tick() {
    var target = new Date(W.sides[side].countdownTo).getTime();
    var diff = Math.max(0, target - Date.now());
    var d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24,
        m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
    $("[data-d]", cd).textContent = d;
    $("[data-h]", cd).textContent = h;
    $("[data-m]", cd).textContent = m;
    $("[data-s]", cd).textContent = s;
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- Sự kiện ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function renderEvents() {
    var S = W.sides[side];
    var map = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.address);
    $("#eventList").innerHTML = S.events.map(function (ev) {
      var time = partyTime && /TIỆC/.test(ev.title) ? partyTime : ev.time;
      return '<article class="ev-card reveal in">' +
        "<h3>" + esc(ev.title) + "</h3>" +
        '<p class="ev-week">ĐƯỢC TỔ CHỨC VÀO ' + esc(ev.weekday) + "</p>" +
        '<div class="ev-date">' +
          (time ? '<span class="ev-time">' + esc(time) + "</span>" : "") +
          "<span>" + esc(ev.date) + "</span></div>" +
        '<p class="ev-lunar">(' + esc(ev.lunar) + ")</p>" +
        "<h4>" + esc(S.place) + "</h4>" +
        '<p class="ev-addr">' + esc(S.address) + "</p>" +
        '<a class="btn-map" target="_blank" rel="noopener" href="' + map + '">XEM CHỈ ĐƯỜNG</a>' +
        "</article>";
    }).join("");
    $$("#sideTabs button").forEach(function (b) {
      var on = b.dataset.side === side;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on);
    });
    var hidden = $('#rsvpForm [name="side"]');
    if (hidden) hidden.value = side;
    tick();
  }
  $$("#sideTabs button").forEach(function (b) {
    b.addEventListener("click", function () { side = b.dataset.side; renderEvents(); });
  });
  renderEvents();

  /* ---------- Lịch tháng 1/2027 ---------- */
  (function () {
    var g = $("#calGrid"), html = "";
    ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].forEach(function (d, i) {
      html += '<b class="' + (i === 6 ? "sun" : "") + '">' + d + "</b>";
    });
    var first = new Date(2027, 0, 1).getDay();         // 5 = thứ Sáu
    var blanks = (first + 6) % 7;                      // tuần bắt đầu thứ Hai
    for (var i = 0; i < blanks; i++) html += "<span></span>";
    for (var d = 1; d <= 31; d++) {
      var dow = (blanks + d - 1) % 7;
      var cls = (d === 1 || d === 2) ? "heart" : (dow === 6 ? "sun" : "");
      html += '<span class="' + cls + '">' + d + "</span>";
    }
    g.innerHTML = html;
  })();

  /* ---------- Album + xem ảnh lớn ---------- */
  var gallery = $("#gallery");
  var WIDE = ["duc_0070", "duc_0168", "duc_0185", "duc_0221", "duc_0395", "duc_0435", "duc_0560", "duc_0669"]; // ảnh ngang
  gallery.innerHTML = W.album.map(function (n, i) {
    return '<button class="g-item reveal' + (WIDE.indexOf(n) > -1 ? ' wide' : '') + '" data-i="' + i + '"><img src="assets/thumbs/' + n +
      '.jpg" alt="Ảnh cưới ' + (i + 1) + '" loading="lazy"></button>';
  }).join("");

  var lb = $("#lightbox"), lbImg = $("img", lb), lbList = [], lbIdx = 0;
  function lbShow(list, i) {
    lbList = list; lbIdx = (i + list.length) % list.length;
    lbImg.src = list[lbIdx];
    lb.classList.toggle("single", list.length < 2);
    lb.hidden = false;
    document.body.classList.add("noscroll");
  }
  function lbClose() { lb.hidden = true; lbImg.src = ""; document.body.classList.remove("noscroll"); }
  gallery.addEventListener("click", function (e) {
    var b = e.target.closest(".g-item");
    if (!b) return;
    lbShow(W.album.map(function (n) { return "assets/photos/" + n + ".jpg"; }), +b.dataset.i);
  });
  $$(".qr-cover").forEach(function (btn) {
    btn.addEventListener("click", function () { btn.parentNode.classList.add("open"); });
  });
  $$("[data-zoom]").forEach(function (img) {
    img.addEventListener("click", function () { lbShow([img.src], 0); });
  });
  $(".lb-close", lb).addEventListener("click", lbClose);
  $(".lb-prev", lb).addEventListener("click", function () { lbShow(lbList, lbIdx - 1); });
  $(".lb-next", lb).addEventListener("click", function () { lbShow(lbList, lbIdx + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) lbClose(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowLeft") lbShow(lbList, lbIdx - 1);
    if (e.key === "ArrowRight") lbShow(lbList, lbIdx + 1);
  });
  (function () { // vuốt trái/phải
    var x0 = null;
    lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50 && lbList.length > 1) lbShow(lbList, lbIdx + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  })();

  /* ---------- Sao chép số tài khoản ---------- */
  $$("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var txt = b.dataset.copy, small = $("small", b);
      var done = function () {
        small.textContent = "Đã chép ✓";
        setTimeout(function () { small.textContent = "Sao chép"; }, 1800);
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done);
      else {
        var t = document.createElement("textarea");
        t.value = txt; document.body.appendChild(t); t.select();
        try { document.execCommand("copy"); } catch (err) {}
        t.remove(); done();
      }
    });
  });

  /* ---------- Xác nhận tham dự ---------- */
  var form = $("#rsvpForm"), msg = $("#rsvpMsg");
  form.addEventListener("change", function () {
    $("#countWrap").hidden = form.attend.value === "no";
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var data = {
      name: form.elements["name"].value.trim(),
      attend: form.attend.value,
      count: form.attend.value === "yes" ? form.count.value : "0",
      wish: form.wish.value.trim(),
      side: form.side.value,
      time: new Date().toISOString()
    };
    if (!data.name) { form.elements["name"].focus(); return; }
    try { localStorage.setItem("rsvp-hung-my", JSON.stringify(data)); } catch (err) {}
    var btn = $("button[type=submit]", form);
    btn.disabled = true;
    var finish = function () {
      msg.hidden = false;
      msg.textContent = data.attend === "yes"
        ? "Cảm ơn " + data.name + "! Gia đình rất hân hạnh được đón tiếp bạn ♥"
        : "Cảm ơn " + data.name + " đã gửi lời chúc! Rất tiếc vì bạn không thể đến ♥";
      btn.disabled = false;
    };
    if (data.wish) addWish({ name: data.name, wish: data.wish, time: "Vừa xong" }, true);
    if (W.rsvpEndpoint) {
      var fd = new FormData();
      Object.keys(data).forEach(function (k) { fd.append(k, data[k]); });
      fetch(W.rsvpEndpoint, { method: "POST", body: fd, mode: "no-cors" }).then(finish, finish);
    } else finish();
  });

  /* ---------- Sổ lời chúc (đọc từ Google Sheet) ---------- */
  function addWish(w, isNew) {
    var list = $("#wishList");
    var el = document.createElement("figure");
    el.className = "wish" + (isNew ? " new" : "");
    el.innerHTML = "<b></b><p></p><small></small>";
    el.querySelector("b").textContent = w.name || "Khách mời";
    el.querySelector("p").textContent = w.wish;
    el.querySelector("small").textContent = w.time || "";
    if (isNew) { list.insertBefore(el, list.firstChild); list.scrollTop = 0; }
    else list.appendChild(el);
    $("#wishes").hidden = false;
  }
  if (W.rsvpEndpoint && window.fetch) {
    fetch(W.rsvpEndpoint + "?t=" + Date.now())
      .then(function (r) { return r.json(); })
      .then(function (d) { (d.wishes || []).forEach(function (w) { addWish(w, false); }); })
      .catch(function () {});
  }

  /* ---------- Hiện dần khi cuộn ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    $$(".reveal:not(.in)").forEach(function (el) { io.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Cánh hoa rơi ---------- */
  function startPetals() {
    if (reduceMotion) return;
    var c = $("#petals"), ctx = c.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1);
    var P = [], w, h;
    function size() { w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr; }
    size(); addEventListener("resize", size);
    for (var i = 0; i < 16; i++) P.push(newP(true));
    function newP(any) {
      return {
        x: Math.random() * w, y: any ? Math.random() * h : -20 * dpr,
        r: (5 + Math.random() * 6) * dpr, vy: (0.35 + Math.random() * 0.6) * dpr,
        sw: Math.random() * 6.28, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.03,
        a: 0.35 + Math.random() * 0.4, heart: Math.random() < 0.35
      };
    }
    function draw(p) {
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = p.a;
      ctx.fillStyle = p.heart ? "#b3123c" : "#e9a3b0";
      ctx.beginPath();
      if (p.heart) {
        var s = p.r / 2;
        ctx.moveTo(0, s * 0.6);
        ctx.bezierCurveTo(-s * 2, -s * 0.8, -s * 0.6, -s * 2, 0, -s * 0.7);
        ctx.bezierCurveTo(s * 0.6, -s * 2, s * 2, -s * 0.8, 0, s * 0.6);
      } else ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, 6.28);
      ctx.fill(); ctx.restore();
    }
    (function loop() {
      if (!document.hidden) {
        ctx.clearRect(0, 0, w, h);
        P.forEach(function (p, i) {
          p.y += p.vy; p.sw += 0.02; p.x += Math.sin(p.sw) * 0.5 * dpr; p.rot += p.vr;
          if (p.y > h + 20) P[i] = newP(false);
          draw(p);
        });
      }
      requestAnimationFrame(loop);
    })();
  }
})();
