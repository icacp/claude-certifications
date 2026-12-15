// How much to trust a question, based on where it comes from. Used by the exam page and scripts/build-index.js.
// official: written and answered by Anthropic (exam guide samples).
// cited:    community question whose explanation links to Anthropic or MCP documentation.
// uncited:  community question with no documentation link.
(function (root) {
  var DOCS = /^https?:\/\/([a-z0-9-]+\.)*(claude\.com|anthropic\.com|modelcontextprotocol\.io)(\/|$)/i;

  function trustOf(question, exam) {
    if (exam && exam.kind === "samples") return "official";
    var sources = (question && question.sources) || [];
    return sources.some(function (u) { return DOCS.test(u); }) ? "cited" : "uncited";
  }

  function summarize(exam) {
    var counts = { official: 0, cited: 0, uncited: 0 };
    exam.questions.forEach(function (q) { counts[trustOf(q, exam)]++; });
    var n = exam.questions.length || 1;
    return {
      official: Math.round((100 * counts.official) / n),
      cited: Math.round((100 * counts.cited) / n),
      uncited: Math.round((100 * counts.uncited) / n),
      counts: counts
    };
  }

  var api = { trustOf: trustOf, summarize: summarize };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.QuestionTrust = api;
})(this);
