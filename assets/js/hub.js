/* ═══════════════════════════════════════════════════════════════
   Levenspiel Family Pass — hub behaviour
   • One Question Sunday: loads data/questions.json, shows this week
   • copy buttons (question / share text for KakaoTalk & SMS)
   • past questions list
   • gift-guide occasion filter (gift page)
   • honest-review book chooser (review page)
   No tracking, no cookies, no personal data collected.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  /* ---------- copy helper ---------- */
  function fallbackCopy(text, done, fail) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (ok) { done(); } else { fail(); }
    } catch (e) {
      document.body.removeChild(ta);
      fail();
    }
  }

  function copyText(text, done, fail) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () {
        fallbackCopy(text, done, fail || function () { window.prompt("Copy this text:", text); });
      });
    } else {
      fallbackCopy(text, done, fail || function () { window.prompt("Copy this text:", text); });
    }
  }

  function flashButton(btn, label) {
    var old = btn.getAttribute("data-label") || btn.textContent;
    btn.setAttribute("data-label", old);
    btn.textContent = label;
    window.clearTimeout(btn._t);
    btn._t = window.setTimeout(function () { btn.textContent = old; }, 1700);
  }

  /* ---------- dates (Korea Standard Time) ---------- */
  function isoTodayKST() {
    try {
      return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit"
      }).format(new Date());
    } catch (e) {
      var d = new Date(Date.now() + 9 * 3600 * 1000);
      return d.toISOString().slice(0, 10);
    }
  }
  function addDaysISO(iso, delta) {
    var p = iso.split("-");
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    d.setUTCDate(d.getUTCDate() + delta);
    return d.toISOString().slice(0, 10);
  }
  function sundayOfWeekISO(iso) {
    var p = iso.split("-");
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    return addDaysISO(iso, -d.getUTCDay());
  }
  function fmtWeek(iso) {
    var p = iso.split("-");
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return months[d.getUTCMonth()] + " " + d.getUTCDate() + ", " + d.getUTCFullYear();
  }

  /* ---------- One Question Sunday ---------- */
  function initOneQuestionSunday() {
    var root = document.getElementById("one-question-sunday");
    if (!root) return;

    var qEl = document.getElementById("oq-question");
    var fEl = document.getElementById("oq-follow");
    var wEl = document.getElementById("oq-week");
    var tEl = document.getElementById("oq-theme");
    var statusEl = document.getElementById("oq-status");
    var copyBtn = document.getElementById("oq-copy");
    var shareBtn = document.getElementById("oq-share");
    var pastWrap = document.getElementById("oq-past");
    var listEl = document.getElementById("oq-list");
    var countEl = document.getElementById("oq-past-count");

    var state = { questions: [], current: null, siteUrl: "https://levenspiel-esp.vercel.app/", title: "One Question Sunday" };

    function assumeWeek() {
      return sundayOfWeekISO(isoTodayKST());
    }

    function setStatus(msg) {
      if (!statusEl) return;
      statusEl.textContent = msg;
      window.clearTimeout(statusEl._t);
      statusEl._t = window.setTimeout(function () { statusEl.textContent = ""; }, 2600);
    }

    function shareTextFor(q) {
      var url = state.siteUrl.replace(/\/+$/, "") + "/#sunday";
      return "One Question Sunday — week of " + fmtWeek(q.week) + "\n\n" +
        "\u201C" + q.question + "\u201D\n\n" +
        (q.follow_up ? "Follow-up: " + q.follow_up + "\n\n" : "") +
        "One free family question every Sunday, from Levenspiel ESP:\n" + url;
    }

    function renderCurrent(q) {
      state.current = q;
      if (!q) return;
      if (wEl) wEl.textContent = "Week of " + fmtWeek(q.week) + (q.week === assumeWeek() ? " · this week" : "");
      if (tEl) tEl.textContent = q.theme || "Family";
      if (qEl) qEl.textContent = q.question;
      if (fEl) {
        fEl.textContent = "";
        if (q.follow_up) {
          var strong = document.createElement("strong");
          strong.textContent = "Follow-up";
          fEl.appendChild(strong);
          fEl.appendChild(document.createTextNode(q.follow_up));
        } else {
          fEl.hidden = true;
        }
      }
      document.title = "One Question Sunday: " + q.question + " — Levenspiel Family Pass";
    }

    function renderPast() {
      if (!listEl) return;
      listEl.textContent = "";
      var today = assumeWeek();
      var qs = state.questions
        .filter(function (q) { return q.week <= today; })
        .sort(function (a, b) { return a.week < b.week ? 1 : -1; });
      if (countEl) countEl.textContent = String(qs.length);
      qs.forEach(function (q) {
        var li = document.createElement("li");
        li.className = "oq-item" + (state.current && q.week === state.current.week ? " is-current" : "");

        var d = document.createElement("span");
        d.className = "d";
        d.textContent = fmtWeek(q.week);

        var t = document.createElement("span");
        t.className = "t";
        t.textContent = q.question;
        if (q.follow_up) {
          var s = document.createElement("small");
          s.textContent = "Follow-up: " + q.follow_up;
          t.appendChild(s);
        }

        var b = document.createElement("button");
        b.type = "button";
        b.textContent = "Copy";
        b.setAttribute("aria-label", "Copy question for the week of " + fmtWeek(q.week));
        b.addEventListener("click", function () {
          copyText(q.question + (q.follow_up ? "  (" + q.follow_up + ")" : ""), function () {
            flashButton(b, "Copied \u2713");
            setStatus("Past question copied.");
          });
        });

        li.appendChild(d);
        li.appendChild(t);
        li.appendChild(b);
        listEl.appendChild(li);
      });
      if (pastWrap) pastWrap.hidden = qs.length === 0;
    }

    function pickFor(weekIso) {
      var sorted = state.questions.slice().sort(function (a, b) { return a.week < b.week ? -1 : 1; });
      var pick = null;
      for (var i = 0; i < sorted.length; i++) {
        if (sorted[i].week <= weekIso) pick = sorted[i];
      }
      return pick || sorted[0] || null;
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (!state.current) return;
        var q = state.current;
        copyText(q.question + (q.follow_up ? "\n" + q.follow_up : ""), function () {
          flashButton(copyBtn, "Copied \u2713");
          setStatus("Question copied to your clipboard.");
        });
      });
    }
    if (shareBtn) {
      shareBtn.addEventListener("click", function () {
        if (!state.current) return;
        copyText(shareTextFor(state.current), function () {
          flashButton(shareBtn, "Share text copied \u2713");
          setStatus("Share text copied — paste it into KakaoTalk, SMS, or email.");
        });
      });
    }

    var src = root.getAttribute("data-src") || "../data/questions.json";
    fetch(src, { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (data) {
        state.questions = (data.questions || []).filter(function (q) { return q && q.week && q.question; });
        state.siteUrl = data.site_url || state.siteUrl;
        state.title = data.title || state.title;

        var params = new URLSearchParams(window.location.search);
        var weekParam = params.get("week");
        var targetWeek = weekParam && /^\d{4}-\d{2}-\d{2}$/.test(weekParam) ? weekParam : assumeWeek();
        var q = pickFor(targetWeek);
        renderCurrent(q);
        renderPast();
      })
      .catch(function () {
        /* Static fallback in the HTML already shows this week's question. */
        if (pastWrap) pastWrap.hidden = true;
      });
  }

  /* ---------- gift-guide occasion filter ---------- */
  function initGiftFilter() {
    var bar = document.querySelector("[data-occ-filter]");
    if (!bar) return;
    var buttons = bar.querySelectorAll("button[data-occ]");
    var cards = document.querySelectorAll(".gift[data-occasions]");
    var live = document.getElementById("gift-filter-status");

    function apply(occ) {
      var shown = 0;
      cards.forEach(function (card) {
        var list = (card.getAttribute("data-occasions") || "").split(/\s+/);
        var show = occ === "all" || list.indexOf(occ) !== -1;
        card.hidden = !show;
        if (show) shown++;
      });
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-occ") === occ ? "true" : "false");
      });
      if (live) live.textContent = shown + (shown === 1 ? " gift idea shown." : " gift ideas shown.");
    }
    buttons.forEach(function (b) {
      b.addEventListener("click", function () { apply(b.getAttribute("data-occ")); });
    });
  }

  /* ---------- honest-review chooser ---------- */
  function initReviewChooser() {
    var sel = document.getElementById("review-book");
    if (!sel) return;
    var k = document.getElementById("review-kindle");
    var p = document.getElementById("review-paperback");
    var label = document.getElementById("review-choice-label");

    function update() {
      var o = sel.options[sel.selectedIndex];
      var title = o ? o.getAttribute("data-title") : "";
      if (k && o && o.getAttribute("data-kindle")) k.href = "https://www.amazon.com/review/create-review?asin=" + o.getAttribute("data-kindle");
      if (p && o && o.getAttribute("data-paperback")) p.href = "https://www.amazon.com/review/create-review?asin=" + o.getAttribute("data-paperback");
      if (label) label.textContent = title ? "You chose: " + title : "";
    }
    sel.addEventListener("change", update);
    update();
  }

  /* ---------- generic copy buttons ---------- */
  function initGenericCopy() {
    document.querySelectorAll("button[data-copy-text]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        copyText(btn.getAttribute("data-copy-text"), function () { flashButton(btn, "Copied \u2713"); });
      });
    });
  }

  function boot() {
    initOneQuestionSunday();
    initGiftFilter();
    initReviewChooser();
    initGenericCopy();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
