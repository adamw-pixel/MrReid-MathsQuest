// =========================================================================
// courses/y6/config.js — Year 6 Mathematics Configuration
// =========================================================================
window.COURSE_CONFIGS = window.COURSE_CONFIGS || {};

(function () {
  const bankList = Array.isArray(window.MASTER_QUEST_BANK)
    ? window.MASTER_QUEST_BANK
    : Object.values(window.MASTER_QUESTION_BANK || {});

  function matchesYr(q, yr) {
    if (!q) return false;
    if (Number(q.year) === yr) return true;
    if (Array.isArray(q.years) && q.years.map(Number).includes(yr)) return true;
    const id = String(q.id || '').toLowerCase();
    return id.startsWith(`y${yr}-`) || id.startsWith(`wr-y${yr}-`);
  }

  function inferY6Unit(q) {
    if (q.unit) return q.unit;
    const text = `${q.id || ''} ${q.topic || ''} ${q.title || ''}`.toLowerCase();
    if (text.includes('place-value') || text.includes('place value') || text.includes('rounding') || text.includes('bidmas') || text.includes('four-ops') || text.includes('factor') || text.includes('prime')) {
      return 'Unit 1: Place Value & Four Operations';
    }
    if (text.includes('ratio') || q.domain === 'Algebra') {
      return 'Unit 3: Ratio & Algebra';
    }
    if (text.includes('area') || text.includes('volume') || text.includes('perim') || text.includes('unit') || text.includes('metric')) {
      return 'Unit 4: Area, Perimeter, Volume & Units';
    }
    if (q.domain === 'Shape' || q.domain === 'Data') {
      return 'Unit 5: Shape, Coordinates & Statistics';
    }
    return 'Unit 2: Fractions, Decimals & Percentages';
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

  // 1. Practical quests (if present)
  bankList
    .filter(q => q && (q.isPractical || q.tier === 'practical') && (!q.year || matchesYr(q, 6)))
    .forEach(q => pushObj({ id: q.id, unit: 'Practical', tier: 'practical', isPractical: true }));

  // 2. Year 5 Core Prior-Knowledge Recap
  bankList
    .filter(q => matchesYr(q, 5) && !q.isExtension && !String(q.tier || '').toLowerCase().includes('ext'))
    .forEach(q => pushObj({
      id: q.id,
      unit: `Recap: ${q.domain || 'General'}`,
      tier: 'recap',
      isRecap: true
    }));

  // 3. Year 6 Core & Extended Objectives
  bankList
    .filter(q => matchesYr(q, 6))
    .forEach(q => {
      const isExt = Boolean(q.isExtension || String(q.tier || '').toLowerCase().includes('ext'));
      pushObj({
        id: q.id,
        unit: inferY6Unit(q),
        tier: isExt ? 'extension' : 'core',
        isExtension: isExt
      });
    });

  objectives.sort((a, b) => unitSortRank(a) - unitSortRank(b));

  const y6Config = {
    id: 'y6',
    yearBadge: 'Year 6',
    label: 'Year 6',
    subtitle: 'Year 5 Prior-Knowledge Recap, Core & Extended Objectives',
    storageKey: 'mq_save_y6_v1',
    currency: 'HK$',
    domains: ['Number', 'Algebra', 'Shape', 'Data'],
    units: [
      { id: 'Unit 1: Place Value & Four Operations', label: 'Unit 1: Place Value & Four Operations' },
      { id: 'Unit 2: Fractions, Decimals & Percentages', label: 'Unit 2: Fractions, Decimals & Percentages' },
      { id: 'Unit 3: Ratio & Algebra', label: 'Unit 3: Ratio & Algebra' },
      { id: 'Unit 4: Area, Perimeter, Volume & Units', label: 'Unit 4: Area, Perimeter, Volume & Units' },
      { id: 'Unit 5: Shape, Coordinates & Statistics', label: 'Unit 5: Shape, Coordinates & Statistics' }
    ],
    objectives
  };

  window.COURSE_CONFIGS['y6'] = y6Config;
  if (typeof window.registerCourse === 'function') {
    window.registerCourse('y6', y6Config);
  }
})();