/* Records every completed Reading / Listening attempt into localStorage so the
   app can show a full "My Attempts" history. Never overwrites past attempts. */
(function () {
  var KEY = "ielts-attempts-v1";
  var PROGRESS_KEY = "ielts-test-progress-v1";
  var ACTIVITY_KEY = "ielts-activity-v1";

  /* Append an immutable activity event so the Study Planner can auto-complete
     the matching mission (only ever after the user really finished the test). */
  function logActivity(key, label, score, total) {
    try {
      var list = JSON.parse(localStorage.getItem(ACTIVITY_KEY) || "[]");
      if (!Array.isArray(list)) list = [];
      list.push({ key: key, label: label, at: Date.now(), score: score, total: total });
      localStorage.setItem(ACTIVITY_KEY, JSON.stringify(list.slice(-400)));
    } catch (e) {}
  }

  var MAP = {
    "reading-test.html": { id: "r1", name: "Real Exam Reading 1", type: "reading" },
    "reading-test-2.html": { id: "r2", name: "Real Exam Reading 2", type: "reading" },
    "reading-test-3.html": { id: "r3", name: "Real Exam Reading 3", type: "reading" },
    "reading-test-4.html": { id: "r4", name: "Real Exam Reading 4", type: "reading" },
    "reading-test-5.html": { id: "r5", name: "Real Exam Reading 5", type: "reading" },
    "reading-test-6.html": { id: "r6", name: "Real Exam Reading 6", type: "reading" },
    "reading-test-7.html": { id: "r7", name: "Real Exam Reading 7", type: "reading" },
    "listening-test.html": { id: "l1", name: "Real Exam Listening 1", type: "listening" },
    "listening-test-2.html": { id: "l2", name: "Real Exam Listening 2", type: "listening" },
    "listening-test-4.html": { id: "l3", name: "Real Exam Listening 3", type: "listening" },
    "listening-test-5.html": { id: "l4", name: "Real Exam Listening 4", type: "listening" },
    "listening-test-6.html": { id: "l5", name: "Real Exam Listening 5", type: "listening" },
    "listening-test-7.html": { id: "l7", name: "Real Exam Listening 6", type: "listening" },
    "listening-test-8.html": { id: "l8", name: "Real Exam Listening 7", type: "listening" },
    "listening-test-9.html": { id: "l9", name: "Real Exam Listening 8", type: "listening" },
    "reading-test-8.html": { id: "r8", name: "Real Exam Reading 8", type: "reading" },
    "reading-test-9.html": { id: "r9", name: "Real Exam Reading 9", type: "reading" },
    "listening-test-10.html": { id: "l10", name: "Real Exam Listening 9", type: "listening" },
    "listening-test-3.html": { id: "l6", name: "Pre-Test Listening 1", type: "listening" }
  };

  function meta() {
    var file = (location.pathname.split("/").pop() || "").toLowerCase();
    return MAP[file] || {
      id: file || "unknown",
      name: file.replace(".html", "") || "Test",
      type: file.indexOf("listening") > -1 ? "listening" : "reading"
    };
  }

  function save(attempt) {
    var list = [];
    try { list = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { list = []; }
    if (!Array.isArray(list)) list = [];
    list.push(attempt);
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
    try {
      var p = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
      p[attempt.testId] = "completed";
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
    } catch (e) {}
    logActivity("test:" + attempt.testId, attempt.testName, attempt.correct, attempt.total);
    logActivity(attempt.type, attempt.testName, attempt.correct, attempt.total);
  }

  function normalise(r) {
    return {
      question: String(r.questionId != null ? r.questionId : (r.question != null ? r.question : "")),
      userAnswer: r.userAnswer == null ? "" : String(r.userAnswer),
      correctAnswer: r.correctAnswer == null ? "" : String(r.correctAnswer),
      isCorrect: !!r.isCorrect,
      explanation: r.explanation ? String(r.explanation).replace(/<[^>]*>/g, "") : ""
    };
  }

  function record(args) {
    var m = meta();
    var correct, total, timeSpent = 0, results;

    if (m.id === "r9") {
      // Uploaded Reading 9 uses showResults(correct, answered, results, timeSpent).
      correct = Number(args[0]) || 0;
      total = typeof window.getTotalQuestionCount === "function" ? window.getTotalQuestionCount() : 40;
      timeSpent = Number(args[3]) || 0;
      results = args[2];
    } else if (m.type === "reading") {
      // showResults(score, correct, total, timeSpent, results)
      correct = Number(args[1]) || 0;
      total = Number(args[2]) || 40;
      timeSpent = Number(args[3]) || 0;
      results = args[4];
    } else {
      // showResults(correct, answered, results)
      correct = Number(args[0]) || 0;
      total = 40;
      results = args[2];
    }
    results = Array.isArray(results) ? results.map(normalise) : [];

    save({
      id: String(Date.now()) + "-" + Math.random().toString(36).slice(2, 7),
      testId: m.id,
      testName: m.name,
      type: m.type,
      date: new Date().toISOString(),
      correct: correct,
      incorrect: Math.max(0, total - correct),
      total: total,
      percentage: total > 0 ? Math.round((correct / total) * 100) : 0,
      timeSpent: timeSpent,
      results: results
    });
  }

  function isTestPath(path) {
    return /\/(reading|listening)-test/i.test(path || "") || /\.html$/i.test(path || "");
  }

  function goBackToPreviousPage() {
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: "IELTS_TEST_BACK" }, window.location.origin);
        return;
      }
    } catch (e) {}

    try {
      var stored = sessionStorage.getItem("ielts-prev-page");
      if (stored && stored.charAt(0) === "/" && !isTestPath(stored)) {
        window.location.href = stored;
        return;
      }
    } catch (e) {}

    try {
      if (document.referrer) {
        var refUrl = new URL(document.referrer);
        if (refUrl.origin === window.location.origin && !isTestPath(refUrl.pathname)) {
          window.location.href = refUrl.pathname + refUrl.search;
          return;
        }
      }
    } catch (e) {}

    window.location.href = "/practice";
  }

  window.__ieltsGoBack = goBackToPreviousPage;

  function showBackButton() {
    if (document.getElementById("__ielts_back_prev_btn__")) return;
    var btn = document.createElement("button");
    btn.id = "__ielts_back_prev_btn__";
    btn.type = "button";
    btn.innerHTML = "&#8592; Back to Previous Page";
    btn.setAttribute("aria-label", "Back to Previous Page");
    btn.style.cssText = [
      "position:fixed",
      "bottom:22px",
      "right:22px",
      "z-index:2147483647",
      "display:inline-flex",
      "align-items:center",
      "gap:8px",
      "padding:12px 20px",
      "border-radius:12px",
      "border:1px solid rgba(255,255,255,0.25)",
      "background:#dc2626",
      "color:#ffffff",
      "font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif",
      "font-size:14px",
      "font-weight:700",
      "line-height:1",
      "cursor:pointer",
      "box-shadow:0 10px 28px rgba(0,0,0,0.35)",
      "transition:transform 0.15s ease,background 0.15s ease"
    ].join(";");
    btn.onmouseenter = function () { btn.style.background = "#b91c1c"; btn.style.transform = "translateY(-1px)"; };
    btn.onmouseleave = function () { btn.style.background = "#dc2626"; btn.style.transform = "translateY(0)"; };
    btn.onclick = goBackToPreviousPage;
    document.body.appendChild(btn);
  }

  function watchResultsPanel() {
    if (typeof MutationObserver === "undefined" || !document.body) return;
    var obs = new MutationObserver(function () {
      var panel = document.getElementById("rr-results");
      if (panel && !panel.hidden) showBackButton();
    });
    obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "class"] });
  }

  function wrap() {
    var orig = window.showResults;
    if (typeof orig !== "function" || orig.__attemptWrapped) return;
    var wrapped = function () {
      try { record(arguments); } catch (e) {}
      var res = orig.apply(this, arguments);
      try { showBackButton(); } catch (e) {}
      return res;
    };
    wrapped.__attemptWrapped = true;
    window.showResults = wrapped;
  }

  function install() {
    wrap();
    watchResultsPanel();
    // Re-wrap in case a later script (e.g. reading-results.js) replaces it.
    setTimeout(wrap, 0);
    setTimeout(wrap, 150);
    setTimeout(wrap, 500);
    setTimeout(wrap, 1500);
    setTimeout(wrap, 3000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", install);
  } else {
    install();
  }
  window.addEventListener("load", function () { setTimeout(install, 50); });
})();
