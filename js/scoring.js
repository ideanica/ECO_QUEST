/* ============================================================
   ECO QUEST – scoring.js
   Aturan poin, bonus, persentase, dan bintang (fungsi murni).
   ============================================================ */
(function (EQ) {
  'use strict';

  var RULES = {
    correctPoints: 10,
    completionBonus: 50,
    perfectBonus: 30,
    starThresholds: { one: 0.60, two: 0.80, three: 0.95 }
  };

  function stepCountOf(level) {
    return level && Array.isArray(level.steps) ? level.steps.length : 0;
  }

  function getMaxScore(levelOrSteps) {
    var steps = typeof levelOrSteps === 'number' ? levelOrSteps : stepCountOf(levelOrSteps);
    return steps * RULES.correctPoints + RULES.completionBonus + RULES.perfectBonus;
  }

  function calculateStars(score, maxScore) {
    if (!maxScore || maxScore <= 0) return 0;
    var ratio = score / maxScore;
    var t = RULES.starThresholds;
    if (ratio >= t.three - 1e-9) return 3;
    if (ratio >= t.two - 1e-9) return 2;
    if (ratio >= t.one - 1e-9) return 1;
    return 0;
  }

  /**
   * Hitung hasil satu level.
   * @param {Object} p {correct, wrong, completed, stepCount}
   */
  function calculateResult(params) {
    var stepCount = params.stepCount;
    var correct = Math.max(0, params.correct || 0);
    var wrong = Math.max(0, params.wrong || 0);
    var completed = !!params.completed;
    var maxScore = getMaxScore(stepCount);
    var answerPoints = correct * RULES.correctPoints;
    var completionBonus = completed ? RULES.completionBonus : 0;
    var perfectBonus = completed && wrong === 0 && correct === stepCount ? RULES.perfectBonus : 0;
    var score = answerPoints + completionBonus + perfectBonus;
    var percent = maxScore > 0 ? score / maxScore : 0;
    var stars = completed ? calculateStars(score, maxScore) : 0;

    return {
      stepCount: stepCount,
      correct: correct,
      wrong: wrong,
      completed: completed,
      answerPoints: answerPoints,
      completionBonus: completionBonus,
      perfectBonus: perfectBonus,
      score: score,
      maxScore: maxScore,
      percent: percent,
      percentRounded: Math.round(percent * 100),
      stars: stars
    };
  }

  EQ.Scoring = {
    RULES: RULES,
    getMaxScore: getMaxScore,
    calculateStars: calculateStars,
    calculateResult: calculateResult
  };
})(window.EcoQuest = window.EcoQuest || {});
