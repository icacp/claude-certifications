(function () {
  "use strict";

  var C = window.CATALOG;
  var INDEX = window.EXAMS_INDEX || {};
  var app = document.getElementById("app");

  var KINDS = [
    ["samples", "Official sample questions", "Published by Anthropic in the exam guide."],
    ["mock", "Full mock exams", "Same number of questions and time limit as the real exam."],
    ["practice", "Practice sets", "Shorter sets with the real exam's pace, from questions left over after building the full mocks."]
  ];

  function examsOf(c) { return INDEX[c.id] || []; }
  function mocksOf(c) { return examsOf(c).filter(function (e) { return e.kind === "mock"; }); }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function ext(href, label, cls) {
    return '<a class="' + (cls || "") + '" href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(label) + "</a>";
  }

  // Keep in sync with STORE_KEY and LAST_KEY in site/exam/exam.js.
  var STATE_PREFIX = "cc_exam_state:", LAST_PREFIX = "cc_exam_last:";

  function lastResult(exam) {
    try { return JSON.parse(localStorage.getItem(LAST_PREFIX + exam.exam)); } catch (e) { return null; }
  }

  function savedState(exam) {
    try { return JSON.parse(localStorage.getItem(STATE_PREFIX + exam.exam)); } catch (e) { return null; }
  }

  function inProgress(exam) {
    var s = savedState(exam);
    return s && s.started && !s.submitted ? s : null;
  }

  function hasProgress(exam) { return !!(inProgress(exam) || lastResult(exam)); }

  function answeredCount(s) {
    return Object.keys(s.answers || {}).filter(function (k) { return (s.answers[k] || []).length; }).length;
  }

  function fmtLeft(sec) {
    sec = Math.max(0, Math.round(sec || 0));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
    return h ? h + "h " + m + "m" : m + "m";
  }

  function statusBadge(e) {
    var s = inProgress(e);
    if (s) {
      return '<span class="badge progress">In progress · ' + answeredCount(s) + "/" + e.questions +
        " · " + fmtLeft(s.remaining) + " left</span>";
    }
    return resultBadge(lastResult(e));
  }

  function resetExam(examId) {
    try {
      localStorage.removeItem(STATE_PREFIX + examId);
      localStorage.removeItem(LAST_PREFIX + examId);
    } catch (err) {}
  }

  function examUrl(exam) { return "site/exam/?exam=" + encodeURIComponent(exam.exam).replace("%2F", "/"); }

  function examDetail(e) {
    return e.questions + " questions · " + e.minutes + " min · " +
      (e.multi ? e.multi + " multiple response" : "all single answer");
  }

  function trustSummary(e) {
    var t = e.trust;
    if (!t) return "";
    var bar = '<span class="mini-trust" title="' + esc(t.official + "% official · " + t.cited + "% cite Anthropic docs · " + t.uncited + "% no source cited") + '">' +
      ["official", "cited", "uncited"].map(function (k) {
        return t[k] ? '<i class="' + k + '" style="width:' + t[k] + '%"></i>' : "";
      }).join("") + "</span>";
    var text = t.official === 100 ? "Official Anthropic questions"
      : t.cited ? t.cited + "% cite Anthropic docs" + (t.uncited ? " · " + t.uncited + "% no source" : "")
      : "No sources cited";
    return '<div class="trust-line small ' + (t.official === 100 ? "official" : t.cited >= 80 ? "cited" : "uncited") + '">' + bar + esc(text) + "</div>";
  }

  function resultBadge(r) {
    if (!r) return '<span class="badge grey">Not taken yet</span>';
    return '<span class="badge ' + (r.pass ? "ok" : "bad") + '">Last: ' + r.scaled + "/1000 · " +
      r.correct + "/" + r.total + " · " + esc(r.mode) + "</span>";
  }

  function certTitle(c) { return c.name + " – " + c.level; }

  // ---------- views ----------

  function home() {
    var totalExams = C.certifications.reduce(function (n, c) { return n + examsOf(c).length; }, 0);
    var totalMocks = C.certifications.reduce(function (n, c) { return n + mocksOf(c).length; }, 0);

    // In-progress exams first, then finished ones, most recent first.
    var attempts = [];
    C.certifications.forEach(function (c) {
      examsOf(c).forEach(function (e) {
        var s = inProgress(e), r = lastResult(e);
        if (s) attempts.push({ c: c, e: e, live: true, when: s.updatedAt });
        else if (r) attempts.push({ c: c, e: e, live: false, when: r.finishedAt });
      });
    });
    attempts.sort(function (a, b) {
      return (b.live - a.live) || String(b.when || "").localeCompare(String(a.when || ""));
    });

    var progress = attempts.length
      ? '<div class="section"><div class="section-head"><h2>Your progress</h2>' +
        '<button class="btn subtle small-btn reset-btn" data-reset-all>Reset all progress</button></div>' +
        '<div class="card progress-list">' +
        attempts.map(function (a) {
          return '<div class="progress-row"><span><a href="' + esc(examUrl(a.e)) + '"><b>' + esc(a.e.name) + '</b></a> <span class="muted small">' +
            esc(certTitle(a.c)) + (a.when ? " · " + new Date(a.when).toLocaleDateString() : "") + "</span></span>" +
            '<span class="exam-row-right">' + statusBadge(a.e) +
            '<button class="btn subtle small-btn reset-btn" data-reset="' + esc(a.e.exam) + '">Reset</button></span></div>';
        }).join("") +
        '<p class="small muted" style="margin:6px 0 0">Saved in this browser only.</p></div></div>'
      : "";

    var cards = C.certifications.map(function (c) {
      var n = examsOf(c).length, m = mocksOf(c).length;
      return '<a class="card cert-card" href="#/cert/' + esc(c.id) + '">' +
        '<span class="badge' + (c.level === "Professional" ? "" : " grey") + '">' + esc(c.level) + (c.code ? " · " + esc(c.code) : "") + "</span>" +
        "<h3>" + esc(c.name) + "</h3>" +
        (c.summary ? '<span class="muted small">' + esc(c.summary) + "</span>" : '<span class="muted small">Exam guide and official links.</span>') +
        '<span class="count">' + (n ? "<b>" + m + "</b> full mock" + (m === 1 ? "" : "s") + (n > m ? ' <span class="muted">· ' + (n - m) + " more set" + (n - m === 1 ? "" : "s") + "</span>" : "") : '<span class="muted">No practice exams yet</span>') + "</span>" +
        "</a>";
    }).join("");

    app.innerHTML =
      '<section class="section"><h1>Prepare for the Claude certifications</h1>' +
      '<p class="lead">Practice exams, exam facts and the docs worth reading for each of Anthropic\'s ' +
      C.certifications.length + " certifications: " + totalMocks + " full mock exams and " + (totalExams - totalMocks) + " shorter sets.</p></section>" +
      progress +
      '<section class="section"><h2>Certifications</h2><div class="grid">' + cards + "</div></section>";
  }

  function cert(id) {
    var c = C.certifications.filter(function (x) { return x.id === id; })[0];
    if (!c) return notFound();

    var links = '<div class="btn-row">' +
      ext(c.guide, "Exam guide (PDF)", "btn primary") +
      ext(c.page, "Certification page", "btn") +
      (c.prepCourse ? ext(c.prepCourse, "Official prep course", "btn") : "") +
      "</div>";

    var all = examsOf(c);
    var exams = all.length
      ? KINDS.map(function (k) {
          var list = all.filter(function (e) { return e.kind === k[0]; });
          if (!list.length) return "";
          return '<div class="exam-group"><h3 class="group-title">' + esc(k[1]) + ' <span class="muted small">' + list.length + "</span></h3>" +
            '<p class="small muted group-note">' + esc(k[2]) + "</p>" +
            '<div class="card exam-list">' + list.map(function (e) {
              return '<div class="exam-row"><div><b>' + esc(e.name) + "</b>" +
                '<div class="muted small">' + esc(examDetail(e)) + " · by " + ext(e.source[1], e.source[0]) + "</div>" +
                trustSummary(e) + "</div>" +
                '<div class="exam-row-right">' + statusBadge(e) +
                (hasProgress(e) ? '<button class="btn subtle small-btn reset-btn" data-reset="' + esc(e.exam) + '" title="Delete saved progress and last score">Reset</button>' : "<span></span>") +
                '<a class="btn primary small-btn" href="' + esc(examUrl(e)) + '">' + (inProgress(e) ? "Resume →" : "Start →") + "</a></div></div>";
            }).join("") + "</div></div>";
        }).join("")
      : '<div class="card muted">No practice exams for this certification yet.</div>';

    var facts = c.facts
      ? '<div class="card"><h2>Exam at a glance</h2><table class="facts">' +
        c.facts.map(function (f) { return "<tr><th>" + esc(f[0]) + "</th><td>" + esc(f[1]) + "</td></tr>"; }).join("") +
        "</table>" + (c.guideVersion ? '<p class="small muted" style="margin:10px 0 0">From the exam guide ' + esc(c.guideVersion) + ".</p>" : "") +
        "</div>"
      : "";

    var domains = c.domains
      ? '<section class="section"><h2>' +
        (c.domains.some(function (d) { return d.links && d.links.length; }) ? "Domains and study links" : "Exam domains") +
        '</h2><div class="card">' +
        c.domains.map(function (d) {
          return '<div class="domain"><div><div class="domain-name">' + esc(d.name) + "</div>" +
            '<div class="weight"><span class="bar"><i style="width:' + Math.min(100, d.weight * 4) + '%"></i></span>' + d.weight + "% of the exam</div></div>" +
            '<div class="chips">' + (d.links || []).map(function (l) { return ext(l[1], l[0]); }).join("") + "</div></div>";
        }).join("") +
        "</div>" + (c.tip ? '<div class="tip">' + esc(c.tip) + "</div>" : "") + "</section>"
      : "";

    app.innerHTML =
      '<a class="back" href="#/">← All certifications</a>' +
      '<div class="detail-head"><div><span class="badge">' + esc(c.level) + (c.code ? " · " + esc(c.code) : "") + "</span>" +
      "<h1>" + esc(c.name) + "</h1>" +
      (c.summary ? '<p class="lead">' + esc(c.summary) + "</p>" : "") + links + "</div></div>" +
      '<section class="section"><h2>Practice exams</h2>' +
      (all.length ? '<p class="small muted trust-key"><span class="official">Official: written by Anthropic</span>' +
        '<span class="cited">Cites Anthropic docs: answer can be checked</span>' +
        '<span class="uncited">No source cited: not checked</span></p>' : "") +
      exams + "</section>" +
      (facts ? '<section class="section">' + facts + "</section>" : "") +
      domains;
  }

  function resources() {
    app.innerHTML =
      '<section class="section"><h1>Resources</h1><p class="lead">Official program pages, docs and courses, plus a few community guides. Check anything from community sources against the docs.</p></section>' +
      '<div class="two-col">' + C.resources.map(function (g) {
        return '<div class="card resource-group"><h2>' + esc(g.title) + '</h2><ul class="resource-list">' +
          g.links.map(function (l) { return "<li>" + ext(l[1], l[0]) + "<span>" + esc(l[2] || "") + "</span></li>"; }).join("") +
          "</ul></div>";
      }).join("") + "</div>";
  }

  function notFound() {
    app.innerHTML = '<h1>Page not found</h1><p><a href="#/">Back to certifications</a></p>';
  }

  // ---------- router ----------

  function route() {
    var h = location.hash.replace(/^#\/?/, "");
    var parts = h.split("/");
    var nav = "home";
    if (!h) home();
    else if (parts[0] === "cert") cert(parts[1]);
    else if (parts[0] === "resources") { resources(); nav = "resources"; }
    else notFound();

    document.querySelectorAll("[data-nav]").forEach(function (a) {
      a.classList.toggle("active", a.dataset.nav === nav);
    });
    var title = document.querySelector("main h1");
    document.title = (title && h ? title.textContent + " · " : "") + "Claude Certifications Prep";
    window.scrollTo(0, 0);
  }

  app.addEventListener("click", function (e) {
    var one = e.target.closest("[data-reset]");
    var all = e.target.closest("[data-reset-all]");
    if (one) {
      if (!confirm("Reset this exam? Its saved answers, timer and last score will be deleted.")) return;
      resetExam(one.dataset.reset);
    } else if (all) {
      if (!confirm("Reset progress for every exam? All saved answers and scores will be deleted.")) return;
      Object.values(INDEX).forEach(function (list) { list.forEach(function (x) { resetExam(x.exam); }); });
    } else return;
    var y = window.scrollY;
    route();
    window.scrollTo(0, y);
  });

  window.addEventListener("hashchange", route);
  // Coming back from an exam (browser back button) should show fresh progress.
  window.addEventListener("pageshow", function (e) { if (e.persisted) route(); });
  route();
})();
