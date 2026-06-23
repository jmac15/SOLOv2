// ============================================================
// SOLO Taxonomy module — shared behaviour (multi-page version)
// Every block below guards against missing elements, since the
// same script.js file is loaded on the landing page and on each
// block page, which only contain a subset of these components.
// ============================================================
(function () {
  'use strict';

  // ---- Per-page outcomes progress tracker ----
  // Each block page contains only its own 3 outcome checkboxes,
  // so this naturally scopes itself per page — no cross-page
  // state or storage is needed.
  var loBoxes = Array.prototype.slice.call(document.querySelectorAll('input[data-lo]'));
  var progressBar = document.getElementById('lo-progress-bar');
  var progressOuter = document.getElementById('lo-progress');
  var progressText = document.getElementById('lo-progress-text');

  if (progressBar && progressOuter && progressText && loBoxes.length) {
    var updateProgress = function () {
      var total = loBoxes.length;
      var checked = loBoxes.filter(function (b) { return b.checked; }).length;
      var pct = total ? Math.round((checked / total) * 100) : 0;
      progressBar.style.width = pct + '%';
      progressOuter.setAttribute('aria-valuenow', String(pct));
      progressText.textContent = checked + ' of ' + total + ' outcomes checked off';
    };
    loBoxes.forEach(function (box) { box.addEventListener('change', updateProgress); });
    updateProgress();
  }

  // ---- "Spot the level" activity (Block 1 only) ----
  var spotAnswers = { a: 'prestructural', b: 'unistructural', c: 'multistructural', d: 'relational', e: 'extended' };
  var checkBtn = document.getElementById('spot-check-btn');
  if (checkBtn) {
    checkBtn.addEventListener('click', function () {
      var correctCount = 0;
      var answeredCount = 0;
      Object.keys(spotAnswers).forEach(function (key) {
        var select = document.getElementById('spot-' + key);
        var feedback = document.getElementById('spot-feedback-' + key);
        if (!select || !feedback) return;
        if (!select.value) { feedback.textContent = ''; return; }
        answeredCount++;
        var isCorrect = select.value === spotAnswers[key];
        if (isCorrect) correctCount++;
        feedback.textContent = isCorrect ? 'Correct.' : 'Not quite — look again at how connected the ideas are.';
        feedback.className = 'spot-feedback ' + (isCorrect ? 'text-success' : 'text-danger');
      });
      var summary = document.getElementById('spot-summary');
      if (summary) {
        summary.textContent = answeredCount === 0
          ? 'Choose a level for each answer above, then check again.'
          : 'You matched ' + correctCount + ' of ' + answeredCount + ' answered correctly. Full explanations are below.';
      }
      var explanations = document.getElementById('spot-explanations');
      if (explanations) explanations.hidden = false;
    });
  }

  // ---- Self-audit result (Block 3 only) ----
  var auditLevels = ['unistructural', 'multistructural', 'relational', 'extended'];
  var auditLabels = { unistructural: 'Unistructural', multistructural: 'Multistructural', relational: 'Relational', extended: 'Extended abstract' };
  var auditBoxes = Array.prototype.slice.call(document.querySelectorAll('input[data-audit]'));
  var auditResult = document.getElementById('audit-result');

  if (auditResult && auditBoxes.length) {
    var updateAudit = function () {
      var highestIndex = -1;
      auditBoxes.forEach(function (box) {
        if (box.checked) {
          var idx = auditLevels.indexOf(box.dataset.audit);
          if (idx > highestIndex) highestIndex = idx;
        }
      });
      auditResult.textContent = highestIndex === -1
        ? 'Tick at least one box above to see your result.'
        : 'Your chosen element currently sits at roughly the ' + auditLabels[auditLevels[highestIndex]] + ' level.';
    };
    auditBoxes.forEach(function (box) { box.addEventListener('change', updateAudit); });
    updateAudit();
  }

  // ---- Reflection mode toggle (Block 3 only) ----
  var modeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-reflection-mode]'));
  var cohortBox = document.getElementById('reflection-cohort');
  var selfPacedBox = document.getElementById('reflection-selfpaced');

  if (modeButtons.length && cohortBox && selfPacedBox) {
    modeButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        modeButtons.forEach(function (b) { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        var mode = btn.getAttribute('data-reflection-mode');
        cohortBox.hidden = mode !== 'cohort';
        selfPacedBox.hidden = mode !== 'selfpaced';
      });
    });
  }
})();
