// Pure award calculation. Analytics.record owns commits and persists the ledger.
(function (root) {
  'use strict';
  function isLearning(kind) {
    return ['lesson', 'station', 'review', 'story'].includes(kind);
  }

  function award(previous, {kind, correct, support, day}) {
    const eligible = isLearning(kind);
    const independent = correct && eligible && !support;
    const xp = independent && !previous.independent ? 20 : 0;
    const practice = correct && (eligible || kind === 'game') && !xp && previous.practiceDay !== day ? 2 : 0;
    return {xp, practice, independent};
  }

  root.Rewards = {award, isLearning};
  if (typeof module === 'object' && module.exports) module.exports = root.Rewards;
})(globalThis);
