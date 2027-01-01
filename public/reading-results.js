/* Redesigned "Test Results" for all IELTS Reading tests.
   Replaces the old overlapping modal with an independent, responsive,
   theme-aware results panel. Loaded by every reading-test*.html. */
(function () {
  var PANEL_ID = "rr-results";

  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function fmtAnswer(answer, type) {
    if (typeof window.formatUserAnswer === "function") {
      try { return window.formatUserAnswer(answer, type); } catch (e) {}
    }
    if (!answer) return "(No answer)";
    return answer;
  }

  function ensurePanel() {
    var panel = document.getElementById(PANEL_ID);
    if (panel) return panel;
    panel = document.createElement("div");
    panel.id = PANEL_ID;
    panel.setAttribute("data-rr", "");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Test results");
    panel.hidden = true;
    panel.innerHTML =
      '<div class="rr-head" data-rr>' +
        '<h2 class="rr-title" data-rr>Test Results</h2>' +
        '<div style="display:flex;align-items:center;gap:8px;" data-rr>' +
          '<button type="button" class="rr-back" data-rr style="padding:8px 14px;border-radius:8px;border:none;background:#dc2626;color:#fff;font-size:13px;font-weight:700;cursor:pointer;">&#8592; Back to Previous Page</button>' +
          '<button type="button" class="rr-close" data-rr>Close</button>' +
        '</div>' +
      '</div>' +
      '<div class="rr-body" data-rr></div>';
    document.body.appendChild(panel);
    panel.querySelector(".rr-close").addEventListener("click", closePanel);
    panel.querySelector(".rr-back").addEventListener("click", function () {
      if (typeof window.__ieltsGoBack === "function") {
        window.__ieltsGoBack();
        return;
      }
      try {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: "IELTS_TEST_BACK" }, window.location.origin);
          return;
        }
      } catch (e) {}
      window.location.href = "/practice";
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) closePanel();
    });
    return panel;
  }

  function closePanel() {
    var panel = document.getElementById(PANEL_ID);
    if (panel) panel.hidden = true;
    document.body.classList.remove("rr-open");
    document.body.style.overflow = "auto";
  }

  function markAll(el) {
    el.querySelectorAll("*").forEach(function (n) { n.setAttribute("data-rr", ""); });
  }

  function render(score, correct, total, timeSpent, results) {
    var panel = ensurePanel();
    var body = panel.querySelector(".rr-body");
    results = Array.isArray(results) ? results : [];
    var incorrect = Math.max(0, (total || 0) - (correct || 0));
    var mins = Math.floor((timeSpent || 0) / 60);
    var secs = ((timeSpent || 0) % 60).toString().padStart(2, "0");

    body.innerHTML =
      '<div class="rr-score">' +
        '<div class="rr-score-value">' + esc(score) + '%</div>' +
        '<div class="rr-score-sub">Overall score &middot; ' + esc(correct) + ' out of ' + esc(total) + ' correct</div>' +
        '<div class="rr-score-time">Time spent: ' + mins + ':' + secs + '</div>' +
      '</div>' +
      '<div class="rr-stats">' +
        '<div class="rr-stat ok"><div class="rr-stat-label">Correct</div><div class="rr-stat-value">' + esc(correct) + '</div></div>' +
        '<div class="rr-stat bad"><div class="rr-stat-label">Incorrect</div><div class="rr-stat-value">' + esc(incorrect) + '</div></div>' +
      '</div>' +
      '<h3 class="rr-section-title">Question-by-question review</h3>' +
      '<div class="rr-list">' +
        results.map(function (r) {
          var ok = !!r.isCorrect;
          return '<div class="rr-card ' + (ok ? "ok" : "bad") + '">' +
            '<div class="rr-card-head">' +
              '<span class="rr-qno">Question ' + esc(r.questionId) + '</span>' +
              '<span class="rr-badge">' + (ok ? "Correct" : "Incorrect") + '</span>' +
            '</div>' +
            '<div class="rr-row ' + (ok ? "correct" : "wrong") + '">' +
              '<span class="rr-row-label">Your answer</span>' +
              '<span class="rr-row-value">' + esc(fmtAnswer(r.userAnswer, r.questionType)) + '</span>' +
            '</div>' +
            '<div class="rr-row correct">' +
              '<span class="rr-row-label">Correct answer</span>' +
              '<span class="rr-row-value">' + esc(r.correctAnswer) + '</span>' +
            '</div>' +
            (r.explanation ? '<div class="rr-exp"><strong>Explanation:</strong> ' + r.explanation + '</div>' : '') +
          '</div>';
        }).join('') +
      '</div>';

    markAll(panel);
    panel.hidden = false;
    document.body.classList.add("rr-open");
    body.scrollTop = 0;
  }

  function install() {
    // Neutralise the legacy overlapping modal.
    var legacy = document.getElementById("results-modal");
    if (legacy) {
      legacy.classList.add("hidden");
      legacy.style.display = "none";
    }
    window.showResults = render;
    ensurePanel();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", install);
  } else {
    install();
  }
  // Run last so it wins over the page's own DOMContentLoaded wiring.
  window.addEventListener("load", install);
})();
