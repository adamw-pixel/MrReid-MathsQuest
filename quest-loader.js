// =========================================================================
// quest-loader.js — Sweeps all question banks & registers course configs
// Supports Y5, Y6, Y7, Y8, Y9, and IGCSE course configurations seamlessly
// =========================================================================

window.COURSE_CONFIGS = window.COURSE_CONFIGS || {};

window.registerCourse = function (id, cfg) {
  if (!id || !cfg) return;
  const key = String(id).trim();
  window.COURSE_CONFIGS[key] = {
    id: key,
    yearBadge: cfg.yearBadge || cfg.label || key.toUpperCase(),
    label: cfg.label || cfg.yearBadge || key.toUpperCase(),
    subtitle: cfg.subtitle || 'Practical, Recap, Core & Extended Objectives',
    storageKey: cfg.storageKey || `mq_save_${key}_v1`,
    ...cfg
  };
};

if (!Array.isArray(window.MASTER_QUEST_BANK)) {
  const existing = window.MASTER_QUEST_BANK && typeof window.MASTER_QUEST_BANK === 'object'
    ? Object.values(window.MASTER_QUEST_BANK)
    : [];
  window.MASTER_QUEST_BANK = existing;
}

window.registerQuests = function (list) {
  if (!list) return;
  const items = Array.isArray(list) ? list : Object.values(list);
  const seen = new Set(window.MASTER_QUEST_BANK.map(q => q && q.id).filter(Boolean));
  items.forEach(q => {
    if (q && q.id && !seen.has(q.id)) {
      window.MASTER_QUEST_BANK.push(q);
      seen.add(q.id);
    }
  });
};

// 1. Sweep all unified strand banks (Number, Algebra, Shape, Data)
[
  window.UNIFIED_NUMBER_BANK,
  window.UNIFIED_ALGEBRA_BANK,
  window.UNIFIED_SHAPE_BANK,
  window.UNIFIED_DATA_BANK,
  window.UNIFIED_NUMBER_QUESTION_BANK,
  window.UNIFIED_ALGEBRA_QUESTION_BANK,
  window.UNIFIED_SHAPE_QUESTION_BANK,
  window.UNIFIED_DATA_QUESTION_BANK
].forEach(bank => {
  if (bank) window.registerQuests(bank);
});

// 2. Sweep object-based & year-specific banks
[
  window.MASTER_QUESTION_BANK,
  window.PRACTICAL_QUESTS,
  window.PRACTICAL_BANK,
  window.Y4_RECAP_QUESTS,
  window.Y4_QUESTS,
  window.WHITEROSE_Y5_Y6_BANK,
  window.Y5_QUESTS,
  window.Y6_QUESTS,
  window.Y7_QUESTS,
  window.Y8_QUESTS,
  window.Y9_QUESTS,
  window.IGCSE_QUESTS,
  window.QUESTS
].forEach(bank => {
  if (bank) window.registerQuests(bank);
});

// 3. Helper used by course configs to match quests to a target year or IGCSE
window.matchesYear = function (q, targetYear) {
  if (!q) return false;
  const target = String(targetYear).toLowerCase();

  if (target === 'igcse') {
    if (Number(q.year) === 10 || String(q.year || '').toLowerCase() === 'igcse' || q.isIgcse) return true;
    if (Array.isArray(q.years) && q.years.some(y => Number(y) === 10 || String(y).toLowerCase() === 'igcse')) return true;
    const id = String(q.id || '').toLowerCase();
    return id.startsWith('igcse-') || id.startsWith('ig-');
  }

  const numTarget = Number(targetYear);
  if (Number(q.year) === numTarget) return true;
  if (Array.isArray(q.years) && q.years.map(Number).includes(numTarget)) return true;

  const id = String(q.id || '').toLowerCase();
  return (
    id.startsWith(`y${numTarget}-`) ||
    id.startsWith(`wr-y${numTarget}-`) ||
    id.startsWith(`myp-y${numTarget}-`)
  );
};