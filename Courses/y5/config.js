// =========================================================================
// courses/y5/config.js — White Rose Year 5 + Year 4 Recap Configuration
// =========================================================================
window.COURSE_CONFIGS = window.COURSE_CONFIGS || {};

(function () {
  function getBankList() {
    if (Array.isArray(window.MASTER_QUEST_BANK) && window.MASTER_QUEST_BANK.length) {
      return window.MASTER_QUEST_BANK;
    }
    return Object.values(window.MASTER_QUESTION_BANK || {});
  }

  function isYear4Recap(q) {
    if (!q) return false;
    var id = String(q.id || '').toLowerCase();
    return Number(q.year) === 4 || id.indexOf('y4-recap-') === 0;
  }

  function isWhiteRoseY5(q) {
    if (!q) return false;
    var id = String(q.id || '').toLowerCase();
    return id.indexOf('wr-y5-') === 0;
  }

  function inferY5Unit(q) {
    if (q.unit) return q.unit;
    var text = (String(q.id || '') + ' ' + String(q.topic || '') + ' ' + String(q.title || '')).toLowerCase();
    if (text.indexOf('pv') !== -1 || text.indexOf('place') !== -1 || text.indexOf('roman') !== -1 || text.indexOf('rounding') !== -1) {
      return 'Unit 1: Place Value (to 1,000,000)';
    }
    if (text.indexOf('add') !== -1 || text.indexOf('sub') !== -1) {
      return 'Unit 2: Addition & Subtraction';
    }
    if (text.indexOf('prime') !== -1 || text.indexOf('square') !== -1 || text.indexOf('cube') !== -1 || text.indexOf('factor') !== -1 || text.indexOf('mul') !== -1 || text.indexOf('div') !== -1) {
      return 'Unit 3: Multiplication & Division';
    }
    if (text.indexOf('perim') !== -1 || text.indexOf('area') !== -1 || text.indexOf('vol') !== -1 || text.indexOf('converting') !== -1) {
      return 'Unit 5: Perimeter, Area, Converting Units & Volume';
    }
    if (q.domain === 'Shape') return 'Unit 6: Angles, Shape & Position';
    if (q.domain === 'Data') return 'Unit 7: Statistics & Negative Numbers';
    return 'Unit 4: Fractions, Decimals & Percentages';
  }

  function unitSortRank(obj) {
    if (obj.isPractical || obj.tier === 'practical') return -1;
    if (obj.isRecap || obj.tier === 'recap') return 0;
    var match = String(obj.unit || '').match(/Unit\s*(\d+)/i);
    return match ? Number(match[1]) : 99;
  }

  function buildObjectives() {
    var bankList = getBankList();
    var seenIds = {};
    var objectives = [];

    function pushObj(entry) {
      if (!entry || !entry.id || seenIds[entry.id]) return;
      seenIds[entry.id] = true;
      objectives.push(entry);
    }

    // 1. Practical quests (if present in bank)
    bankList
      .filter(function (q) {
        return q && (q.isPractical || q.tier === 'practical') && (!q.year || Number(q.year) === 5);
      })
      .forEach(function (q) {
        pushObj({ id: q.id, unit: 'Practical', tier: 'practical', isPractical: true });
      });

    // 2. Year 4 Prior-Knowledge Recap (from bank/y4-recap.js)
    bankList
      .filter(isYear4Recap)
      .forEach(function (q) {
        pushObj({
          id: q.id,
          unit: 'Recap: ' + (q.domain || 'General'),
          tier: 'recap',
          isRecap: true
        });
      });

    // 3. White Rose Year 5 Core & Extended Objectives (from bank/whiterose-y5-y6.js)
    bankList
      .filter(isWhiteRoseY5)
      .forEach(function (q) {
        var isExt = Boolean(q.isExtension || String(q.tier || '').toLowerCase().indexOf('ext') !== -1);
        pushObj({
          id: q.id,
          unit: inferY5Unit(q),
          tier: isExt ? 'extension' : 'core',
          isExtension: isExt
        });
      });

    objectives.sort(function (a, b) {
      return unitSortRank(a) - unitSortRank(b);
    });

    return objectives;
  }

  var cachedObjectives = null;

  var y5Config = {
    id: 'y5',
    yearBadge: 'Year 5',
    label: 'Year 5',
    subtitle: 'White Rose Year 5 Curriculum • Year 4 Recap, Core & Extended',
    storageKey: 'mq_save_y5_v1',
    currency: 'HK$',
    domains: ['Number', 'Shape', 'Data'],
    units: [
      { id: 'Unit 1: Place Value (to 1,000,000)', label: 'Unit 1: Place Value (to 1,000,000)' },
      { id: 'Unit 2: Addition & Subtraction', label: 'Unit 2: Addition & Subtraction' },
      { id: 'Unit 3: Multiplication & Division', label: 'Unit 3: Multiplication & Division' },
      { id: 'Unit 4: Fractions, Decimals & Percentages', label: 'Unit 4: Fractions, Decimals & Percentages' },
      { id: 'Unit 5: Perimeter, Area, Converting Units & Volume', label: 'Unit 5: Perimeter, Area, Converting Units & Volume' },
      { id: 'Unit 6: Angles, Shape & Position', label: 'Unit 6: Angles, Shape & Position' },
      { id: 'Unit 7: Statistics & Negative Numbers', label: 'Unit 7: Statistics & Negative Numbers' }
    ],
    get objectives() {
      if (!cachedObjectives || cachedObjectives.length === 0) {
        cachedObjectives = buildObjectives();
      }
      return cachedObjectives;
    }
  };

  window.COURSE_CONFIGS['y5'] = y5Config;
  if (typeof window.registerCourse === 'function') {
    window.registerCourse('y5', y5Config);
  }
})();