// =========================================================================
// COURSE CONFIGURATION — IGCSE MATHEMATICS (99 OBJECTIVES, GRADES 1–9)
// =========================================================================

window.COURSE_CONFIGS = window.COURSE_CONFIGS || {};

const igcseGradeUnits = Array.from({ length: 9 }, (_, i) => {
  const g = i + 1;
  return { id: `Grade ${g}`, label: `Grade ${g}` };
});

// Fallback grade map if unified year:10 items are loaded without bank/quests.js
const UNIFIED_IGCSE_GRADES = {
  'igcse-num-surds-simplify': 6,
  'igcse-num-surds-rationalise': 7,
  'igcse-num-frac-neg-indices': 7,
  'igcse-num-upper-lower-bounds': 7,
  'igcse-num-direct-inverse-prop': 7,
  'igcse-alg-diff-two-squares': 5,
  'igcse-alg-rearranging-twice': 7,
  'igcse-alg-completing-square': 8,
  'igcse-alg-quadratic-inequalities': 8,
  'igcse-alg-functions-composite-inverse': 8,
  'igcse-alg-differentiation': 9,
  'igcse-shp-circle-theorems': 7,
  'igcse-shp-arc-sector': 6,
  'igcse-shp-similar-area-volume': 7,
  'igcse-shp-vectors-sine-area': 8,
  'igcse-shp-cones-spheres': 7,
  'igcse-dat-histograms-fd': 7,
  'igcse-dat-cumulative-freq-box': 6,
  'igcse-dat-conditional-prob-trees': 8
};

const igcseCfg = {
  id: 'igcse',
  yearBadge: 'IGCSE (Grades 1–9)',
  label: 'IGCSE (Grades 1–9)',
  subtitle: 'Cambridge / Edexcel IGCSE • Grades 1–5, Grades 3–6 & Grades 5–9',
  storageKey: 'mq_save_igcse_v1',
  currency: 'HK$',
  useGrades: true,
  bankFiles: ['bank/quests.js', 'quests.js'],
  domains: ['Number', 'Algebra', 'Shape', 'Data'],
  units: igcseGradeUnits,
  get objectives() {
    if (Array.isArray(window.QUESTS) && typeof window.registerQuests === 'function') {
      window.registerQuests(window.QUESTS);
    }

    const sourceList = Array.isArray(window.QUESTS) && window.QUESTS.length > 0
      ? window.QUESTS
      : (window.MASTER_QUEST_BANK || []).filter(q =>
          q &&
          !q.isPractical &&
          q.tier !== 'practical' &&
          (q.year === 10 || typeof q.gradeNum === 'number' || String(q.id || '').startsWith('igcse-'))
        );

    return sourceList
      .map(q => {
        const rawGrade = q.gradeNum || q.grade || UNIFIED_IGCSE_GRADES[q.id] || 5;
        const gNum = Math.min(9, Math.max(1, Number(rawGrade)));
        return {
          id: q.id,
          gradeNum: gNum,
          unit: `Grade ${gNum}`,
          tier: gNum >= 6 ? 'extension' : 'core',
          isExtension: gNum >= 6
        };
      })
      .sort((a, b) => a.gradeNum - b.gradeNum);
  }
};

window.COURSE_CONFIGS['igcse'] = igcseCfg;
if (typeof window.registerCourse === 'function') {
  window.registerCourse('igcse', igcseCfg);
}