(function () {
  "use strict";
  var T = window.TRIP;

  var PAGES = [
    { id: "overview",  label: "總覽", icon: "🏝️" },
    { id: "days",      label: "行程", icon: "🗓️" },
    { id: "map",       label: "地圖", icon: "🗺️" },
    { id: "transport", label: "交通", icon: "✈️" },
    { id: "stay",      label: "住宿", icon: "🏨" },
    { id: "budget",    label: "預算", icon: "💴" },
    { id: "checklist", label: "清單", icon: "✅" }
  ];
  var TYPE_ICON = { spot: "📍", food: "🍜", shop: "🛍️", stay: "🏨", move: "🚗" };
  var WEEK = ["日", "一", "二", "三", "四", "五", "六"];

  // ---------- helpers ----------
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function parseDate(s) {
    if (!s) return null;
    var p = s.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }
  function dayDate(i) {
    var d = parseDate(T.start);
    if (!d) return null;
    d.setDate(d.getDate() + i);
    return d;
  }
  function fmtDate(d) {
    return d ? (d.getMonth() + 1) + "/" + d.getDate() + "（" + WEEK[d.getDay()] + "）" : "";
  }
  function money(n) {
    if (n == null || n === "") return "—";
    return (T.currency === "JPY" ? "¥" : "$") + Number(n).toLocaleString("zh-TW");
  }
  function gmap(p) {
    // 用名稱搜尋（q 為日文名）比座標準確；沒有名稱才用座標
    var q = p.q || p.name || (p.lat + "," + p.lng);
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  }
  function placeOf(id) { return id && T.places[id]; }
  function sum(arr, key) {
    return arr.reduce(function (a, b) { return a + (Number(b[key]) || 0); }, 0);
  }
  function hasValue(arr, key) {
    return arr.some(function (b) { return b[key] != null && b[key] !== ""; });
  }

  // ---------- nav ----------
  function buildNav() {
    document.getElementById("trip-title").textContent = T.title;
    document.getElementById("trip-sub").textContent = T.subtitle || "";
    document.title = T.title;
    var html = PAGES.map(function (p) {
      return '<a href="#' + p.id + '" data-page="' + p.id + '"><span>' + p.icon + "</span>" + p.label + "</a>";
    }).join("");
    document.getElementById("bottombar").innerHTML = html;
    document.getElementById("tabs").innerHTML = PAGES.map(function (p) {
      return '<a href="#' + p.id + '" data-page="' + p.id + '">' + p.label + "</a>";
    }).join("");
  }
  function setActive(id) {
    document.querySelectorAll("[data-page]").forEach(function (a) {
      if (a.getAttribute("data-page") === id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  // ---------- pages ----------
  var render = {};

  render.overview = function () {
    var start = parseDate(T.start), end = parseDate(T.end);
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var count = "";
    if (start) {
      var diff = Math.round((start - today) / 86400000);
      if (diff > 0) count = '<div class="count tnum">' + diff + "<small>天後出發</small></div>";
      else if (end && today <= end) count = '<div class="count">旅途中 🌴</div>';
      else count = '<div class="count">已回國 ✨</div>';
    }
    var total = sum(T.budget, "planned");
    var html = "";
    if (T.notice) html += '<div class="notice">💡 ' + esc(T.notice) + "</div>";
    html += '<section class="hero"><h2>' + esc(T.title) + '</h2><div class="dates">' +
      fmtDate(start) + " – " + fmtDate(end) + "</div>" + count + "</section>";
    html += '<div class="stats">' +
      stat("天數", T.days.length + " 天") +
      stat("人數", T.people + " 人") +
      stat("預算", money(total)) +
      stat("每人", money(T.people ? Math.round(total / T.people) : total)) +
      "</div>";
    html += '<div class="grid two"><section class="card"><h2>每日概要</h2>' +
      T.days.map(function (d, i) {
        return '<a class="day-link" href="#days/' + (i + 1) + '"><div class="day-badge">D' + (i + 1) + "</div><div><strong>" +
          esc(d.title) + '</strong><div class="muted" style="font-size:13px">' + fmtDate(dayDate(i)) + " · " + esc(d.area) + "</div></div></a>";
      }).join("") + "</section>";
    html += '<section class="card"><h2>小提醒</h2><ul class="plain">' +
      (T.tips || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></section></div>";
    return html;
  };
  function stat(label, value) {
    return '<div class="stat"><div class="label">' + label + '</div><div class="value tnum">' + value + "</div></div>";
  }

  render.days = function (arg) {
    var sel = Math.min(Math.max(parseInt(arg, 10) || 1, 1), T.days.length);
    var html = '<h2 class="page-title">每日行程</h2><div class="chips" role="group" aria-label="選擇日期">' +
      T.days.map(function (d, i) {
        return '<a class="chip" href="#days/' + (i + 1) + '" aria-pressed="' + (i + 1 === sel) + '">Day ' + (i + 1) +
          " · " + fmtDate(dayDate(i)) + "</a>";
      }).join("") + "</div>";
    var d = T.days[sel - 1], i = sel - 1;
    html += '<section class="card"><div class="day-head"><h2>Day ' + sel + "　" + esc(d.title) + "</h2>" +
      '<span class="tag">' + esc(d.area) + "</span></div><div class=\"muted\">" + fmtDate(dayDate(i)) + "</div>" +
      '<ol class="timeline">' + d.items.map(function (it) {
        var p = placeOf(it.place);
        return '<li><div class="time tnum">' + esc(it.time) + '</div><div class="dot"></div><div>' +
          '<div class="name">' + (TYPE_ICON[it.type] || "📍") + " " + esc(it.name) +
          (p ? '<a class="nav" href="' + gmap(p) + '" target="_blank" rel="noopener">導航 ↗</a>' : "") + "</div>" +
          (it.note ? '<div class="note">' + esc(it.note) + "</div>" : "") + "</div></li>";
      }).join("") + "</ol>" +
      (d.stay ? '<div class="stay-line">🏨 住宿：' + esc(d.stay) + "</div>" : "") +
      '<div style="margin-top:12px"><a href="#map/' + sel + '">在地圖上看今天 →</a></div></section>';
    return html;
  };

  var mapObj = null;
  render.map = function (arg) {
    var sel = parseInt(arg, 10) || 0;
    var html = '<h2 class="page-title">地圖</h2><div class="chips" role="group" aria-label="篩選日期">' +
      '<a class="chip" href="#map" aria-pressed="' + (sel === 0) + '">全部</a>' +
      T.days.map(function (d, i) {
        return '<a class="chip" href="#map/' + (i + 1) + '" aria-pressed="' + (i + 1 === sel) + '">Day ' + (i + 1) + "</a>";
      }).join("") + '</div><div id="map"></div>';
    return { html: html, after: function () { drawMap(sel); } };
  };
  function drawMap(sel) {
    if (mapObj) { mapObj.remove(); mapObj = null; }
    if (!window.L) {
      document.getElementById("map").innerHTML = '<p style="padding:16px">地圖載入失敗，請檢查網路。</p>';
      return;
    }
    mapObj = L.map("map", { scrollWheelZoom: true });
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18, attribution: "&copy; OpenStreetMap"
    }).addTo(mapObj);
    var seen = {}, pts = [];
    T.days.forEach(function (d, i) {
      if (sel && sel !== i + 1) return;
      d.items.forEach(function (it) {
        var p = placeOf(it.place);
        if (!p) return;
        var key = it.place;
        if (!seen[key]) {
          seen[key] = { p: p, days: [], lines: [] };
          pts.push(seen[key]);
        }
        if (seen[key].days.indexOf(i + 1) < 0) seen[key].days.push(i + 1);
        seen[key].lines.push("Day " + (i + 1) + " " + esc(it.time) + " " + esc(it.name));
      });
    });
    var latlngs = pts.map(function (o) {
      var icon = L.divIcon({ className: "", html: '<div class="pin">' + o.days.join(",") + "</div>", iconSize: [28, 28], iconAnchor: [14, 14] });
      L.marker([o.p.lat, o.p.lng], { icon: icon, title: o.p.name }).addTo(mapObj)
        .bindPopup("<strong>" + esc(o.p.name) + "</strong><br>" + o.lines.join("<br>") +
          '<br><a href="' + gmap(o.p) + '" target="_blank" rel="noopener">Google 地圖導航 ↗</a>');
      return [o.p.lat, o.p.lng];
    });
    if (latlngs.length) mapObj.fitBounds(latlngs, { padding: [40, 40], maxZoom: 13 });
    else mapObj.setView([26.4, 127.8], 9);
  }

  render.transport = function () {
    var c = T.car || {};
    var html = '<h2 class="page-title">交通</h2><div class="grid"><section class="card"><h2>✈️ 機票</h2><div class="table-wrap"><table>' +
      '<thead><tr><th>航段</th><th>航空公司</th><th>航班</th><th>路線</th><th>出發</th><th>抵達</th><th class="num">價格</th></tr></thead><tbody>' +
      T.flights.map(function (f) {
        return "<tr><td>" + esc(f.leg) + "</td><td>" + esc(f.airline) + "</td><td>" + esc(f.flight || "—") + "</td><td>" +
          esc(f.from) + " → " + esc(f.to) + '</td><td class="tnum">' + esc(f.depart || "—") + '</td><td class="tnum">' +
          esc(f.arrive || "—") + '</td><td class="num tnum">' + money(f.price) + "</td></tr>";
      }).join("") + "</tbody></table></div></section>";
    html += '<div class="grid two"><section class="card"><h2>🚗 租車</h2><dl class="kv">' +
      "<dt>租車公司</dt><dd>" + esc(c.company || "—") + "</dd>" +
      "<dt>取車</dt><dd>" + esc(c.pickup || "—") + "</dd>" +
      "<dt>還車</dt><dd>" + esc(c.dropoff || "—") + "</dd>" +
      "<dt>車型</dt><dd>" + esc(c.model || "—") + "</dd>" +
      "<dt>價格</dt><dd>" + money(c.price) + "</dd></dl>" +
      ((c.notes || []).length ? '<ul class="plain" style="margin-top:10px">' + c.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>" : "") +
      "</section>";
    html += '<section class="card"><h2>🚝 其他交通</h2><ul class="plain">' +
      (T.transportNotes || []).map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul></section></div></div>";
    return html;
  };

  render.stay = function () {
    return '<h2 class="page-title">住宿</h2><div class="grid two">' + T.stays.map(function (s) {
      var p = placeOf(s.place);
      return '<section class="card"><div class="day-head"><h2>' + esc(s.name) + '</h2><span class="tag">' + esc(s.nights) + "</span></div>" +
        '<dl class="kv"><dt>區域</dt><dd>' + esc(s.area || "—") + "</dd><dt>價格</dt><dd>" + money(s.price) + "</dd>" +
        "<dt>入住</dt><dd>" + esc(s.checkin || "—") + "</dd><dt>退房</dt><dd>" + esc(s.checkout || "—") + "</dd></dl>" +
        (p ? '<div style="margin-top:10px"><a href="' + gmap(p) + '" target="_blank" rel="noopener">導航 ↗</a></div>' : "") +
        "</section>";
    }).join("") + "</div>";
  };

  render.budget = function () {
    var total = sum(T.budget, "planned");
    var showActual = hasValue(T.budget, "actual");
    var max = Math.max.apply(null, T.budget.map(function (b) { return Number(b.planned) || 0; }).concat([1]));
    var html = '<h2 class="page-title">預算</h2><div class="stats">' +
      stat("預估總額", money(total)) +
      stat("每人預估", money(T.people ? Math.round(total / T.people) : total)) +
      (showActual ? stat("目前實際花費", money(sum(T.budget, "actual"))) : "") + "</div>";
    html += '<section class="card"><h2>各項預估</h2><div class="bars" role="img" aria-label="各項預估花費長條圖">' +
      T.budget.map(function (b) {
        var pct = ((Number(b.planned) || 0) / max) * 100;
        var share = total ? Math.round((b.planned / total) * 100) : 0;
        return '<div class="bar-row" title="' + esc(b.item) + "：" + money(b.planned) + "（占 " + share + '%）"><span>' + esc(b.item) +
          '</span><div class="bar-track"><div class="bar-fill" style="width:' + pct.toFixed(1) + '%"></div></div><span class="val">' +
          money(b.planned) + "</span></div>";
      }).join("") + "</div></section>";
    html += '<section class="card" style="margin-top:16px"><h2>明細</h2><div class="table-wrap"><table><thead><tr><th>項目</th><th class="num">預估</th><th class="num">占比</th><th class="num">實際</th></tr></thead><tbody>' +
      T.budget.map(function (b) {
        return "<tr><td>" + esc(b.item) + '</td><td class="num tnum">' + money(b.planned) + '</td><td class="num tnum">' +
          (total ? Math.round((b.planned / total) * 100) : 0) + '%</td><td class="num tnum">' + money(b.actual) + "</td></tr>";
      }).join("") + '<tr><td><strong>合計</strong></td><td class="num tnum"><strong>' + money(total) + '</strong></td><td class="num">100%</td><td class="num tnum"><strong>' +
      (showActual ? money(sum(T.budget, "actual")) : "—") + "</strong></td></tr></tbody></table></div></section>";
    return html;
  };

  var STORE = "okinawa-checklist";
  function loadChecks() {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; }
  }
  render.checklist = function () {
    var state = loadChecks();
    var all = 0, done = 0;
    var groups = T.checklist.map(function (g) {
      return '<div class="check-group"><h3>' + esc(g.group) + "</h3>" + g.items.map(function (it) {
        var key = g.group + "/" + it, on = !!state[key];
        all++; if (on) done++;
        return '<label class="check-item' + (on ? " done" : "") + '"><input type="checkbox" data-key="' + esc(key) + '"' +
          (on ? " checked" : "") + "><span>" + esc(it) + "</span></label>";
      }).join("") + "</div>";
    }).join("");
    var pct = all ? Math.round((done / all) * 100) : 0;
    var html = '<h2 class="page-title">行前清單</h2><section class="card"><div class="muted tnum">已完成 ' + done + " / " + all +
      '</div><div class="progress"><div style="width:' + pct + '%"></div></div>' +
      '<p class="muted" style="font-size:12px;margin:0 0 8px">勾選狀態只存在這台裝置的瀏覽器裡。</p>' + groups + "</section>";
    return {
      html: html, after: function () {
        document.querySelectorAll(".check-item input").forEach(function (box) {
          box.addEventListener("change", function () {
            var s = loadChecks();
            if (box.checked) s[box.dataset.key] = true; else delete s[box.dataset.key];
            localStorage.setItem(STORE, JSON.stringify(s));
            route();
          });
        });
      }
    };
  };

  // ---------- router ----------
  function route() {
    var hash = (location.hash || "#overview").slice(1).split("/");
    var id = render[hash[0]] ? hash[0] : "overview";
    if (mapObj && id !== "map") { mapObj.remove(); mapObj = null; }
    var out = render[id](hash[1]);
    var view = document.getElementById("view");
    view.innerHTML = typeof out === "string" ? out : out.html;
    if (out.after) out.after();
    setActive(id);
  }

  buildNav();
  window.addEventListener("hashchange", function () { route(); window.scrollTo(0, 0); });
  route();
})();
