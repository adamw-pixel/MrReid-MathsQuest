// =========================================================================
// courses/y7/config.js — Year 7 MYP Mathematics Configuration (HK$ Edition)
// =========================================================================
window.COURSE_CONFIGS = window.COURSE_CONFIGS || {};

(function () {
  // Tag any quests inside window.Y7_QUESTS with year: 7 before sweeping
  if (Array.isArray(window.Y7_QUESTS)) {
    window.Y7_QUESTS.forEach(q => {
      if (q && !q.year) q.year = 7;
    });
    if (typeof window.registerQuests === 'function') {
      window.registerQuests(window.Y7_QUESTS);
    }
  }

  // Combine MASTER_QUEST_BANK, MASTER_QUESTION_BANK, and Y7_QUESTS
  const combinedMap = new Map();
  const addItems = (list) => {
    if (!list) return;
    const arr = Array.isArray(list) ? list : Object.values(list);
    arr.forEach(q => {
      if (q && q.id && !combinedMap.has(q.id)) {
        combinedMap.set(q.id, q);
      }
    });
  };

  addItems(window.MASTER_QUEST_BANK);
  addItems(window.MASTER_QUESTION_BANK);
  addItems(window.Y7_QUESTS);

  const bankList = Array.from(combinedMap.values());

  function matchesYr(q, yr) {
    if (!q) return false;
    if (Number(q.year) === yr || Number(q.grade) === yr || Number(q.gradeNum) === yr) return true;
    if (Array.isArray(q.years) && q.years.map(Number).includes(yr)) return true;
    if (Array.isArray(q.grades) && q.grades.map(Number).includes(yr)) return true;

    const lvl = String(q.level || q.course || q.myp || '').toLowerCase();
    if (lvl === `y${yr}` || lvl === `year ${yr}` || (yr === 7 && lvl === 'myp2')) return true;

    const id = String(q.id || '').toLowerCase();
    return (
      id.startsWith(`y${yr}-`) ||
      id.startsWith(`y${yr}_`) ||
      id.startsWith(`wr-y${yr}-`) ||
      id.startsWith(`myp-y${yr}-`) ||
      id.includes(`-y${yr}-`)
    );
  }

  function mapY7Unit(q) {
    if (q.unit && typeof q.unit === 'string' && q.unit.startsWith('Unit ')) return q.unit;
    const text = `${q.id || ''} ${q.topic || ''} ${q.title || ''} ${q.subtopic || ''}`.toLowerCase();
    if (text.includes('frac') || text.includes('dec') || text.includes('pct') || text.includes('percent') || text.includes('ratio') || text.includes('prop')) {
      return 'Unit 2: Fractions, Percentages & Ratio';
    }
    if (q.domain === 'Algebra' || text.includes('alg') || text.includes('expr') || text.includes('eq') || text.includes('seq') || text.includes('graph') || text.includes('coord')) {
      return 'Unit 3: Algebraic Expressions & Equations';
    }
    if (q.domain === 'Shape' || text.includes('angle') || text.includes('area') || text.includes('vol') || text.includes('perim') || text.includes('shape') || text.includes('geom')) {
      return 'Unit 4: Angles, Area & Volume';
    }
    if (q.domain === 'Data' || text.includes('data') || text.includes('stat') || text.includes('prob') || text.includes('mean') || text.includes('chart')) {
      return 'Unit 5: Data & Probability';
    }
    return 'Unit 1: Directed Numbers & Factors';
  }

  function unitSortRank(obj) {
    if (obj.isPractical || obj.tier === 'practical') return -1;
    if (obj.isRecap || obj.tier === 'recap') return 0;
    const match = String(obj.unit || '').match(/Unit\s*(\d+)/i);
    return match ? Number(match[1]) : 99;
  }

  const seenIds = new Set();
  const objectives = [];

  function pushObj(entry) {
    if (!entry || !entry.id || seenIds.has(entry.id)) return;
    seenIds.add(entry.id);
    objectives.push(entry);
  }

  // 1. PRACTICAL MATHS
  bankList
    .filter(q => q && (q.isPractical || q.tier === 'practical'))
    .forEach(q => pushObj({
      id: q.id,
      unit: 'Practical Maths',
      tier: 'practical',
      isPractical: true
    }));

  // 2. RECAP: Year 6 Core prior knowledge
  bankList
    .filter(q => matchesYr(q, 6) && !q.isExtension && !String(q.tier || '').toLowerCase().includes('ext'))
    .forEach(q => pushObj({
      id: q.id,
      unit: `Recap: ${q.domain || 'General'}`,
      tier: 'recap',
      isRecap: true
    }));

  // 3. CORE & EXTENDED: Year 7 objectives
  bankList
    .filter(q => matchesYr(q, 7))
    .forEach(q => {
      const isExt = Boolean(
        q.isExtension ||
        String(q.tier || '').toLowerCase().includes('ext') ||
        String(q.tier || '').toLowerCase() === 'higher'
      );
      pushObj({
        id: q.id,
        unit: mapY7Unit(q),
        tier: isExt ? 'extension' : 'core',
        isExtension: isExt
      });
    });

  objectives.sort((a, b) => unitSortRank(a) - unitSortRank(b));

  const y7Config = {
    id: 'y7',
    yearBadge: 'Year 7 MYP',
    label: 'Year 7 MYP',
    subtitle: 'MYP Year 2 • Practical, Y6 Recap, Core & Extended Objectives',
    storageKey: 'mq_save_y7_v1',
    currency: 'HK$',
    domains: ['Number', 'Algebra', 'Shape', 'Data'],
    units: [
      { id: 'Unit 1: Directed Numbers & Factors', label: 'Unit 1: Directed Numbers & Factors' },
      { id: 'Unit 2: Fractions, Percentages & Ratio', label: 'Unit 2: Fractions, Percentages & Ratio' },
      { id: 'Unit 3: Algebraic Expressions & Equations', label: 'Unit 3: Algebraic Expressions & Equations' },
      { id: 'Unit 4: Angles, Area & Volume', label: 'Unit 4: Angles, Area & Volume' },
      { id: 'Unit 5: Data & Probability', label: 'Unit 5: Data & Probability' }
    ],
    objectives
  };

  window.COURSE_CONFIGS['y7'] = y7Config;
  if (typeof window.registerCourse === 'function') {
    window.registerCourse('y7', y7Config);
  }
})();