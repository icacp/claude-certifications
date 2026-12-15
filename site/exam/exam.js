(function () {
  "use strict";

  var DATA = window.EXAM_DATA;
  var QS = DATA.questions;
  // Keep in sync with lastResultKey() in site/portal.js.
  var STORE_KEY = "cc_exam_state:" + DATA.id;
  var LAST_KEY = "cc_exam_last:" + DATA.id;
  var CERT_ID = DATA.id.split("/")[0];
  var LETTERS = ["A", "B", "C", "D", "E", "F"];
  var COUNT_WORDS = ["", "one", "two", "three", "four", "five"];

  var $ = function (id) { return document.getElementById(id); };

  var TRUST = {
    official: ["Official", "Written and answered by Anthropic in the exam guide."],
    cited: ["Cites Anthropic docs", "Community question whose explanation links to Anthropic or MCP documentation, so you can check the answer."],
    uncited: ["No source cited", "Community question with no documentation link. The answer has not been checked against the docs."]
  };

  function trustTag(q) {
    var t = window.QuestionTrust.trustOf(q, DATA);
    return '<span class="trust-tag ' + t + '" title="' + TRUST[t][1] + '">' + TRUST[t][0] + "</span>";
  }

  function renderTrustBox() {
    var s = window.QuestionTrust.summarize(DATA);
    var seg = function (k) {
      return s[k] ? '<i class="' + k + '" style="width:' + s[k] + '%"></i>' : "";
    };
    var item = function (k) {
      return '<li><span class="dot ' + k + '"></span><b>' + s[k] + "%</b> " + TRUST[k][0] +
        ' <span class="muted">(' + s.counts[k] + ")</span></li>";
    };
    $("trustBox").innerHTML =
      "<h2>Where the questions come from</h2>" +
      '<div class="trust-bar">' + seg("official") + seg("cited") + seg("uncited") + "</div>" +
      '<ul class="trust-legend">' + item("official") + item("cited") + item("uncited") + "</ul>" +
      '<p class="small muted">Only official questions are confirmed by Anthropic. Community answers have not been verified against the docs; ' +
      "cited ones link to the page that should support them.</p>";
  }

  // ---------- helpers ----------

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Escapes text and turns `inline code` into <code> elements.
  function fmt(s) {
    return escapeHtml(s).replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  // Explanations may hold several paragraphs separated by blank lines.
  function fmtParas(s) {
    return String(s).split(/\n\s*\n/).map(function (p) { return "<p>" + fmt(p) + "</p>"; }).join("");
  }

  function isMulti(q) { return Array.isArray(q.answer); }
  function needed(q) { return isMulti(q) ? q.answer.length : 1; }
  function correctList(q) { return isMulti(q) ? q.answer.slice() : [q.answer]; }

  function selected(q) {
    var a = state.answers[q.id];
    return a === undefined ? [] : a.slice();
  }

  function isAnswered(q) { return selected(q).length === needed(q); }

  function isCorrect(q) {
    var sel = selected(q).sort(function (a, b) { return a - b; });
    var ok = correctList(q).sort(function (a, b) { return a - b; });
    if (sel.length !== ok.length) return false;
    for (var i = 0; i < sel.length; i++) if (sel[i] !== ok[i]) return false;
    return true;
  }

  function letters(list) {
    var l = list.slice().sort(function (a, b) { return a - b; }).map(function (i) { return LETTERS[i]; });
    if (l.length < 2) return l.join("");
    return l.slice(0, -1).join(", ") + " and " + l[l.length - 1];
  }

  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec));
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    var mm = (m < 10 ? "0" : "") + m;
    var ss = (s < 10 ? "0" : "") + s;
    return h ? h + ":" + mm + ":" + ss : mm + ":" + ss;
  }

  // ---------- state ----------

  function freshState(mode) {
    return {
      mode: mode || "study",
      answers: {},   // id -> [optionIndex, ...]
      flags: {},     // id -> true
      checked: {},   // id -> true (study mode)
      cur: 0,
      remaining: DATA.timeLimitSec,
      started: false,
      submitted: false,
      result: null,
      view: "intro",       // last screen shown: intro | quiz | results
      reviewFilter: "all", // results review filter
      scroll: {},          // view -> scrollY
      updatedAt: null
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || typeof s !== "object" || typeof s.answers !== "object") return null;
      return Object.assign(freshState(), s);
    } catch (e) { return null; }
  }

  function save() {
    state.updatedAt = new Date().toISOString();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  // Wipes this exam's saved progress and last result.
  function resetExam() {
    if (!confirm("Reset this exam? Your answers, flags, timer and last score for it will be deleted.")) return;
    stopTicker();
    try {
      localStorage.removeItem(STORE_KEY);
      localStorage.removeItem(LAST_KEY);
    } catch (e) {}
    state = freshState(state.mode);
    renderIntro();
  }

  var state = load() || freshState();

  // ---------- views ----------

  var VIEW_IDS = { intro: "introView", quiz: "quizView", results: "resultsView" };

  // Shows a screen, remembers it, and restores that screen's saved scroll position.
  function show(view) {
    Object.keys(VIEW_IDS).forEach(function (v) { $(VIEW_IDS[v]).hidden = v !== view; });
    var inQuiz = view === "quiz";
    $("timer").hidden = !inQuiz;
    $("modeBadge").hidden = !inQuiz;
    state.view = view;
    save();
    var y = (state.scroll && state.scroll[view]) || 0;
    window.scrollTo(0, y);
    requestAnimationFrame(function () { window.scrollTo(0, y); });
  }

  // Save when the tab is hidden or closed, so nothing since the last tick is lost.
  window.addEventListener("pagehide", save);
  document.addEventListener("visibilitychange", function () { if (document.hidden) save(); });

  // Reset from another tab (the portal's Reset buttons): drop this tab's copy instead of writing it back.
  window.addEventListener("storage", function (e) {
    if (e.key !== STORE_KEY && e.key !== null) return;
    var stillSaved = null;
    try { stillSaved = localStorage.getItem(STORE_KEY); } catch (err) {}
    if (stillSaved) return;
    stopTicker();
    state = freshState(state.mode);
    renderIntro();
  });

  var scrollTimer = null;
  window.addEventListener("scroll", function () {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(function () {
      state.scroll = state.scroll || {};
      state.scroll[state.view] = Math.round(window.scrollY);
      save();
    }, 200);
  }, { passive: true });

  function renderIntro() {
    $("introTitle").textContent = DATA.title;
    $("introNote").innerHTML = DATA.note || "";
    $("statQuestions").textContent = QS.length;
    $("statTime").textContent = Math.round(DATA.timeLimitSec / 60) + " min";
    $("statPass").textContent = DATA.passScaled + " / 1000";
    var multiCount = QS.filter(isMulti).length;
    $("statFormat").textContent = multiCount ? "Mixed" : "Single";
    $("statFormatLabel").textContent = multiCount ? multiCount + " multiple response" : "one correct answer each";
    renderTrustBox();

    var inProgress = state.started && !state.submitted;
    $("resumeBtn").hidden = !inProgress;
    $("resumeBtn").textContent = inProgress
      ? "Resume (" + QS.filter(isAnswered).length + "/" + QS.length + " answered, " + fmtTime(state.remaining) + " left)"
      : "Resume attempt";
    $("startBtn").textContent = inProgress ? "Start over" : "Start exam";
    $("resultsBtn").hidden = !(state.submitted && state.result);
    var hasLast = false;
    try { hasLast = !!localStorage.getItem(LAST_KEY); } catch (e) {}
    $("resetBtn").hidden = !(state.started || state.result || hasLast);

    var radios = document.querySelectorAll('input[name="mode"]');
    radios.forEach(function (r) { r.checked = r.value === state.mode; });

    var last = null;
    try { last = JSON.parse(localStorage.getItem(LAST_KEY)); } catch (e) {}
    $("lastAttempt").textContent = last
      ? "Last attempt: " + last.scaled + "/1000 (" + last.correct + "/" + last.total + " correct, " +
        last.mode + " mode, " + new Date(last.finishedAt).toLocaleString() + ")"
      : "";
    show("intro");
  }

  // ---------- quiz ----------

  function currentQ() { return QS[state.cur]; }

  function locked(q) { return state.submitted || (state.mode === "study" && state.checked[q.id]); }

  function renderQuestion() {
    var q = currentQ();
    var multi = isMulti(q);
    var sel = selected(q);
    var isLocked = locked(q);
    var reveal = state.mode === "study" && state.checked[q.id];

    $("qCounter").textContent = "Question " + (state.cur + 1) + " of " + QS.length;
    $("qDomain").textContent = "D" + q.domain + " · " + DATA.domains[q.domain];
    $("qScenario").textContent = q.scenario || "";
    $("qStem").innerHTML = fmt(q.stem);

    $("qMulti").hidden = !multi;
    if (multi) {
      $("qMulti").textContent = "Select " + COUNT_WORDS[needed(q)] + " (" + sel.length + "/" + needed(q) + " selected)";
    }

    var ok = correctList(q);
    var html = q.options.map(function (opt, i) {
      var cls = ["option"];
      if (multi) cls.push("multi-opt");
      if (isLocked) cls.push("locked");
      if (sel.indexOf(i) !== -1) cls.push("selected");
      if (reveal) {
        if (ok.indexOf(i) !== -1) cls.push("is-correct");
        else if (sel.indexOf(i) !== -1) cls.push("is-wrong");
      }
      return '<li class="' + cls.join(" ") + '" data-i="' + i + '" role="button" tabindex="0">' +
        '<span class="letter">' + LETTERS[i] + "</span><span>" + fmt(opt) + "</span></li>";
    }).join("");
    $("qOptions").innerHTML = html;

    var fb = $("qFeedback");
    if (reveal) {
      var right = isCorrect(q);
      fb.className = "feedback " + (right ? "ok" : "bad");
      fb.innerHTML = feedbackHtml(q, right);
      fb.hidden = false;
    } else {
      fb.hidden = true;
    }

    $("prevBtn").disabled = state.cur === 0;
    $("nextBtn").disabled = state.cur === QS.length - 1;
    $("flagBtn").classList.toggle("flagged", !!state.flags[q.id]);
    $("flagBtn").textContent = state.flags[q.id] ? "⚑ Flagged" : "⚑ Flag";

    var check = $("checkBtn");
    check.hidden = state.mode !== "study";
    check.disabled = !isAnswered(q) || !!state.checked[q.id];

    renderPalette();
    renderTimer();
  }

  function feedbackHtml(q, right) {
    var src = (q.sources || []).map(function (u) {
      if (!/^https?:\/\//i.test(u)) {
        var guide = /^guide:/i.test(u) ? "Exam guide (" + u.replace(/^guide:/i, "").toUpperCase() + ")" : u;
        return '<li class="muted">' + escapeHtml(guide) + "</li>";
      }
      return '<li><a href="' + escapeHtml(u) + '" target="_blank" rel="noopener">' + escapeHtml(u) + "</a></li>";
    }).join("");
    return '<p class="feedback-head"><span><b>' + (right ? "Correct." : "Incorrect.") + "</b> Correct answer: " + letters(correctList(q)) + ".</span>" + trustTag(q) + "</p>" +
      fmtParas(q.explanation) +
      (src ? '<ul class="sources">' + src + "</ul>" : "");
  }

  function renderPalette() {
    var html = QS.map(function (q, i) {
      var cls = [];
      if (state.mode === "study" && state.checked[q.id]) cls.push(isCorrect(q) ? "correct" : "wrong");
      else if (isAnswered(q)) cls.push("answered");
      if (state.flags[q.id]) cls.push("flagged");
      if (i === state.cur) cls.push("current");
      return '<button class="' + cls.join(" ") + '" data-i="' + i + '" title="Question ' + (i + 1) + '">' + (i + 1) + "</button>";
    }).join("");
    $("palette").innerHTML = html;
    var answered = QS.filter(isAnswered).length;
    $("answeredCount").textContent = answered + "/" + QS.length + " answered";
  }

  function choose(i) {
    var q = currentQ();
    if (locked(q) || i < 0 || i >= q.options.length) return;
    var sel = selected(q);
    if (isMulti(q)) {
      var pos = sel.indexOf(i);
      if (pos !== -1) sel.splice(pos, 1);
      else if (sel.length < needed(q)) sel.push(i);
      else return;
      sel.sort(function (a, b) { return a - b; });
      if (sel.length) state.answers[q.id] = sel;
      else delete state.answers[q.id];
    } else {
      state.answers[q.id] = [i];
    }
    save();
    renderQuestion();
  }

  function go(i) {
    if (i < 0 || i >= QS.length) return;
    state.cur = i;
    save();
    renderQuestion();
  }

  function toggleFlag() {
    var q = currentQ();
    if (state.flags[q.id]) delete state.flags[q.id];
    else state.flags[q.id] = true;
    save();
    renderQuestion();
  }

  function checkAnswer() {
    var q = currentQ();
    if (state.mode !== "study" || !isAnswered(q) || state.checked[q.id]) return;
    state.checked[q.id] = true;
    save();
    renderQuestion();
  }

  // ---------- timer ----------

  var ticker = null;

  function timerRunning() {
    if (!state.started || state.submitted) return false;
    if (state.mode === "study" && state.checked[currentQ().id]) return false;
    return true;
  }

  function renderTimer() {
    var t = $("timer");
    t.textContent = fmtTime(state.remaining);
    t.classList.toggle("low", state.remaining <= 300);
    t.classList.toggle("paused", !timerRunning());
    t.title = timerRunning() ? "Time remaining" : "Timer paused";
    $("modeBadge").textContent = state.mode === "exam" ? "Exam mode" : "Study mode";
  }

  function startTicker() {
    stopTicker();
    var last = Date.now();
    ticker = setInterval(function () {
      var now = Date.now();
      var dt = (now - last) / 1000;
      last = now;
      if (!timerRunning()) { renderTimer(); return; }
      state.remaining = Math.max(0, state.remaining - dt);
      if (state.remaining <= 0) {
        save();
        submit(true);
        return;
      }
      save();
      renderTimer();
    }, 1000);
  }

  function stopTicker() {
    if (ticker) clearInterval(ticker);
    ticker = null;
  }

  // ---------- flow ----------

  function startNew() {
    var mode = document.querySelector('input[name="mode"]:checked').value;
    if (state.started && !state.submitted &&
        !confirm("Discard the attempt in progress and start a new one?")) return;
    state = freshState(mode);
    state.started = true;
    save();
    openQuiz();
  }

  function openQuiz() {
    show("quiz");
    renderQuestion();
    startTicker();
  }

  function computeResult() {
    var byDomain = {};
    Object.keys(DATA.domains).forEach(function (d) { byDomain[d] = { c: 0, t: 0 }; });
    var correct = 0;
    QS.forEach(function (q) {
      var d = byDomain[q.domain] || (byDomain[q.domain] = { c: 0, t: 0 });
      d.t++;
      if (isCorrect(q)) { d.c++; correct++; }
    });
    var pct = correct / QS.length;
    var scaled = Math.round(100 + 900 * pct);
    return {
      correct: correct,
      total: QS.length,
      pct: pct,
      scaled: scaled,
      pass: scaled >= DATA.passScaled,
      byDomain: byDomain,
      usedSec: Math.round(DATA.timeLimitSec - state.remaining),
      mode: state.mode,
      finishedAt: new Date().toISOString()
    };
  }

  function submit(timeUp) {
    if (state.submitted) return;
    if (!timeUp) {
      var unanswered = QS.filter(function (q) { return !isAnswered(q); }).length;
      var msg = unanswered
        ? unanswered + " question(s) are unanswered and will count as incorrect. Submit anyway?"
        : "Submit the exam and see your results?";
      if (!confirm(msg)) return;
    }
    stopTicker();
    state.submitted = true;
    state.result = computeResult();
    save();
    try { localStorage.setItem(LAST_KEY, JSON.stringify(state.result)); } catch (e) {}
    if (timeUp) alert("Time is up. Your exam has been submitted.");
    renderResults();
  }

  // ---------- results ----------

  function renderResults() {
    var r = state.result;
    if (!r) return renderIntro();

    var ring = $("scoreRing");
    ring.style.setProperty("--p", Math.round(r.pct * 100));
    ring.classList.toggle("pass", r.pass);
    $("scaledScore").textContent = r.scaled;

    $("resultTitle").textContent = r.pass ? "Passed (" + r.scaled + "/1000)" : "Below threshold (" + r.scaled + "/1000)";
    var need = Math.ceil(((DATA.passScaled - 100) / 900) * r.total);
    $("resultSummary").textContent =
      r.correct + " of " + r.total + " correct (" + Math.round(r.pct * 100) + "%). " +
      "Passing needs " + need + " correct (" + DATA.passScaled + "). " +
      "Time used: " + fmtTime(r.usedSec) + " of " + fmtTime(DATA.timeLimitSec) + " in " + r.mode + " mode.";

    $("domainBreakdown").innerHTML = Object.keys(r.byDomain).map(function (d) {
      var x = r.byDomain[d];
      var p = x.t ? Math.round((x.c / x.t) * 100) : 0;
      var cls = p >= 72 ? "" : p >= 50 ? "mid" : "low";
      var weight = DATA.domainWeights && DATA.domainWeights[d] ? " · " + DATA.domainWeights[d] + "%" : "";
      return '<div class="domain-row"><span>D' + d + " " + escapeHtml(DATA.domains[d]) +
        '<span class="muted small">' + weight + "</span></span>" +
        '<div class="bar"><i class="' + cls + '" style="width:' + p + '%"></i></div>' +
        '<span class="pct">' + x.c + "/" + x.t + " · " + p + "%</span></div>";
    }).join("");

    renderReview();
    // Show after the review is built so the saved scroll position can be restored.
    show("results");
  }

  function renderReview() {
    var filter = state.reviewFilter || "all";
    document.querySelectorAll("#reviewFilters button").forEach(function (b) {
      b.classList.toggle("active", b.dataset.filter === filter);
    });
    var items = QS.map(function (q, idx) { return { q: q, idx: idx }; }).filter(function (x) {
      if (filter === "wrong") return !isCorrect(x.q);
      if (filter === "flagged") return !!state.flags[x.q.id];
      return true;
    });

    if (!items.length) {
      $("reviewList").innerHTML = '<p class="muted">Nothing to show for this filter.</p>';
      return;
    }

    $("reviewList").innerHTML = items.map(function (x) {
      var q = x.q;
      var sel = selected(q);
      var ok = correctList(q);
      var right = isCorrect(q);
      var opts = q.options.map(function (opt, i) {
        var cls = ["option", "locked"];
        if (isMulti(q)) cls.push("multi-opt");
        if (ok.indexOf(i) !== -1) cls.push("is-correct");
        else if (sel.indexOf(i) !== -1) cls.push("is-wrong");
        return '<li class="' + cls.join(" ") + '"><span class="letter">' + LETTERS[i] + "</span><span>" + fmt(opt) + "</span></li>";
      }).join("");
      var yours = sel.length ? letters(sel) : "no answer";
      return '<div class="review-item">' +
        '<div class="q-meta"><b>Question ' + (x.idx + 1) + "</b>" +
        '<span class="chip">D' + q.domain + " · " + escapeHtml(DATA.domains[q.domain]) + "</span>" +
        '<span class="status ' + (right ? "ok" : "bad") + '">' + (right ? "✓ Correct" : "✗ Incorrect") + "</span>" +
        (state.flags[q.id] ? '<span class="muted small">⚑ flagged</span>' : "") + "</div>" +
        '<p class="stem">' + fmt(q.stem) + "</p>" +
        (isMulti(q) ? '<p class="multi">Select ' + COUNT_WORDS[needed(q)] + "</p>" : "") +
        '<ol class="options">' + opts + "</ol>" +
        '<p class="small muted">Your answer: ' + yours + "</p>" +
        '<div class="feedback ' + (right ? "ok" : "bad") + '">' + feedbackHtml(q, right) + "</div>" +
        "</div>";
    }).join("");
  }

  // ---------- events ----------

  $("startBtn").addEventListener("click", startNew);
  $("resumeBtn").addEventListener("click", openQuiz);
  $("resultsBtn").addEventListener("click", renderResults);
  $("prevBtn").addEventListener("click", function () { go(state.cur - 1); });
  $("nextBtn").addEventListener("click", function () { go(state.cur + 1); });
  $("flagBtn").addEventListener("click", toggleFlag);
  $("checkBtn").addEventListener("click", checkAnswer);
  $("submitBtn").addEventListener("click", function () { submit(false); });
  $("quitBtn").addEventListener("click", function () { stopTicker(); save(); renderIntro(); });
  $("homeBtn").addEventListener("click", renderIntro);
  $("retakeBtn").addEventListener("click", function () {
    state = freshState(state.mode);
    save();
    renderIntro();
  });

  document.querySelectorAll('[data-action="reset"]').forEach(function (b) {
    b.addEventListener("click", resetExam);
  });

  document.querySelectorAll('input[name="mode"]').forEach(function (r) {
    r.addEventListener("change", function () {
      if (!state.started || state.submitted) { state.mode = r.value; save(); }
    });
  });

  $("qOptions").addEventListener("click", function (e) {
    var li = e.target.closest(".option");
    if (li) choose(Number(li.dataset.i));
  });

  $("palette").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (b) go(Number(b.dataset.i));
  });

  $("reviewFilters").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    state.reviewFilter = b.dataset.filter;
    save();
    renderReview();
  });

  document.addEventListener("keydown", function (e) {
    if ($("quizView").hidden || e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    var k = e.key;
    if (k === "ArrowLeft") { go(state.cur - 1); e.preventDefault(); }
    else if (k === "ArrowRight") { go(state.cur + 1); e.preventDefault(); }
    else if (k === "f" || k === "F") toggleFlag();
    else if (k === "Enter") checkAnswer();
    else if (/^[1-6]$/.test(k)) choose(Number(k) - 1);
    else if (/^[a-eA-E]$/.test(k)) choose(k.toUpperCase().charCodeAt(0) - 65);
  });

  // ---------- init ----------

  $("examTitle").textContent = DATA.title;
  $("examSubtitle").textContent = DATA.subtitle || "";
  document.title = DATA.title + " · " + (DATA.subtitle || "Practice exam");
  $("homeLink").href = "../../#/cert/" + CERT_ID;
  if (DATA.source) {
    $("sourceLink").href = DATA.source.url;
    $("sourceLink").textContent = DATA.source.name;
    $("sourceCredit").hidden = false;
  }

  // Reopen the screen the user was on last time.
  if (state.view === "quiz" && state.started && !state.submitted) openQuiz();
  else if (state.submitted && state.result && state.view !== "intro") renderResults();
  else renderIntro();
})();
