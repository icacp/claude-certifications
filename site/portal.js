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

  // Keep in sync with LAST_KEY in site/exam/exam.js.
  function lastResult(exam) {
    try { return JSON.parse(localStorage.getItem("cc_exam_last:" + exam.exam)); } catch (e) { return null; }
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

    var attempts = [];
    C.certifications.forEach(function (c) {
      examsOf(c).forEach(function (e) {
        var r = lastResult(e);
        if (r) attempts.push({ c: c, e: e, r: r });
      });
    });

    var progress = attempts.length
      ? '<div class="section"><h2>Your progress</h2><div class="card progress-list">' +
        attempts.map(function (a) {
          return '<div class="progress-row"><span><a href="' + esc(examUrl(a.e)) + '"><b>' + esc(a.e.name) + '</b></a> <span class="muted small">' +
            esc(certTitle(a.c)) + " · " + new Date(a.r.finishedAt).toLocaleDateString() + "</span></span>" +
            resultBadge(a.r) + "</div>";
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
                '<div class="exam-row-right">' + resultBadge(lastResult(e)) +
                '<a class="btn primary small-btn" href="' + esc(examUrl(e)) + '">Start →</a></div></div>';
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

  window.addEventListener("hashchange", route);
  route();
})();
