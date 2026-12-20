// =========================================================================
// COURSE CONFIGURATION — YEAR 8 MYP MATHEMATICS (HK$ EDITION)
// =========================================================================

if (Array.isArray(window.Y8_QUESTS)) {
  registerQuests(window.Y8_QUESTS);
}

registerCourse('y8', {
  id: 'y8',
  label: 'Year 8 MYP',
  subtitle: 'MYP Year 3 • Practical, Y7 Recap, Core & Extended Objectives',
  currency: 'HK$',
  domains: ['Number', 'Algebra', 'Shape', 'Data', 'Practical'],
  units: [
    { id: 'Indices, Standard Form & Percentages', label: 'Unit 1: Indices, Standard Form & Percentages' },
    { id: 'Linear Equations & Sequences', label: 'Unit 2: Linear Equations & Sequences' },
    { id: 'Linear Graphs', label: 'Unit 3: Linear Graphs' },
    { id: 'Circles, Prisms & Transformations', label: 'Unit 4: Circles, Prisms & Transformations' },
    { id: 'Statistics & Probability', label: 'Unit 5: Statistics & Probability' }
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

    // 2. RECAP: Year 7 Core prior knowledge
    ...window.MASTER_QUEST_BANK
      .filter(q => q.year === 7 && !q.isExtension && !String(q.tier || '').toLowerCase().includes('ext'))
      .map(q => ({
        id: q.id,
        unit: `Recap: ${q.domain}`,
        tier: 'recap',
        isRecap: true
      })),

    // 3. CORE & EXTENDED: Year 8 objectives
    ...window.MASTER_QUEST_BANK
      .filter(q => q.year === 8)
      .map(q => {
        const isExt = Boolean(q.isExtension || String(q.tier || '').toLowerCase().includes('ext'));
        return {
          id: q.id,
          unit: q.domain === 'Number'
            ? 'Indices, Standard Form & Percentages'
            : q.domain === 'Algebra'
              ? 'Linear Equations & Sequences'
              : q.domain === 'Shape'
                ? 'Circles, Prisms & Transformations'
                : 'Statistics & Probability',
          tier: isExt ? 'extension' : 'core',
          isExtension: isExt
        };
      }),

    ...(Array.isArray(window.Y8_QUESTS) ? window.Y8_QUESTS.map(q => q.id) : [])
  ]
});