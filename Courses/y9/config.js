// =========================================================================
// COURSE CONFIGURATION — YEAR 9 MYP MATHEMATICS (HK$ EDITION)
// =========================================================================

if (Array.isArray(window.Y9_QUESTS)) {
  registerQuests(window.Y9_QUESTS);
}

const Y9_EXPLICIT_OBJECTIVES = [
  // Unit 1: Numbers
  { id: 'y9-u1-hcf-lcm', unit: 'Unit 1: Numbers', tier: 'core' },
  { id: 'y9-u1-indices', unit: 'Unit 1: Numbers', tier: 'core' },
  { id: 'y9-u1-standard-form', unit: 'Unit 1: Numbers', tier: 'core' },
  { id: 'y9-u1-percentages', unit: 'Unit 1: Numbers', tier: 'core' },
  { id: 'y9-u1-recurring-decimals', unit: 'Unit 1: Numbers', tier: 'core' },
  { id: 'y9-u1-surds-ext', unit: 'Unit 1: Numbers', tier: 'extension', isExtension: true },

  // Unit 2: Linear Sequences
  { id: 'y9-u2-recurrence-terms', unit: 'Unit 2: Linear Sequences', tier: 'core' },
  { id: 'y9-u2-linear-nth-term', unit: 'Unit 2: Linear Sequences', tier: 'core' },
  { id: 'y9-u2-arithmetic-series-sum', unit: 'Unit 2: Linear Sequences', tier: 'core' },
  { id: 'y9-u2-quad-geom-ext', unit: 'Unit 2: Linear Sequences', tier: 'extension', isExtension: true },

  // Unit 3: Linear Graphs
  { id: 'y9-u3-gradient-line-eq', unit: 'Unit 3: Linear Graphs', tier: 'core' },
  { id: 'y9-u3-parallel-perpendicular', unit: 'Unit 3: Linear Graphs', tier: 'core' },
  { id: 'y9-u3-midpoint-context', unit: 'Unit 3: Linear Graphs', tier: 'core' },
  { id: 'y9-u3-simultaneous-eq', unit: 'Unit 3: Linear Graphs', tier: 'core' },
  { id: 'y9-u3-ineq-parabola-ext', unit: 'Unit 3: Linear Graphs', tier: 'extension', isExtension: true },

  // Unit 4: Algebra
  { id: 'y9-u4-alg-indices', unit: 'Unit 4: Algebra', tier: 'core' },
  { id: 'y9-u4-expand-brackets', unit: 'Unit 4: Algebra', tier: 'core' },
  { id: 'y9-u4-factorise-monic', unit: 'Unit 4: Algebra', tier: 'core' },
  { id: 'y9-u4-sub-rearrange', unit: 'Unit 4: Algebra', tier: 'core' },
  { id: 'y9-u4-equations-proofs', unit: 'Unit 4: Algebra', tier: 'core' },
  { id: 'y9-u4-quad-cubic-exp-ext', unit: 'Unit 4: Algebra', tier: 'extension', isExtension: true },

  // Unit 5: Pythagoras & Trigonometry
  { id: 'y9-u5-similar-triangles', unit: 'Unit 5: Pythagoras & Trig', tier: 'core' },
  { id: 'y9-u5-pythagoras-2d-coords', unit: 'Unit 5: Pythagoras & Trig', tier: 'core' },
  { id: 'y9-u5-pythagoras-3d', unit: 'Unit 5: Pythagoras & Trig', tier: 'core' },
  { id: 'y9-u5-sohcahtoa', unit: 'Unit 5: Pythagoras & Trig', tier: 'core' },
  { id: 'y9-u5-exact-trig-3d-ext', unit: 'Unit 5: Pythagoras & Trig', tier: 'extension', isExtension: true },

  // Unit 6: Statistics
  { id: 'y9-u6-averages-grouped', unit: 'Unit 6: Statistics', tier: 'core' },
  { id: 'y9-u6-charts-diagrams', unit: 'Unit 6: Statistics', tier: 'core' },
  { id: 'y9-u6-sampling-methods', unit: 'Unit 6: Statistics', tier: 'core' }
];

const Y9_EXPLICIT_IDS = new Set(Y9_EXPLICIT_OBJECTIVES.map(o => o.id));

registerCourse('y9', {
  id: 'y9',
  label: 'Year 9 MYP',
  subtitle: 'MYP Year 4 • Practical, Y8 Recap, Units 1–6 Core & Extended',
  currency: 'HK$',
  domains: ['Number', 'Algebra', 'Shape', 'Data', 'Practical'],
  units: [
    { id: 'Unit 1: Numbers', label: 'Unit 1: Numbers', weeks: 6 },
    { id: 'Unit 2: Linear Sequences', label: 'Unit 2: Linear Sequences', weeks: 4 },
    { id: 'Unit 3: Linear Graphs', label: 'Unit 3: Linear Graphs', weeks: 7 },
    { id: 'Unit 4: Algebra', label: 'Unit 4: Algebra', weeks: 7 },
    { id: 'Unit 5: Pythagoras & Trig', label: 'Unit 5: Pythagoras & Trig', weeks: 5 },
    { id: 'Unit 6: Statistics', label: 'Unit 6: Statistics (Optional)', weeks: 3 }
  ],
  objectives: [
    // 1. PRACTICAL MATHS
    ...window.MASTER_QUEST_BANK
      .filter(q => q.isPractical || q.tier === 'practical')
      .map(q => ({
        id: q.id,
        unit: 'Practical Maths',
        tier: 'practical',
        isPractical: true
      })),

    // 2. RECAP: Year 8 Core prior knowledge
    ...window.MASTER_QUEST_BANK
      .filter(q => q.year === 8 && !q.isExtension && !String(q.tier || '').toLowerCase().includes('ext'))
      .map(q => ({
        id: q.id,
        unit: `Recap: ${q.domain}`,
        tier: 'recap',
        isRecap: true
      })),

    // 3. CORE & EXTENDED: Year 9 explicit units + catch-all for any extra Year 9 bank items
    ...Y9_EXPLICIT_OBJECTIVES,
    ...window.MASTER_QUEST_BANK
      .filter(q => q.year === 9 && !Y9_EXPLICIT_IDS.has(q.id))
      .map(q => {
        const isExt = Boolean(q.isExtension || String(q.tier || '').toLowerCase().includes('ext'));
        return {
          id: q.id,
          unit: q.domain === 'Number'
            ? 'Unit 1: Numbers'
            : q.domain === 'Algebra'
              ? 'Unit 4: Algebra'
              : q.domain === 'Shape'
                ? 'Unit 5: Pythagoras & Trig'
                : 'Unit 6: Statistics',
          tier: isExt ? 'extension' : 'core',
          isExtension: isExt
        };
      })
  ]
});