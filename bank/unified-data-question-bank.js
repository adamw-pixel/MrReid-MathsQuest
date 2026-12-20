/**
 * UNIFIED MATHEMATICS QUESTION BANK — DATA, STATISTICS & PROBABILITY (YEARS 5 – 10 / IGCSE)
 * ==========================================================================================
 * Complete Audited High-Variety Edition (21 Objectives • Year 5 through IGCSE Grade 9)
 * Consolidates Year 5–9 Data, Statistics & Probability with all 18 IGCSE Data objectives,
 * inline SVG data visualizers, and exact/fraction/decimal answer evaluation.
 * Compatible with app_2.js (window.IGCSE_QUESTS) & cross-year `years: [...]` filtering.
 */

(function (global) {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. SELF-CONTAINED MATH, ANTI-REPEAT SHUFFLE, SVG & PARSER HELPERS
  // ---------------------------------------------------------------------------
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const roundTo = (n, dp) => Number(n.toFixed(dp));

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b) {
      [a, b] = [b, a % b];
    }
    return a || 1;
  }

  function simplifyFrac(n, d) {
    if (d < 0) {
      n = -n;
      d = -d;
    }
    const g = gcd(n, d);
    return `${n / g}/${d / g}`;
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pickFresh(questObj, bagKey, items) {
    if (!questObj || !Array.isArray(items) || items.length <= 1) return pick(items);
    questObj._bags = questObj._bags || {};
    let bag = questObj._bags[bagKey];
    const lastKey = `_last_${bagKey}`;
    if (!Array.isArray(bag) || bag.length === 0) {
      bag = shuffleArray(items);
      if (bag.length > 1 && bag[bag.length - 1] === questObj[lastKey]) {
        [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
      }
      questObj._bags[bagKey] = bag;
    }
    const chosen = bag.pop();
    questObj[lastKey] = chosen;
    return chosen;
  }

  function pickMode(questObj, modes) {
    return pickFresh(questObj, 'mode', modes);
  }

  function makeMC(correct, distractors) {
    const cStr = String(correct);
    const unique = [cStr];
    for (const d of distractors) {
      const dStr = String(d);
      if (!unique.includes(dStr)) unique.push(dStr);
      if (unique.length === 4) break;
    }
    let fallback = 1;
    while (unique.length < 4) {
      const cand = `${cStr} (${fallback++})`;
      if (!unique.includes(cand)) unique.push(cand);
    }
    const options = shuffleArray(unique);
    return { options, answerIndex: options.indexOf(cStr) };
  }

  // ---------------------------------------------------------------------------
  // 2. INLINE SVG DATA & PROBABILITY VISUALIZERS
  // ---------------------------------------------------------------------------
  function svgPieChart(deg, labelText) {
    const clampedDeg = Math.max(1, Math.min(359, deg));
    const rad = (clampedDeg - 90) * (Math.PI / 180);
    const x2 = (65 + 48 * Math.cos(rad)).toFixed(1);
    const y2 = (65 + 48 * Math.sin(rad)).toFixed(1);
    const largeArc = clampedDeg > 180 ? 1 : 0;
    return `
      <svg viewBox="0 0 235 130" class="mx-auto h-auto w-full max-w-[235px] rounded-xl bg-white p-2 ring-1 ring-slate-200">
        <circle cx="65" cy="65" r="48" fill="#e2e8f0" stroke="#64748b" stroke-width="1.8"/>
        <path d="M65,65 L65,17 A48,48 0 ${largeArc},1 ${x2},${y2} Z" fill="rgba(20,184,166,0.35)" stroke="#0d9488" stroke-width="2"/>
        <circle cx="132" cy="52" r="6" fill="rgba(20,184,166,0.45)" stroke="#0d9488" stroke-width="1.5"/>
        <text x="144" y="56" fill="#0f766e" font-size="11" font-weight="800">${labelText}</text>
        <circle cx="132" cy="78" r="6" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>
        <text x="144" y="82" fill="#475569" font-size="10.5" font-weight="700">Other</text>
      </svg>
    `;
  }

  function svgVennDiagram(onlyA, both, onlyB, neither, labelA = 'A', labelB = 'B') {
    return `<svg viewBox="0 0 270 150" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <rect x="8" y="8" width="254" height="134" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8"/>
      <text x="18" y="24" font-size="11" font-weight="800" fill="#475569">ξ</text>
      <circle cx="105" cy="76" r="46" fill="#14b8a6" fill-opacity="0.2" stroke="#0d9488" stroke-width="2"/>
      <circle cx="160" cy="76" r="46" fill="#6366f1" fill-opacity="0.2" stroke="#4f46e5" stroke-width="2"/>
      <text x="72" y="26" font-size="11" font-weight="800" fill="#0d9488">${labelA}</text>
      <text x="165" y="26" font-size="11" font-weight="800" fill="#4f46e5">${labelB}</text>
      <text x="84" y="80" font-size="13" font-weight="800" fill="#0f172a">${onlyA}</text>
      <text x="128" y="80" font-size="13" font-weight="800" fill="#0f172a">${both}</text>
      <text x="174" y="80" font-size="13" font-weight="800" fill="#0f172a">${onlyB}</text>
      <text x="232" y="132" font-size="12" font-weight="800" fill="#475569">${neither}</text>
    </svg>`;
  }

  function svgProbTree(p1, p2) {
    const q1 = roundTo(1 - p1, 2);
    const q2 = roundTo(1 - p2, 2);
    return `<svg viewBox="0 0 280 155" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <circle cx="24" cy="78" r="4" fill="#0f172a"/>
      <line x1="24" y1="78" x2="115" y2="40" stroke="#0d9488" stroke-width="2"/>
      <line x1="24" y1="78" x2="115" y2="116" stroke="#64748b" stroke-width="2"/>
      <text x="64" y="50" font-size="10.5" font-weight="800" fill="#0d9488">${p1}</text>
      <text x="64" y="112" font-size="10.5" font-weight="800" fill="#475569">${q1}</text>
      <text x="120" y="44" font-size="11" font-weight="800" fill="#0f172a">A</text>
      <text x="120" y="120" font-size="11" font-weight="800" fill="#0f172a">A′</text>
      <line x1="135" y1="40" x2="225" y2="20" stroke="#4f46e5" stroke-width="2"/>
      <line x1="135" y1="40" x2="225" y2="60" stroke="#64748b" stroke-width="2"/>
      <text x="175" y="23" font-size="10.5" font-weight="800" fill="#4f46e5">${p2}</text>
      <text x="175" y="62" font-size="10.5" font-weight="800" fill="#475569">${q2}</text>
      <text x="232" y="24" font-size="11" font-weight="800" fill="#0f172a">B</text>
      <text x="232" y="64" font-size="11" font-weight="800" fill="#0f172a">B′</text>
      <line x1="135" y1="116" x2="225" y2="96" stroke="#4f46e5" stroke-width="2"/>
      <line x1="135" y1="116" x2="225" y2="136" stroke="#64748b" stroke-width="2"/>
      <text x="175" y="99" font-size="10.5" font-weight="800" fill="#4f46e5">${p2}</text>
      <text x="175" y="138" font-size="10.5" font-weight="800" fill="#475569">${q2}</text>
      <text x="232" y="100" font-size="11" font-weight="800" fill="#0f172a">B</text>
      <text x="232" y="140" font-size="11" font-weight="800" fill="#0f172a">B′</text>
    </svg>`;
  }

  function svgProbTreeFrac(r, b) {
    const tot = r + b;
    const pR = `${r}/${tot}`;
    const pB = `${b}/${tot}`;
    return `<svg viewBox="0 0 285 155" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <circle cx="24" cy="78" r="4" fill="#0f172a"/>
      <line x1="24" y1="78" x2="115" y2="40" stroke="#e11d48" stroke-width="2"/>
      <line x1="24" y1="78" x2="115" y2="116" stroke="#2563eb" stroke-width="2"/>
      <text x="62" y="50" font-size="10.5" font-weight="800" fill="#e11d48">${pR}</text>
      <text x="62" y="112" font-size="10.5" font-weight="800" fill="#2563eb">${pB}</text>
      <text x="120" y="44" font-size="11" font-weight="800" fill="#0f172a">R</text>
      <text x="120" y="120" font-size="11" font-weight="800" fill="#0f172a">B</text>
      <line x1="135" y1="40" x2="225" y2="20" stroke="#e11d48" stroke-width="2"/>
      <line x1="135" y1="40" x2="225" y2="60" stroke="#2563eb" stroke-width="2"/>
      <text x="172" y="23" font-size="10.5" font-weight="800" fill="#e11d48">${pR}</text>
      <text x="172" y="62" font-size="10.5" font-weight="800" fill="#2563eb">${pB}</text>
      <text x="232" y="24" font-size="11" font-weight="800" fill="#0f172a">R</text>
      <text x="232" y="64" font-size="11" font-weight="800" fill="#0f172a">B</text>
      <line x1="135" y1="116" x2="225" y2="96" stroke="#e11d48" stroke-width="2"/>
      <line x1="135" y1="116" x2="225" y2="136" stroke="#2563eb" stroke-width="2"/>
      <text x="172" y="99" font-size="10.5" font-weight="800" fill="#e11d48">${pR}</text>
      <text x="172" y="138" font-size="10.5" font-weight="800" fill="#2563eb">${pB}</text>
      <text x="232" y="100" font-size="11" font-weight="800" fill="#0f172a">R</text>
      <text x="232" y="140" font-size="11" font-weight="800" fill="#0f172a">B</text>
    </svg>`;
  }

  function svgBagCounters(label1, count1, color1, label2, count2, color2) {
    return `<svg viewBox="0 0 240 120" class="mx-auto h-28 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <rect x="35" y="15" width="170" height="90" rx="16" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="80" cy="55" r="16" fill="${color1}" fill-opacity="0.85"/>
      <text x="80" y="60" font-size="13" font-weight="900" fill="#ffffff" text-anchor="middle">${count1}</text>
      <text x="80" y="88" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">${label1}</text>
      <circle cx="160" cy="55" r="16" fill="${color2}" fill-opacity="0.85"/>
      <text x="160" y="60" font-size="13" font-weight="900" fill="#ffffff" text-anchor="middle">${count2}</text>
      <text x="160" y="88" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">${label2}</text>
    </svg>`;
  }

  function svgBoxPlot(minV, lq, med, uq, maxV) {
    const scale = (v) => 25 + ((v - minV) / Math.max(1, maxV - minV)) * 210;
    const xMin = scale(minV), xLq = scale(lq), xMed = scale(med), xUq = scale(uq), xMax = scale(maxV);
    return `<svg viewBox="0 0 260 125" class="mx-auto h-32 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <line x1="${xMin}" y1="55" x2="${xLq}" y2="55" stroke="#0f172a" stroke-width="2"/>
      <line x1="${xUq}" y1="55" x2="${xMax}" y2="55" stroke="#0f172a" stroke-width="2"/>
      <line x1="${xMin}" y1="42" x2="${xMin}" y2="68" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="${xMax}" y1="42" x2="${xMax}" y2="68" stroke="#0f172a" stroke-width="2.2"/>
      <rect x="${xLq}" y="34" width="${xUq - xLq}" height="42" fill="#14b8a6" fill-opacity="0.22" stroke="#0d9488" stroke-width="2.2"/>
      <line x1="${xMed}" y1="34" x2="${xMed}" y2="76" stroke="#e11d48" stroke-width="2.6"/>
      <text x="${xMin}" y="94" font-size="10.5" font-weight="800" fill="#0f172a" text-anchor="middle">${minV}</text>
      <text x="${xLq}" y="25" font-size="10.5" font-weight="800" fill="#0d9488" text-anchor="middle">${lq}</text>
      <text x="${xMed}" y="94" font-size="10.5" font-weight="800" fill="#e11d48" text-anchor="middle">${med}</text>
      <text x="${xUq}" y="25" font-size="10.5" font-weight="800" fill="#0d9488" text-anchor="middle">${uq}</text>
      <text x="${xMax}" y="94" font-size="10.5" font-weight="800" fill="#0f172a" text-anchor="middle">${maxV}</text>
    </svg>`;
  }

  function svgCumulativeFreq(n) {
    return `<svg viewBox="0 0 240 140" class="mx-auto h-32 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <line x1="40" y1="15" x2="40" y2="115" stroke="#64748b" stroke-width="1.8"/>
      <line x1="40" y1="115" x2="215" y2="115" stroke="#64748b" stroke-width="1.8"/>
      <path d="M 40 115 Q 115 108 140 65 T 205 20" fill="none" stroke="#4f46e5" stroke-width="2.6"/>
      <text x="34" y="24" font-size="10.5" font-weight="800" fill="#0f172a" text-anchor="end">${n}</text>
      <text x="34" y="118" font-size="10.5" font-weight="800" fill="#0f172a" text-anchor="end">0</text>
      <text x="128" y="132" font-size="10.5" font-weight="800" fill="#475569" text-anchor="middle">Cumulative Frequency (N = ${n})</text>
    </svg>`;
  }

  function svgHistogramBar(cw, fd) {
    return `<svg viewBox="0 0 230 135" class="mx-auto h-32 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <line x1="42" y1="15" x2="42" y2="108" stroke="#64748b" stroke-width="1.8"/>
      <line x1="42" y1="108" x2="205" y2="108" stroke="#64748b" stroke-width="1.8"/>
      <rect x="65" y="34" width="110" height="74" fill="#6366f1" fill-opacity="0.22" stroke="#4f46e5" stroke-width="2.2"/>
      <text x="36" y="38" font-size="10.5" font-weight="800" fill="#4f46e5" text-anchor="end">FD = ${fd}</text>
      <text x="120" y="124" font-size="10.5" font-weight="800" fill="#0f172a" text-anchor="middle">Class Width = ${cw}</text>
    </svg>`;
  }

  // ---------------------------------------------------------------------------
  // 3. UNIVERSAL DATA & PROBABILITY ANSWER EVALUATOR
  // ---------------------------------------------------------------------------
  function parseMathValue(raw) {
    let s = String(raw ?? '').trim().toLowerCase()
      .replace(/^[a-z]\s*=\s*/i, '')
      .replace(/^[$£€]\s*/, '')
      .replace(/hk\$/gi, '')
      .replace(/\s+/g, '')
      .replace(/−|–|—/g, '-')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/π/g, 'pi')
      .replace(/(?:%|°c|°f|°|deg(?:rees)?|cm[²³23]?|mm[²³23]?|km\/h|km|m|g|kg|pupils|people|minutes|wins|students|codes|meals)$/i, '');
    if (!s) return NaN;
    if (/^[+-]?\d+\/[+-]?\d+$/.test(s)) {
      const [n, d] = s.split('/').map(Number);
      return d !== 0 ? n / d : NaN;
    }
    s = s.replace(/(\d)(pi)/g, '$1*$2').replace(/\bpi\b/g, String(Math.PI));
    if (/[^0-9+\-*/().]/.test(s)) return NaN;
    try {
      const val = Function(`"use strict"; return (${s});`)();
      return typeof val === 'number' && Number.isFinite(val) ? val : NaN;
    } catch {
      return NaN;
    }
  }

  function evaluateDataAnswer(userRaw, expectedRaw, tol = 1e-4) {
    const expList = Array.isArray(expectedRaw) ? expectedRaw : [expectedRaw];
    const uStr = String(userRaw ?? '').trim().toLowerCase().replace(/\s+/g, '').replace(/−|–|—/g, '-');
    if (!uStr) return false;

    for (const exp of expList) {
      const eStr = String(exp ?? '').trim().toLowerCase().replace(/\s+/g, '').replace(/−|–|—/g, '-');
      if (uStr === eStr) return true;
      const uVal = parseMathValue(uStr);
      const eVal = parseMathValue(eStr);
      if (Number.isFinite(uVal) && Number.isFinite(eVal) && Math.abs(uVal - eVal) <= tol) {
        return true;
      }
    }
    return false;
  }

  // ---------------------------------------------------------------------------
  // 4. UNIFIED DATA QUESTION BANK (21 OBJECTIVES • YEAR 5 – IGCSE GRADE 9)
  // ---------------------------------------------------------------------------
  const UNIFIED_DATA_BANK = [
    // ==================== YEAR 5 ====================
    {
      id: 'y5-stat-line-graphs',
      domain: 'Data',
      year: 5,
      years: [5, 6],
      gradeNum: 1,
      gradeLabel: 'Year 5',
      unit: 'Year 5 • Statistics & Timetables',
      topic: 'Read & Interpret Line Graphs',
      tier: 'foundation',
      title: 'Read & Interpret Line Graphs',
      syllabus: 'Read values, calculate temperature increases/drops, and find the range from a continuous line graph.',
      generate() {
        const t9 = randInt(10, 14);
        const t11 = t9 + randInt(2, 4);
        const t1 = t11 + randInt(3, 6);
        const peakAt3 = Math.random() < 0.5;
        const t3 = peakAt3 ? t1 + randInt(2, 4) : t1 - randInt(1, 3);
        const t5 = Math.min(t1, t3) - randInt(2, 4);
        const temps = [t9, t11, t1, t3, t5];
        const times = ['9am', '11am', '1pm', '3pm', '5pm'];
        const xs = [60, 115, 170, 225, 280];
        const minT = Math.min(...temps) - 2;
        const maxT = Math.max(...temps) + 2;
        const scaleY = 132 / Math.max(8, maxT - minT);
        const ys = temps.map((t) => Math.round(162 - (t - minT) * scaleY));
        const pts = xs.map((x, i) => `${x},${ys[i]}`).join(' ');
        const dots = xs.map((x, i) => `
          <circle cx="${x}" cy="${ys[i]}" r="4.5" fill="#d97706"/>
          <text x="${x}" y="${ys[i] - 9}" fill="#0f172a" font-size="11" font-weight="800" text-anchor="middle">${temps[i]}°</text>
          <text x="${x}" y="182" fill="#334155" font-size="11" font-weight="700" text-anchor="middle">${times[i]}</text>
        `).join('');

        const svg = `<svg viewBox="0 0 320 198" class="mx-auto w-full max-w-md rounded-xl bg-white p-2 ring-1 ring-slate-200">
          <line x1="45" y1="22" x2="45" y2="165" stroke="#94a3b8" stroke-width="2"/>
          <line x1="45" y1="165" x2="295" y2="165" stroke="#94a3b8" stroke-width="2"/>
          <polyline points="${pts}" fill="none" stroke="#0d9488" stroke-width="3"/>
          ${dots}
        </svg>`;

        const mode = pickMode(this, ['diff', 'increase', 'drop']);
        if (mode === 'diff') {
          const hi = Math.max(...temps);
          const lo = Math.min(...temps);
          const ans = hi - lo;
          return {
            mode: 'free',
            visual: svg,
            prompt: 'The line graph shows the temperature during a school day. What is the <b>difference</b> between the warmest and coolest recorded temperatures?',
            expected: [String(ans)],
            displayAnswer: `${ans} °C`,
            formatHint: 'Enter a whole number in °C.',
            hint: `Warmest = ${hi}°C; coolest = ${lo}°C.`,
            solution: `${hi}°C − ${lo}°C = <b>${ans} °C</b>.`
          };
        }
        if (mode === 'increase') {
          const ans = t1 - t9;
          return {
            mode: 'free',
            visual: svg,
            prompt: 'How much did the temperature <b>increase</b> between <b>9am</b> and <b>1pm</b>?',
            expected: [String(ans)],
            displayAnswer: `${ans} °C`,
            formatHint: 'Enter a whole number in °C.',
            hint: `At 9am it was ${t9}°C and at 1pm it reached ${t1}°C.`,
            solution: `${t1}°C − ${t9}°C = <b>${ans} °C</b>.`
          };
        }
        const ans = t1 - t5;
        return {
          mode: 'free',
          visual: svg,
          prompt: 'By how many degrees did the temperature <b>fall</b> between <b>1pm</b> and <b>5pm</b>?',
          expected: [String(ans)],
          displayAnswer: `${ans} °C`,
          formatHint: 'Enter a whole number in °C.',
          hint: `At 1pm it was ${t1}°C and at 5pm it cooled to ${t5}°C.`,
          solution: `${t1}°C − ${t5}°C = <b>${ans} °C</b>.`
        };
      }
    },
    {
      id: 'y5-stat-two-way-tables',
      domain: 'Data',
      year: 5,
      years: [5, 6],
      gradeNum: 1,
      gradeLabel: 'Year 5',
      unit: 'Year 5 • Statistics & Timetables',
      topic: 'Read & Complete Two-Way Tables & Timetables',
      tier: 'foundation',
      title: 'Read & Complete Two-Way Tables & Timetables',
      syllabus: 'Extract and complete missing entries in two-way tables and calculate journey durations or arrival times from timetables.',
      generate() {
        const mode = pickMode(this, ['two_way_total', 'two_way_missing', 'timetable_dur', 'timetable_arr']);
        if (mode === 'two_way_total') {
          const y5Walk = randInt(14, 22), y5Bus = randInt(8, 15);
          const y6Walk = randInt(15, 24), y6Bus = randInt(7, 14);
          const total = y5Walk + y5Bus + y6Walk + y6Bus;
          return {
            mode: 'free',
            prompt: `A two-way table records how pupils travel to school:<br/>• Year 5: <b>${y5Walk}</b> walk, <b>${y5Bus}</b> take the bus<br/>• Year 6: <b>${y6Walk}</b> walk, <b>${y6Bus}</b> take the bus<br/>How many pupils are recorded in <b>total</b>?`,
            expected: [String(total)],
            displayAnswer: `${total} pupils`,
            formatHint: 'Enter a whole number.',
            hint: `Add Year 5 total (${y5Walk + y5Bus}) and Year 6 total (${y6Walk + y6Bus}).`,
            solution: `(${y5Walk} + ${y5Bus}) + (${y6Walk} + ${y6Bus}) = <b>${total} pupils</b>.`
          };
        }
        if (mode === 'two_way_missing') {
          const bSwim = randInt(11, 19), bRun = randInt(9, 17);
          const gSwim = randInt(12, 20), gRun = randInt(8, 16);
          const grandTotal = bSwim + bRun + gSwim + gRun;
          return {
            mode: 'free',
            prompt: `A two-way table of <b>${grandTotal} students</b> shows club choices:<br/>• Boys: <b>${bSwim}</b> Swimming, <b>${bRun}</b> Athletics<br/>• Girls: <b>${gSwim}</b> Swimming, <b>?</b> Athletics<br/>How many girls chose <b>Athletics</b>?`,
            expected: [String(gRun)],
            displayAnswer: `${gRun} girls`,
            formatHint: 'Enter a whole number.',
            hint: `Subtract the three known cells (${bSwim} + ${bRun} + ${gSwim} = ${bSwim + bRun + gSwim}) from ${grandTotal}.`,
            solution: `${grandTotal} − (${bSwim} + ${bRun} + ${gSwim}) = <b>${gRun}</b>.`
          };
        }
        const depH = randInt(9, 14);
        const depM = pick([15, 20, 25, 35, 40]);
        const dur = pick([35, 45, 50, 55, 65]);
        const totalM = depM + dur;
        const arrH = depH + Math.floor(totalM / 60);
        const arrM = totalM % 60;
        const depStr = `${String(depH).padStart(2, '0')}:${String(depM).padStart(2, '0')}`;
        const arrStr = `${String(arrH).padStart(2, '0')}:${String(arrM).padStart(2, '0')}`;

        if (mode === 'timetable_dur') {
          const hintTxt = totalM < 60
            ? `Both times are in the ${depH}:00 hour: subtract ${depM} minutes from ${arrM} minutes.`
            : `Count on from ${depStr} to ${String(depH + 1).padStart(2, '0')}:00 (${60 - depM} mins), then add ${arrM} mins.`;
          const solTxt = totalM < 60
            ? `${arrM} − ${depM} = <b>${dur} minutes</b>.`
            : `${60 - depM} + ${arrM} = <b>${dur} minutes</b>.`;
          return {
            mode: 'free',
            prompt: `A train leaves Oakham at <b>${depStr}</b> and arrives at Riverside at <b>${arrStr}</b>. How many <b>minutes</b> does the journey take?`,
            expected: [String(dur)],
            displayAnswer: `${dur} minutes`,
            formatHint: 'Enter a whole number in minutes.',
            hint: hintTxt,
            solution: solTxt
          };
        }
        const wrong1 = `${String(arrH).padStart(2, '0')}:${String((arrM + 10) % 60).padStart(2, '0')}`;
        const wrong2 = `${String(depH).padStart(2, '0')}:${String((depM + 20) % 60).padStart(2, '0')}`;
        const wrong3 = `${String(arrH + 1).padStart(2, '0')}:${String(arrM).padStart(2, '0')}`;
        const mc = makeMC(arrStr, [wrong1, wrong2, wrong3]);
        return {
          mode: 'mc',
          prompt: `A bus departs Central Station at <b>${depStr}</b> and the journey lasts <b>${dur} minutes</b>. What time does it arrive?`,
          ...mc,
          displayAnswer: arrStr,
          hint: `Add ${dur} minutes to ${depStr} (60 minutes = 1 hour).`,
          solution: `${depStr} + ${dur} mins = <b>${arrStr}</b>.`
        };
      }
    },

    // ==================== YEAR 6 / GRADE 1–2 ====================
    {
      id: 'y6-stats-mean',
      domain: 'Data',
      year: 6,
      years: [6, 7, 8, 9, 10],
      gradeNum: 2,
      gradeLabel: 'Grade 1–2',
      unit: 'Year 6 & Grade 1–2 • Averages & Charts',
      topic: 'Calculating & Reversing the Arithmetic Mean',
      tier: 'foundation',
      title: 'Calculating the Mean & Reverse Mean',
      syllabus: 'Calculate the arithmetic mean from a list of numbers and find a missing value given the mean.',
      generate() {
        const mode = pickMode(this, ['forward', 'forward', 'missing_val']);
        const count = pick([4, 5]);
        const targetMean = randInt(7, 17);
        const total = count * targetMean;
        const d1 = randInt(1, 4), d2 = randInt(2, 5);
        const rawNums = count === 4
          ? [targetMean - d1, targetMean + d2, targetMean + d1, targetMean - d2]
          : [targetMean - d1, targetMean + d2, targetMean, targetMean + d1, targetMean - d2];
        const nums = shuffleArray(rawNums);
        const actualSum = nums.reduce((a, b) => a + b, 0);

        if (mode === 'forward') {
          return {
            mode: 'free',
            prompt: `Calculate the <b>mean</b> of these ${count} numbers: <b>${nums.join(', ')}</b>`,
            expected: [String(targetMean)],
            displayAnswer: String(targetMean),
            formatHint: 'Enter a whole number.',
            hint: `Total = ${actualSum}. Divide ${actualSum} by ${count}.`,
            solution: `${actualSum} ÷ ${count} = <b>${targetMean}</b>.`
          };
        }
        const known = nums.slice(0, count - 1);
        const missing = nums[count - 1];
        const knownSum = known.reduce((a, b) => a + b, 0);
        return {
          mode: 'free',
          prompt: `The <b>mean</b> of <b>${count} numbers</b> is <b>${targetMean}</b>. ${count - 1} of the numbers are <b>${known.join(', ')}</b>. What is the missing number?`,
          expected: [String(missing)],
          displayAnswer: String(missing),
          formatHint: 'Enter a whole number.',
          hint: `Total sum = ${targetMean} × ${count} = ${total}. Subtract ${knownSum}.`,
          solution: `${total} − ${knownSum} = <b>${missing}</b>.`
        };
      }
    },
    {
      id: 'y6-stats-pie-charts',
      domain: 'Data',
      year: 6,
      years: [6, 7, 8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Grade 3',
      unit: 'Year 6 & Grade 3 • Pie Charts & Data Representation',
      topic: 'Pie Charts (Sector Angles, Frequencies & Percentages)',
      tier: 'foundation',
      title: 'Pie Chart Sector Angles & Frequencies',
      syllabus: 'Calculate pie chart sector angles from frequencies and find frequencies or totals from sector angles and percentages.',
      generate() {
        const mode = pickMode(this, ['freq_to_angle', 'angle_to_freq', 'pct', 'reverse_total']);
        if (mode === 'freq_to_angle') {
          const total = pick([36, 40, 45, 60, 72, 90, 120]);
          const freq = randInt(3, Math.floor(total / 2));
          const deg = roundTo((freq / total) * 360, 1);
          return {
            mode: 'free',
            visual: svgPieChart(deg, `${freq} out of ${total}`),
            prompt: `In a survey of <b>${total}</b> students, <b>${freq}</b> chose Maths. Calculate the pie chart sector angle in degrees.`,
            expected: [String(deg)],
            displayAnswer: `${deg}°`,
            formatHint: 'Enter a number in degrees.',
            hint: `(${freq} ÷ ${total}) × 360°.`,
            solution: `(${freq} ÷ ${total}) × 360° = <b>${deg}°</b>.`
          };
        }
        if (mode === 'angle_to_freq') {
          const angle = pick([30, 36, 40, 45, 60, 72, 90, 120, 144, 150, 180]);
          const den = 360 / gcd(angle, 360);
          const totalPeople = den * randInt(4, 15);
          const ans = (angle / 360) * totalPeople;
          return {
            mode: 'free',
            visual: svgPieChart(angle, `Sector (${angle}°)`),
            prompt: `A pie chart represents <b>${totalPeople} people</b>. The highlighted sector has an angle of <b>${angle}°</b>. How many people does this sector represent?`,
            expected: [String(ans)],
            displayAnswer: `${ans} people`,
            formatHint: 'Enter a whole number.',
            hint: `Multiply (${angle} ÷ 360) × ${totalPeople}.`,
            solution: `(${angle} / 360) × ${totalPeople} = <b>${ans} people</b>.`
          };
        }
        if (mode === 'pct') {
          const totalPupils = pick([60, 80, 120, 160, 200, 240]);
          const pct = pick([15, 20, 25, 30, 35, 40]);
          const ans = (pct / 100) * totalPupils;
          return {
            mode: 'free',
            visual: svgPieChart((pct / 100) * 360, `Football (${pct}%)`),
            prompt: `The pie chart shows the favourite sports of <b>${totalPupils} pupils</b>. The sector for Football is <b>${pct}%</b>. How many pupils chose Football?`,
            expected: [String(ans)],
            displayAnswer: `${ans} pupils`,
            formatHint: 'Enter a whole number.',
            hint: `Calculate ${pct}% of ${totalPupils}.`,
            solution: `${pct}% of ${totalPupils} = <b>${ans} pupils</b>.`
          };
        }
        const angle = pick([60, 72, 90, 120]);
        const fracDen = 360 / angle;
        const partCount = randInt(14, 38);
        const totalSurveyed = partCount * fracDen;
        return {
          mode: 'free',
          visual: svgPieChart(angle, `Tennis (${angle}°)`),
          prompt: `In a survey, <b>${partCount} pupils</b> chose Tennis, shown by a sector of <b>${angle}°</b>. How many pupils took part in the survey <b>altogether</b>?`,
          expected: [String(totalSurveyed)],
          displayAnswer: `${totalSurveyed} pupils`,
          formatHint: 'Enter a whole number.',
          hint: `${angle}° / 360° = 1/${fracDen} of the circle. Multiply ${partCount} × ${fracDen}.`,
          solution: `${partCount} × ${fracDen} = <b>${totalSurveyed} pupils</b>.`
        };
      }
    },

    // ==================== YEAR 7 ====================
    {
      id: 'y7-u6-core-data-types',
      domain: 'Data',
      year: 7,
      years: [7, 8, 9],
      gradeNum: 3,
      gradeLabel: 'Year 7',
      unit: 'Year 7 • Statistical Enquiry & Sampling',
      topic: 'Data Types, Primary/Secondary Data & Sampling',
      tier: 'core',
      title: 'Data Types, Primary/Secondary Data & Sampling',
      syllabus: 'Classify discrete, continuous, qualitative, primary, and secondary data and identify sampling methods.',
      generate() {
        const bank = [
          {
            q: 'Which of the following is an example of <b>continuous numerical data</b>?',
            ans: 'The height of Year 7 students in cm',
            wrong: ['The number of siblings each student has', 'Students’ favourite school subject', 'Shoe sizes (whole/half sizes)']
          },
          {
            q: 'Which of the following is <b>discrete numerical data</b>?',
            ans: 'The number of books borrowed from the library',
            wrong: ['The time taken to run 100 metres', 'Eye colour of students in 7B', 'The mass of apples in grams']
          },
          {
            q: 'A researcher picks every 10th student on the school register starting from a random position. What sampling method is this?',
            ans: 'Systematic sampling',
            wrong: ['Convenience sampling', 'Census', 'Secondary sampling']
          },
          {
            q: 'A student downloads official rainfall records from the Hong Kong Observatory website for a geography project. What type of data is this?',
            ans: 'Secondary data',
            wrong: ['Primary data', 'Discrete qualitative data', 'Census data']
          }
        ];
        const item = pickFresh(this, 'types', bank);
        const mc = makeMC(item.ans, item.wrong);
        return {
          mode: 'mc',
          prompt: item.q,
          ...mc,
          displayAnswer: item.ans,
          hint: 'Discrete data is counted in exact steps; continuous data is measured on a scale.',
          solution: `Correct classification: <b>${item.ans}</b>.`
        };
      }
    },
    {
      id: 'y7-u6-core-averages-charts',
      domain: 'Data',
      year: 7,
      years: [7, 8, 9, 10],
      gradeNum: 2,
      gradeLabel: 'Grade 1–2',
      unit: 'Year 7 & Grade 1–2 • Averages & Spread',
      topic: 'Median, Mode, Range & Mean from Lists',
      tier: 'foundation',
      title: 'Median, Mode & Range from Unordered Lists',
      syllabus: 'Order a data set to find the median, mode, range, or mean.',
      generate() {
        const base = randInt(5, 14);
        const dup = base + randInt(1, 3);
        const v1 = base;
        const v3 = dup + randInt(1, 4);
        const v4 = v3 + randInt(2, 6);
        const sorted = [v1, dup, dup, v3, v4];
        const shuffled = shuffleArray(sorted);
        const ask = pickMode(this, ['median', 'range', 'mode', 'mean']);

        if (ask === 'median') {
          return {
            mode: 'free',
            prompt: `Find the <b>median</b> of: <b>${shuffled.join(', ')}</b>`,
            expected: [String(dup)],
            displayAnswer: String(dup),
            formatHint: 'Enter a whole number.',
            hint: 'Sort the numbers from smallest to largest first and pick the middle value.',
            solution: `Ordered: ${sorted.join(', ')}. Middle value = <b>${dup}</b>.`
          };
        }
        if (ask === 'range') {
          const r = v4 - v1;
          return {
            mode: 'free',
            prompt: `Find the <b>range</b> of: <b>${shuffled.join(', ')}</b>`,
            expected: [String(r)],
            displayAnswer: String(r),
            formatHint: 'Enter a whole number.',
            hint: `Subtract the smallest value (${v1}) from the largest value (${v4}).`,
            solution: `${v4} − ${v1} = <b>${r}</b>.`
          };
        }
        if (ask === 'mode') {
          return {
            mode: 'free',
            prompt: `Find the <b>mode</b> of: <b>${shuffled.join(', ')}</b>`,
            expected: [String(dup)],
            displayAnswer: String(dup),
            formatHint: 'Enter a whole number.',
            hint: 'The mode is the value that appears most frequently.',
            solution: `<b>${dup}</b> appears twice while all other values appear once.`
          };
        }
        const sum = sorted.reduce((a, b) => a + b, 0);
        const mean = roundTo(sum / 5, 1);
        return {
          mode: 'free',
          prompt: `Calculate the <b>mean</b> of: <b>${shuffled.join(', ')}</b>`,
          expected: [String(mean)],
          displayAnswer: String(mean),
          formatHint: 'Enter a number.',
          hint: `Add all 5 numbers (${sum}) and divide by 5.`,
          solution: `${sum} ÷ 5 = <b>${mean}</b>.`
        };
      }
    },

    // ==================== YEAR 8 (PROBABILITY) ====================
    {
      id: 'y8-u6-prob-scale-single-event',
      domain: 'Data',
      year: 8,
      years: [7, 8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Grade 3',
      unit: 'Year 8 & Grade 3 • Probability Foundations',
      topic: 'Probability Scale & Equally Likely Outcomes',
      tier: 'foundation',
      title: 'Probability Scale & Single-Event Probabilities',
      syllabus: 'Calculate probabilities of single equally likely events as simplified fractions and place events on the 0 to 1 scale.',
      generate() {
        const mode = pickMode(this, ['bag', 'letters', 'die_ineq', 'scale']);
        if (mode === 'bag') {
          const red = randInt(3, 6), blue = randInt(2, 5), green = randInt(1, 4);
          const total = red + blue + green;
          const ans = simplifyFrac(red, total);
          return {
            mode: 'free',
            strictFraction: true,
            prompt: `A bag contains <b>${red} red</b>, <b>${blue} blue</b>, and <b>${green} green</b> marbles. One marble is drawn at random. Find <b>P(Red)</b> as a simplified fraction.`,
            expected: [ans, String(roundTo(red / total, 4))],
            displayAnswer: ans,
            formatHint: 'Enter a simplified fraction (e.g. 2/5).',
            hint: `Total marbles = ${total}. Simplify ${red}/${total}.`,
            solution: `${red}/${total} = <b>${ans}</b>.`
          };
        }
        if (mode === 'letters') {
          const words = [
            { word: 'MATHEMATICS', target: 'M', count: 2, total: 11 },
            { word: 'PROBABILITY', target: 'B', count: 2, total: 11 },
            { word: 'STATISTICS', target: 'S', count: 3, total: 10 },
            { word: 'PARALLEL', target: 'L', count: 3, total: 8 },
            { word: 'GEOMETRY', target: 'E', count: 2, total: 8 }
          ];
          const w = pickFresh(this, 'words', words);
          const ans = simplifyFrac(w.count, w.total);
          return {
            mode: 'free',
            strictFraction: true,
            prompt: `A letter is chosen at random from the word <b>${w.word}</b>. Find <b>P(letter ${w.target})</b> as a simplified fraction.`,
            expected: [ans, String(roundTo(w.count / w.total, 4))],
            displayAnswer: ans,
            formatHint: 'Enter a simplified fraction.',
            hint: `There are ${w.count} '${w.target}'s out of ${w.total} total letters.`,
            solution: `${w.count}/${w.total} = <b>${ans}</b>.`
          };
        }
        if (mode === 'die_ineq') {
          const sides = pick([8, 10, 12]), threshold = randInt(3, sides - 2);
          const fav = sides - threshold;
          const ans = simplifyFrac(fav, sides);
          return {
            mode: 'free',
            strictFraction: true,
            prompt: `A fair <b>${sides}-sided die</b> (numbered 1 to ${sides}) is rolled once. Find <b>P(score > ${threshold})</b> as a simplified fraction.`,
            expected: [ans, String(roundTo(fav / sides, 4))],
            displayAnswer: ans,
            formatHint: 'Enter a simplified fraction.',
            hint: `${fav} outcomes out of ${sides} are strictly greater than ${threshold}.`,
            solution: `${fav}/${sides} = <b>${ans}</b>.`
          };
        }
        const scenarios = [
          {
            q: 'Where on the <b>0 to 1 probability scale</b> does rolling a <b>7</b> on a standard 6-sided die sit?',
            ans: '0 (Impossible)',
            wrong: ['0.5 (Even chance)', '1 (Certain)', '0.25 (Unlikely)'],
            sol: '0 / 6 = <b>0 (Impossible)</b>.'
          },
          {
            q: 'Where on the <b>0 to 1 probability scale</b> does flipping <b>Heads</b> on a fair coin sit?',
            ans: '0.5 (Even chance)',
            wrong: ['0 (Impossible)', '1 (Certain)', '0.25 (Unlikely)'],
            sol: '1 / 2 = <b>0.5 (Even chance)</b>.'
          }
        ];
        const sc = pickFresh(this, 'scale_sc', scenarios);
        const mc = makeMC(sc.ans, sc.wrong);
        return {
          mode: 'mc',
          prompt: sc.q,
          ...mc,
          displayAnswer: sc.ans,
          hint: 'Impossible = 0, Even chance = 0.5, Certain = 1.',
          solution: sc.sol
        };
      }
    },
    {
      id: 'y8-u6-experimental-bias',
      domain: 'Data',
      year: 8,
      years: [8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Grade 3',
      unit: 'Year 8 & Grade 3 • Probability Foundations',
      topic: 'Expected Frequency, Relative Frequency & Bias',
      tier: 'foundation',
      title: 'Expected Frequency & Experimental Probability',
      syllabus: 'Estimate expected outcomes using Probability × Number of Trials and calculate relative frequency.',
      generate() {
        const mode = pickMode(this, ['expected_freq', 'expected_freq', 'rel_freq', 'bias']);
        if (mode === 'expected_freq') {
          const p = pick([0.15, 0.2, 0.25, 0.3, 0.35, 0.4]);
          const trials = pick([60, 80, 120, 200, 300, 400]);
          const ans = roundTo(p * trials, 0);
          return {
            mode: 'free',
            prompt: `A biased spinner lands on Red with probability <b>${p}</b>. How many times would you <b>expect</b> Red in <b>${trials} spins</b>?`,
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `Multiply ${p} × ${trials}.`,
            solution: `${p} × ${trials} = <b>${ans}</b>.`
          };
        }
        if (mode === 'rel_freq') {
          const trials = pick([40, 50, 80, 100]);
          const hits = pick([12, 16, 20, 24, 30].filter((h) => h < trials));
          const ans = simplifyFrac(hits, trials);
          return {
            mode: 'free',
            strictFraction: true,
            prompt: `A spinner is spun <b>${trials} times</b> and lands on Red <b>${hits} times</b>. Find the <b>experimental probability</b> (relative frequency) of Red as a simplified fraction.`,
            expected: [ans, String(roundTo(hits / trials, 4))],
            displayAnswer: ans,
            formatHint: 'Enter a simplified fraction.',
            hint: `Relative frequency = ${hits}/${trials}.`,
            solution: `${hits}/${trials} = <b>${ans}</b>.`
          };
        }
        const correct = 'In 600 rolls of a fair die each number should appear ~100 times, whereas 6 appeared 240 times';
        const mc = makeMC(correct, [
          'In 6 rolls of a fair die, the number 6 appeared twice',
          'A coin landed on Heads 3 times in 5 tosses',
          'Two mutually exclusive events cannot happen together'
        ]);
        return {
          mode: 'mc',
          prompt: 'Which statement provides strong evidence of <b>bias</b>?',
          ...mc,
          displayAnswer: correct,
          hint: 'Large sample sizes reveal whether outcomes deviate significantly from theoretical expectations.',
          solution: `<b>${correct}</b>.`
        };
      }
    },
    {
      id: 'y8-u6-complementary-mutually-exclusive',
      domain: 'Data',
      year: 8,
      years: [8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Grade 3',
      unit: 'Year 8 & Grade 3 • Probability Foundations',
      topic: 'Basic Probability, Complement & Mutually Exclusive Events',
      tier: 'foundation',
      title: 'Basic Probability & Complement P(not A) = 1 − P(A)',
      syllabus: 'Use P(not A) = 1 − P(A) and the sum of mutually exclusive probabilities equals 1.',
      generate() {
        const mode = pickMode(this, ['comp_dec', 'comp_dec', 'comp_table', 'mut_excl']);
        if (mode === 'comp_dec') {
          const p = pick([0.15, 0.18, 0.24, 0.35, 0.42, 0.65, 0.68, 0.72, 0.83]);
          const ans = roundTo(1 - p, 2);
          return {
            mode: 'free',
            prompt: `The probability it rains tomorrow is <b>${p}</b>. What is the probability it does <strong>not</strong> rain?`,
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter a decimal.',
            hint: `P(not A) = 1 − ${p}.`,
            solution: `1 − ${p} = <b>${ans}</b>.`
          };
        }
        if (mode === 'comp_table') {
          const p1 = 0.25, p2 = pick([0.15, 0.2, 0.3, 0.35]), p3 = 0.15;
          const ans = roundTo(1 - (p1 + p2 + p3), 2);
          return {
            mode: 'free',
            prompt: `A 4-colour spinner has mutually exclusive probabilities: P(Red) = ${p1}, P(Blue) = ${p2}, P(Green) = ${p3}, and P(Yellow) = x. Find <b>x</b>.`,
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter a decimal.',
            hint: `All mutually exclusive probabilities sum to 1: 1 − (${p1} + ${p2} + ${p3}).`,
            solution: `1 − ${(p1 + p2 + p3).toFixed(2)} = <b>${ans}</b>.`
          };
        }
        const correct = 'Rolling an odd number and rolling an even number on a single die roll';
        const mc = makeMC(correct, [
          'Rolling an even number and rolling a multiple of 3 on a single die roll',
          'Flipping Heads on a coin and rolling a 6 on a die',
          'Picking a red card and picking a King from a deck of cards'
        ]);
        return {
          mode: 'mc',
          prompt: 'Which pair of outcomes is <b>mutually exclusive</b> (cannot happen at the same time)?',
          ...mc,
          displayAnswer: correct,
          hint: 'Mutually exclusive outcomes share zero overlap.',
          solution: `<b>${correct}</b>.`
        };
      }
    },
    {
      id: 'y8-u6-sample-space-trees',
      domain: 'Data',
      year: 8,
      years: [8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Grade 4',
      unit: 'Year 8 & Grade 4 • Sample Spaces & Tree Diagrams',
      topic: 'Sample Space Tables & Tree Diagrams (With Replacement)',
      tier: 'core',
      title: 'Sample Space Tables & Tree Diagrams (With Replacement)',
      syllabus: 'Enumerate two-stage sample spaces and calculate probabilities with replacement using tree diagrams.',
      generate() {
        const mode = pickMode(this, ['two_dice', 'coin_die', 'tree_rep', 'tree_diff']);
        if (mode === 'two_dice') {
          const targets = [
            { sum: 5, ways: 4, hint: '(1,4), (2,3), (3,2), (4,1)' },
            { sum: 6, ways: 5, hint: '(1,5), (2,4), (3,3), (4,2), (5,1)' },
            { sum: 7, ways: 6, hint: '(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)' },
            { sum: 8, ways: 5, hint: '(2,6), (3,5), (4,4), (5,3), (6,2)' },
            { sum: 9, ways: 4, hint: '(3,6), (4,5), (5,4), (6,3)' }
          ];
          const t = pickFresh(this, 'two_dice', targets);
          const ans = simplifyFrac(t.ways, 36);
          return {
            mode: 'free',
            strictFraction: true,
            prompt: `Two fair 6-sided dice are rolled and their scores are summed. Find <b>P(Total = ${t.sum})</b> as a simplified fraction.`,
            expected: [ans, String(roundTo(t.ways / 36, 4))],
            displayAnswer: ans,
            formatHint: 'Enter a simplified fraction.',
            hint: `${t.ways} out of 36 pairs sum to ${t.sum}: ${t.hint}.`,
            solution: `${t.ways}/36 = <b>${ans}</b>.`
          };
        }
        if (mode === 'coin_die') {
          const cases = [
            { desc: 'Heads AND a number > 3', fav: 3, hint: '(H,4), (H,5), (H,6)' },
            { desc: 'Tails AND an even number', fav: 3, hint: '(T,2), (T,4), (T,6)' },
            { desc: 'Heads AND a number ≤ 2', fav: 2, hint: '(H,1), (H,2)' },
            { desc: 'Tails AND a multiple of 3', fav: 2, hint: '(T,3), (T,6)' }
          ];
          const c = pickFresh(this, 'coin_die_c', cases);
          const ans = simplifyFrac(c.fav, 12);
          return {
            mode: 'free',
            strictFraction: true,
            prompt: `A fair coin is flipped and a fair 6-sided die is rolled. Find <b>P(${c.desc})</b> as a simplified fraction.`,
            expected: [ans, String(roundTo(c.fav / 12, 4))],
            displayAnswer: ans,
            formatHint: 'Enter a simplified fraction.',
            hint: `Favorable pairs: ${c.hint} = ${c.fav} out of 12 outcomes.`,
            solution: `${c.fav}/12 = <b>${ans}</b>.`
          };
        }
        const red = randInt(2, 4), blue = randInt(2, 4), total = red + blue;
        if (mode === 'tree_diff') {
          const ans = simplifyFrac(2 * red * blue, total * total);
          return {
            mode: 'free',
            strictFraction: true,
            visual: svgProbTreeFrac(red, blue),
            prompt: `A bag has <b>${red} red</b> and <b>${blue} blue</b> counters. One is picked, <b>replaced</b>, and a second is picked. Find <b>P(One of each colour)</b> as a simplified fraction.`,
            expected: [ans, String(roundTo((2 * red * blue) / (total * total), 4))],
            displayAnswer: ans,
            formatHint: 'Enter a simplified fraction.',
            hint: `2 × (${red}/${total} × ${blue}/${total}).`,
            solution: `2 × (${red * blue}/${total * total}) = <b>${ans}</b>.`
          };
        }
        const ans = simplifyFrac(red * red, total * total);
        return {
          mode: 'free',
          strictFraction: true,
          visual: svgProbTreeFrac(red, blue),
          prompt: `A bag has <b>${red} red</b> and <b>${blue} blue</b> counters. One is picked, <b>replaced</b>, and a second is picked. Find <b>P(Both Red)</b> as a simplified fraction.`,
          expected: [ans, String(roundTo((red * red) / (total * total), 4))],
          displayAnswer: ans,
          formatHint: 'Enter a simplified fraction.',
          hint: `Multiply (${red}/${total}) × (${red}/${total}).`,
          solution: `${red * red}/${total * total} = <b>${ans}</b>.`
        };
      }
    },
    {
      id: 'y8-u6-ext-counting-and-or',
      domain: 'Data',
      year: 8,
      years: [8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Grade 4',
      unit: 'Year 8 & Grade 4 • Independent Events & Counting',
      topic: 'Independent Events (AND Rule), OR Rule & Counting Principles',
      tier: 'foundation',
      title: 'Independent Events (AND Rule) & Counting Principles',
      syllabus: 'Calculate P(A and B) = P(A) × P(B) for independent events, apply the OR rule, and use systematic counting.',
      generate() {
        const mode = pickMode(this, ['and_rule', 'and_rule', 'counting_menu', 'counting_no_rep', 'or_rule']);
        if (mode === 'and_rule') {
          const p1 = pick([0.2, 0.3, 0.4, 0.5]);
          const p2 = pick([0.2, 0.3, 0.4, 0.5]);
          const ans = roundTo(p1 * p2, 2);
          return {
            mode: 'free',
            visual: svgProbTree(p1, p2),
            prompt: `Two independent events have probabilities <strong>P(A) = ${p1}</strong> and <strong>P(B) = ${p2}</strong>. Find <strong>P(A and B)</strong>.`,
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter a decimal.',
            hint: `Multiply ${p1} × ${p2}.`,
            solution: `${p1} × ${p2} = <b>${ans}</b>.`
          };
        }
        if (mode === 'counting_menu') {
          const s = randInt(3, 5), m = randInt(4, 7), d = randInt(2, 4);
          const total = s * m * d;
          return {
            mode: 'free',
            prompt: `A lunch menu offers <b>${s} starters</b>, <b>${m} mains</b>, and <b>${d} desserts</b>. How many 3-course meal combinations are possible?`,
            expected: [String(total)],
            displayAnswer: String(total),
            formatHint: 'Enter a whole number.',
            hint: `Multiply ${s} × ${m} × ${d}.`,
            solution: `${s} × ${m} × ${d} = <b>${total}</b>.`
          };
        }
        if (mode === 'counting_no_rep') {
          const n = randInt(6, 12);
          const total = n * (n - 1);
          return {
            mode: 'free',
            prompt: `A squad of <b>${n} players</b> needs to elect a <b>Captain</b> and a different <b>Vice-Captain</b>. How many ways can these two roles be filled?`,
            expected: [String(total)],
            displayAnswer: String(total),
            formatHint: 'Enter a whole number.',
            hint: `${n} choices for Captain × ${n - 1} remaining choices for Vice-Captain.`,
            solution: `${n} × ${n - 1} = <b>${total}</b>.`
          };
        }
        const pA = pick([0.15, 0.22, 0.28, 0.35]), pB = pick([0.25, 0.31, 0.42]);
        const ans = roundTo(pA + pB, 2);
        return {
          mode: 'free',
          prompt: `Events A and B are <b>mutually exclusive</b> with P(A) = ${pA} and P(B) = ${pB}. Apply the <b>OR rule</b> to find <b>P(A or B)</b>.`,
          expected: [String(ans)],
          displayAnswer: String(ans),
          formatHint: 'Enter a decimal.',
          hint: `P(A or B) = ${pA} + ${pB}.`,
          solution: `${pA} + ${pB} = <b>${ans}</b>.`
        };
      }
    },

    // ==================== YEAR 9 / GRADE 4 ====================
    {
      id: 'y9-u6-averages-grouped',
      domain: 'Data',
      year: 9,
      years: [9, 10],
      gradeNum: 4,
      gradeLabel: 'Grade 4',
      unit: 'Year 9 & Grade 4 • Grouped Data & Averages',
      topic: 'Estimated Mean from Grouped Data, Modal Class & Reverse Mean',
      tier: 'foundation',
      title: 'Estimated Mean from Grouped Data & Modal Class',
      syllabus: 'Estimate the mean of grouped data using class midpoints, identify modal/median classes, and solve reverse mean problems.',
      generate() {
        const mode = pickMode(this, ['groupedMean', 'groupedMean', 'modalClass', 'bestAvg', 'reverseMean']);
        if (mode === 'groupedMean') {
          const f1 = randInt(2, 6), f2 = randInt(4, 9), f3 = randInt(2, 5);
          const totF = f1 + f2 + f3;
          const totFx = 5 * f1 + 15 * f2 + 25 * f3;
          const ans = roundTo(totFx / totF, 1);
          return {
            mode: 'free',
            strictDp: 1,
            tol: 0.05,
            prompt: `Estimate the mean to <strong>1 decimal place</strong>:<br/>• 0 ≤ t &lt; 10 : freq = <strong>${f1}</strong><br/>• 10 ≤ t &lt; 20 : freq = <strong>${f2}</strong><br/>• 20 ≤ t &lt; 30 : freq = <strong>${f3}</strong>`,
            expected: [ans.toFixed(1), String(ans)],
            displayAnswer: ans.toFixed(1),
            formatHint: 'Enter a decimal to 1 d.p.',
            hint: `Midpoints are 5, 15, and 25. Calculate (5×${f1} + 15×${f2} + 25×${f3}) ÷ ${totF}.`,
            solution: `${totFx} ÷ ${totF} = <strong>${ans.toFixed(1)}</strong>.`
          };
        }
        if (mode === 'modalClass') {
          const f1 = randInt(3, 7), f2 = randInt(10, 16), f3 = randInt(4, 9);
          const ans = '10 ≤ t < 20';
          const mc = makeMC(ans, ['0 ≤ t < 10', '20 ≤ t < 30', String(f2)]);
          return {
            mode: 'mc',
            prompt: `Identify the <b>modal class interval</b> from the grouped table:<br/>• 0 ≤ t &lt; 10 : freq = <b>${f1}</b><br/>• 10 ≤ t &lt; 20 : freq = <b>${f2}</b><br/>• 20 ≤ t &lt; 30 : freq = <b>${f3}</b>`,
            ...mc,
            displayAnswer: ans,
            hint: 'The modal class is the interval with the highest frequency.',
            solution: `Highest frequency is ${f2} in interval <b>${ans}</b>.`
          };
        }
        if (mode === 'bestAvg') {
          const scenario = pickFresh(this, 'best_avg_sc', [
            {
              prompt: 'A small company has 9 staff earning HK$22,000 and 1 CEO earning HK$250,000. Which average best represents a typical salary?',
              ans: 'Median',
              dist: ['Mean', 'Range', 'Standard deviation'],
              hint: 'Extreme outliers distort the mean, whereas the middle value stays unaffected.',
              sol: 'The <b>Median</b> is not distorted by the extreme outlier (HK$250,000).'
            },
            {
              prompt: 'A shoe shop in Mong Kok wants to know which shoe size to restock the most. Which average should they use?',
              ans: 'Mode',
              dist: ['Mean', 'Median', 'Range'],
              hint: 'You cannot buy size 41.3 shoes; you need the most popular size.',
              sol: 'The <b>Mode</b> identifies the single most frequently sold size.'
            }
          ]);
          const mc = makeMC(scenario.ans, scenario.dist);
          return {
            mode: 'mc',
            prompt: scenario.prompt,
            ...mc,
            displayAnswer: scenario.ans,
            hint: scenario.hint,
            solution: scenario.sol
          };
        }
        const n = randInt(4, 6), oldMean = randInt(12, 20), newVal = randInt(24, 36);
        const ans = roundTo((n * oldMean + newVal) / (n + 1), 1);
        return {
          mode: 'free',
          tol: 0.05,
          prompt: `The mean of <b>${n} numbers</b> is <b>${oldMean}</b>. When another number <b>${newVal}</b> is included, find the new mean to <b>1 decimal place</b>.`,
          expected: [ans.toFixed(1), String(ans)],
          displayAnswer: ans.toFixed(1),
          formatHint: 'Enter a decimal to 1 d.p.',
          hint: `Original total = ${n} × ${oldMean} = ${n * oldMean}. Add ${newVal}, then divide by ${n + 1}.`,
          solution: `(${n * oldMean} + ${newVal}) ÷ ${n + 1} = <b>${ans.toFixed(1)}</b>.`
        };
      }
    },
    {
      id: 'y9-u6-charts-diagrams',
      domain: 'Data',
      year: 9,
      years: [8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Grade 4',
      unit: 'Year 9 & Grade 4 • Scatter Graphs & Correlation',
      topic: 'Scatter Graph Correlation & Outliers',
      tier: 'foundation',
      title: 'Scatter Graph Correlation & Outliers',
      syllabus: 'Interpret positive, negative, and zero correlation on scatter diagrams and identify outliers.',
      generate() {
        const scenarios = [
          {
            q: 'A scatter graph plots the age of a smartphone against its resale value in HK$. As age increases, resale value steadily decreases. Describe the correlation.',
            ans: 'Strong negative correlation',
            dist: ['Strong positive correlation', 'No correlation', 'Weak positive correlation'],
            hint: 'When one variable increases as the other decreases, the correlation is negative.',
            sol: '<b>Strong negative correlation</b>.'
          },
          {
            q: 'A scatter graph plots revision hours against test score. Students who revise longer generally achieve higher scores. Describe the correlation.',
            ans: 'Positive correlation',
            dist: ['Negative correlation', 'No correlation', 'Constant correlation'],
            hint: 'Both variables increase together.',
            sol: '<b>Positive correlation</b>.'
          },
          {
            q: 'A scatter graph plots students’ shoe sizes against their score in a French vocabulary test. The points are scattered randomly across the grid. Describe the correlation.',
            ans: 'No correlation',
            dist: ['Strong positive correlation', 'Strong negative correlation', 'Inverse correlation'],
            hint: 'Shoe size has no relationship to French test performance.',
            sol: '<b>No correlation</b>.'
          }
        ];
        const sc = pickFresh(this, 'scatter_sc', scenarios);
        const mc = makeMC(sc.ans, sc.dist);
        return {
          mode: 'mc',
          prompt: sc.q,
          ...mc,
          displayAnswer: sc.ans,
          hint: sc.hint,
          solution: sc.sol
        };
      }
    },
    {
      id: 'y9-u6-sampling-methods',
      domain: 'Data',
      year: 9,
      years: [9, 10],
      gradeNum: 9,
      gradeLabel: 'Grade 9',
      unit: 'Year 9 & Grade 9 • Stratified Sampling & Bias',
      topic: 'Stratified Sampling & Bias Identification',
      tier: 'higher',
      title: 'Stratified Sampling & Bias Identification',
      syllabus: 'Calculate proportional sample sizes across strata and critique biased sampling methods.',
      generate() {
        const mode = pickMode(this, ['strat', 'strat', 'bias']);
        if (mode === 'strat') {
          const base = pick([20, 25, 40, 50]);
          const strataCount = pick([16, 20, 24]);
          const pop = base * strataCount;
          const k = randInt(3, 7);
          const group = k * base;
          const m = pick([2, 3, 4]);
          const sample = m * strataCount;
          const ans = k * m;
          return {
            mode: 'free',
            prompt: `A school of <strong>${pop}</strong> students has <strong>${group}</strong> in Year 10. A stratified sample of <strong>${sample}</strong> students is taken. How many Year 10 students should be sampled?`,
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `(${group} ÷ ${pop}) × ${sample}.`,
            solution: `(${group} ÷ ${pop}) × ${sample} = <strong>${ans}</strong>.`
          };
        }
        const biasBank = [
          {
            q: 'Maya stands outside a fitness centre in Central and asks 50 people how often they exercise to estimate fitness habits across Hong Kong. Why is her data collection method flawed?',
            ans: 'Biased sample — people leaving a gym are much more likely to exercise regularly',
            wrong: [
              'Representative random sample of the entire city',
              'Stratified sample weighted by age group',
              'Census of the whole population'
            ]
          },
          {
            q: 'A school principal emails a voluntary online survey to parents asking whether school library hours should be extended. Why might the results be biased?',
            ans: 'Self-selection bias — parents with strong opinions are much more likely to reply',
            wrong: [
              'Systematic bias — every 5th parent was forced to answer',
              'Continuous data cannot be collected online',
              'The sample size is always equal to the entire population'
            ]
          }
        ];
        const item = pickFresh(this, 'bias_q', biasBank);
        const mc = makeMC(item.ans, item.wrong);
        return {
          mode: 'mc',
          prompt: item.q,
          ...mc,
          displayAnswer: item.ans,
          hint: 'Consider whether the surveyed group fairly reflects the wider target population.',
          solution: `<b>${item.ans}</b>.`
        };
      }
    },

    // ==================== IGCSE (FOUNDATION TO HIGHER) ====================
    {
      id: 'igcse-dat-venn-set-notation',
      domain: 'Data',
      year: 10,
      years: [9, 10],
      gradeNum: 5,
      gradeLabel: 'Grade 5',
      unit: 'Grade 5 • Venn Diagrams & Set Notation',
      topic: 'Venn Diagrams & Set Notation (∪, ∩, ′)',
      tier: 'foundation',
      title: 'Venn Diagrams & Set Notation (∪, ∩, ′)',
      syllabus: 'Interpret Venn diagrams using union (A ∪ B), intersection (A ∩ B), and complement (A′, B′).',
      generate() {
        const onlyA = randInt(4, 11), both = randInt(2, 7), onlyB = randInt(5, 12), out = randInt(2, 6);
        const total = onlyA + both + onlyB + out;
        const mode = pickMode(this, ['union', 'inter', 'notA', 'onlyA', 'neither']);
        let expr = '', ans = 0, hintTxt = '', solTxt = '';

        if (mode === 'union') {
          expr = 'n(A ∪ B)';
          ans = onlyA + both + onlyB;
          hintTxt = `Union (∪) means everything inside circle A or circle B (or both): ${onlyA} + ${both} + ${onlyB}.`;
          solTxt = `${onlyA} + ${both} + ${onlyB} = <strong>${ans}</strong>.`;
        } else if (mode === 'inter') {
          expr = 'n(A ∩ B)';
          ans = both;
          hintTxt = 'Intersection (∩) means the overlapping region in BOTH A and B.';
          solTxt = `Overlap = <strong>${ans}</strong>.`;
        } else if (mode === 'notA') {
          expr = "n(A′)";
          ans = onlyB + out;
          hintTxt = `A′ means everything OUTSIDE circle A: ${onlyB} + ${out}.`;
          solTxt = `${onlyB} + ${out} = <strong>${ans}</strong>.`;
        } else if (mode === 'onlyA') {
          expr = "n(A ∩ B′)";
          ans = onlyA;
          hintTxt = 'A ∩ B′ means inside A AND outside B (only A).';
          solTxt = `Only A = <strong>${ans}</strong>.`;
        } else {
          expr = "n((A ∪ B)′)";
          ans = out;
          hintTxt = '(A ∪ B)′ means outside BOTH circles.';
          solTxt = `Outside = <strong>${ans}</strong>.`;
        }
        return {
          mode: 'free',
          visual: svgVennDiagram(onlyA, both, onlyB, out),
          prompt: `From the Venn diagram (ξ total = ${total}), find <strong>${expr}</strong>.`,
          expected: [String(ans)],
          displayAnswer: String(ans),
          formatHint: 'Enter a whole number.',
          hint: hintTxt,
          solution: solTxt
        };
      }
    },
    {
      id: 'igcse-dat-without-replacement',
      domain: 'Data',
      year: 10,
      years: [9, 10],
      gradeNum: 5,
      gradeLabel: 'Grade 5',
      unit: 'Grade 5 • Conditional & Dependent Events',
      topic: 'Probability Without Replacement',
      tier: 'foundation',
      title: 'Probability Without Replacement',
      syllabus: 'Calculate probabilities for two consecutive draws without replacement (same colour and different colours).',
      generate() {
        const r = randInt(3, 6), b = randInt(3, 6);
        const tot = r + b;
        const mode = pickMode(this, ['bothRed', 'bothBlue', 'diff']);
        let num = 0, den = tot * (tot - 1), qText = '', hText = '', sText = '';

        if (mode === 'bothRed') {
          num = r * (r - 1);
          qText = `A bag has <strong>${r} red</strong> and <strong>${b} blue</strong> counters. Two are taken <strong>without replacement</strong>. Find P(both red) as a simplified fraction.`;
          hText = `First red: ${r}/${tot}. Second red: ${r - 1}/${tot - 1}. Multiply them.`;
          sText = `(${r}/${tot}) × (${r - 1}/${tot - 1}) = ${num}/${den}`;
        } else if (mode === 'bothBlue') {
          num = b * (b - 1);
          qText = `A bag has <strong>${r} red</strong> and <strong>${b} blue</strong> counters. Two are taken <strong>without replacement</strong>. Find P(both blue) as a simplified fraction.`;
          hText = `First blue: ${b}/${tot}. Second blue: ${b - 1}/${tot - 1}. Multiply them.`;
          sText = `(${b}/${tot}) × (${b - 1}/${tot - 1}) = ${num}/${den}`;
        } else {
          num = 2 * r * b;
          qText = `A bag has <strong>${r} red</strong> and <strong>${b} blue</strong> counters. Two are taken <strong>without replacement</strong>. Find P(one of each colour) as a simplified fraction.`;
          hText = `Add P(Red then Blue) + P(Blue then Red): 2 × (${r}/${tot}) × (${b}/${tot - 1}).`;
          sText = `2 × (${r}/${tot}) × (${b}/${tot - 1}) = ${num}/${den}`;
        }
        const simp = simplifyFrac(num, den);
        return {
          mode: 'free',
          strictFraction: true,
          visual: svgBagCounters('Red', r, '#ef4444', 'Blue', b, '#3b82f6'),
          prompt: qText,
          expected: [simp, String(roundTo(num / den, 4))],
          displayAnswer: simp,
          formatHint: 'Enter a simplified fraction (e.g. 5/14).',
          hint: hText,
          solution: `${sText} = <strong>${simp}</strong>.`
        };
      }
    },
    {
      id: 'igcse-dat-iqr-boxplots',
      domain: 'Data',
      year: 10,
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Grade 6',
      unit: 'Grade 6 • Box Plots & Cumulative Frequency',
      topic: 'Interquartile Range (IQR) & Box Plots',
      tier: 'higher',
      title: 'Interquartile Range (IQR) & Box Plots',
      syllabus: 'Calculate Interquartile Range (UQ − LQ), Range, and read the median from box plots.',
      generate() {
        const minV = randInt(4, 12);
        const lq = minV + randInt(5, 11);
        const med = lq + randInt(5, 12);
        const uq = med + randInt(6, 13);
        const maxV = uq + randInt(5, 12);
        const mode = pickMode(this, ['iqr', 'iqr', 'range', 'median']);
        if (mode === 'iqr') {
          const ans = uq - lq;
          return {
            mode: 'free',
            visual: svgBoxPlot(minV, lq, med, uq, maxV),
            prompt: 'From the box plot shown, find the <strong>Interquartile Range (IQR)</strong>.',
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `IQR = UQ − LQ = ${uq} − ${lq}.`,
            solution: `${uq} − ${lq} = <strong>${ans}</strong>.`
          };
        }
        if (mode === 'range') {
          const ans = maxV - minV;
          return {
            mode: 'free',
            visual: svgBoxPlot(minV, lq, med, uq, maxV),
            prompt: 'From the box plot shown, find the <strong>Range</strong>.',
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `Range = Max − Min = ${maxV} − ${minV}.`,
            solution: `${maxV} − ${minV} = <strong>${ans}</strong>.`
          };
        }
        return {
          mode: 'free',
          visual: svgBoxPlot(minV, lq, med, uq, maxV),
          prompt: 'From the box plot shown, state the <strong>Median</strong>.',
          expected: [String(med)],
          displayAnswer: String(med),
          formatHint: 'Enter a whole number.',
          hint: 'Read the vertical line inside the shaded box.',
          solution: `Median = <strong>${med}</strong>.`
        };
      }
    },
    {
      id: 'igcse-dat-cumulative-frequency',
      domain: 'Data',
      year: 10,
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Grade 6',
      unit: 'Grade 6 • Box Plots & Cumulative Frequency',
      topic: 'Cumulative Frequency Quartiles',
      tier: 'higher',
      title: 'Cumulative Frequency Quartiles',
      syllabus: 'Identify median, lower quartile, and upper quartile positions on a cumulative frequency graph.',
      generate() {
        const n = pick([40, 60, 80, 100, 120]);
        const qType = pickMode(this, ['median', 'lq', 'uq']);
        const mult = qType === 'median' ? 0.5 : qType === 'lq' ? 0.25 : 0.75;
        const label = qType === 'median' ? 'median' : qType === 'lq' ? 'lower quartile (LQ)' : 'upper quartile (UQ)';
        const ans = n * mult;
        return {
          mode: 'free',
          visual: svgCumulativeFreq(n),
          prompt: `A cumulative frequency curve represents <strong>${n}</strong> students. At what cumulative frequency value on the vertical axis do you read off the <strong>${label}</strong>?`,
          expected: [String(ans)],
          displayAnswer: String(ans),
          formatHint: 'Enter a whole number.',
          hint: `Multiply ${mult} × ${n}.`,
          solution: `${mult} × ${n} = <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'igcse-dat-histograms',
      domain: 'Data',
      year: 10,
      years: [10],
      gradeNum: 7,
      gradeLabel: 'Grade 7',
      unit: 'Grade 7 • Histograms',
      topic: 'Histograms: Finding Frequency & Frequency Density',
      tier: 'higher',
      title: 'Histograms: Finding Frequency & Frequency Density',
      syllabus: 'Calculate Frequency = Frequency Density × Class Width and Frequency Density = Frequency ÷ Class Width.',
      generate() {
        const mode = pickMode(this, ['freq', 'fd', 'cw']);
        if (mode === 'freq') {
          const pairs = [
            [5, 1.4], [5, 2.2], [5, 3.6], [5, 4.2],
            [10, 1.4], [10, 2.2], [10, 3.5], [10, 4.3],
            [20, 1.25], [20, 1.75], [20, 2.4], [20, 3.15]
          ];
          const [cw, fd] = pickFresh(this, 'hist_pair', pairs);
          const freq = Math.round(cw * fd);
          return {
            mode: 'free',
            visual: svgHistogramBar(cw, fd),
            prompt: `A histogram bar has class width <strong>${cw}</strong> and frequency density <strong>${fd}</strong>. Calculate the <strong>frequency</strong>.`,
            expected: [String(freq)],
            displayAnswer: String(freq),
            formatHint: 'Enter a whole number.',
            hint: `Frequency = Frequency Density × Class Width = ${fd} × ${cw}.`,
            solution: `${fd} × ${cw} = <strong>${freq}</strong>.`
          };
        }
        if (mode === 'fd') {
          const cw = pick([5, 10, 20]), freq = cw * pick([2, 3, 4, 5]);
          const fd = freq / cw;
          return {
            mode: 'free',
            visual: svgHistogramBar(cw, '?'),
            prompt: `A class interval of width <strong>${cw}</strong> has frequency <strong>${freq}</strong>. Find its <strong>frequency density</strong>.`,
            expected: [String(fd)],
            displayAnswer: String(fd),
            formatHint: 'Enter a number.',
            hint: `${freq} ÷ ${cw}.`,
            solution: `${freq} ÷ ${cw} = <strong>${fd}</strong>.`
          };
        }
        const cw = pick([5, 10, 15, 20]);
        const fd = pick([1.2, 1.6, 2.4, 3.2]);
        const freq = Math.round(cw * fd);
        return {
          mode: 'free',
          visual: svgHistogramBar('?', fd),
          prompt: `A histogram bar has frequency <strong>${freq}</strong> and frequency density <strong>${fd}</strong>. Find the <strong>class width</strong>.`,
          expected: [String(cw)],
          displayAnswer: String(cw),
          formatHint: 'Enter a whole number.',
          hint: `Class Width = Frequency ÷ Frequency Density = ${freq} ÷ ${fd}.`,
          solution: `${freq} ÷ ${fd} = <strong>${cw}</strong>.`
        };
      }
    },
    {
      id: 'igcse-dat-conditional-venn-trees',
      domain: 'Data',
      year: 10,
      years: [10],
      gradeNum: 8,
      gradeLabel: 'Grade 8',
      unit: 'Grade 8 • Conditional Probability & Tree Diagrams',
      topic: 'Conditional Probability (Venn Diagrams, Tree Diagrams & Bayes)',
      tier: 'higher',
      title: 'Conditional Probability & Tree Diagrams',
      syllabus: 'Calculate P(A | B) from Venn diagrams, combine branches on tree diagrams, and solve two-step conditional problems.',
      generate() {
        const mode = pickMode(this, ['cond_venn', 'tree_at_least_one', 'bayes']);
        if (mode === 'cond_venn') {
          const onlyA = randInt(4, 9), both = randInt(2, 6), onlyB = randInt(4, 9), out = randInt(2, 5);
          const den = both + onlyB;
          const simp = simplifyFrac(both, den);
          return {
            mode: 'free',
            strictFraction: true,
            visual: svgVennDiagram(onlyA, both, onlyB, out),
            prompt: 'Given that a randomly chosen student is in set <strong>B</strong>, find the probability they are also in set <strong>A</strong>, i.e. <strong>P(A | B)</strong>.',
            expected: [simp, String(roundTo(both / den, 4))],
            displayAnswer: simp,
            formatHint: 'Enter a simplified fraction (e.g. 3/8).',
            hint: `Total in B = ${both} + ${onlyB} = ${den}. Both A and B = ${both}.`,
            solution: `${both} / (${both} + ${onlyB}) = ${both}/${den} = <strong>${simp}</strong>.`
          };
        }
        if (mode === 'tree_at_least_one') {
          const p = pick([0.2, 0.3, 0.4]);
          const q = roundTo(1 - p, 2);
          const ans = roundTo(1 - q * q, 2);
          return {
            mode: 'free',
            visual: svgProbTree(p, p),
            prompt: `The probability a bus is late on any day is <strong>${p}</strong>. Find the probability it is late on <strong>at least one</strong> of two days.`,
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter a decimal.',
            hint: `1 − P(not late twice) = 1 − (${q} × ${q}).`,
            solution: `1 − ${roundTo(q * q, 2)} = <strong>${ans}</strong>.`
          };
        }
        const bayesScenarios = [
          {
            pA: 0.4, pBA: 0.7, pBnotA: 0.2,
            q: 'P(Rain) = 0.4. If it rains, P(Late) = 0.7. If it does not rain, P(Late) = 0.2. Given Sam is <strong>Late</strong>, find P(it Rained) to <strong>2 decimal places</strong>.',
            frac: '7/10', dec: '0.7'
          },
          {
            pA: 0.3, pBA: 0.8, pBnotA: 0.4,
            q: 'P(Rain) = 0.3. If it rains, P(Late) = 0.8. If it does not rain, P(Late) = 0.4. Given Sam is <strong>Late</strong>, find P(it Rained) to <strong>2 decimal places</strong>.',
            frac: '6/13', dec: '0.46'
          },
          {
            pA: 0.5, pBA: 0.6, pBnotA: 0.2,
            q: 'P(Rain) = 0.5. If it rains, P(Late) = 0.6. If it does not rain, P(Late) = 0.2. Given Sam is <strong>Late</strong>, find P(it Rained) to <strong>2 decimal places</strong>.',
            frac: '3/4', dec: '0.75'
          }
        ];
        const sc = pickFresh(this, 'bayes_sc', bayesScenarios);
        const num = roundTo(sc.pA * sc.pBA, 2);
        const other = roundTo((1 - sc.pA) * sc.pBnotA, 2);
        const den = roundTo(num + other, 2);
        return {
          mode: 'free',
          tol: 0.01,
          prompt: sc.q,
          expected: [sc.dec, sc.frac, String(roundTo(num / den, 4))],
          displayAnswer: `${sc.dec} (or ${sc.frac})`,
          formatHint: 'Enter a decimal to 2 d.p. (or simplified fraction).',
          hint: `P(Rain and Late) = ${sc.pA} × ${sc.pBA} = ${num.toFixed(2)}. Total P(Late) = ${num.toFixed(2)} + (${roundTo(1 - sc.pA, 1)} × ${sc.pBnotA}) = ${den.toFixed(2)}.`,
          solution: `${num.toFixed(2)} ÷ ${den.toFixed(2)} = <b>${sc.frac}</b> (≈ <strong>${sc.dec}</strong>).`
        };
      }
    },
    {
      id: 'igcse-dat-algebraic-quadratic-prob',
      domain: 'Data',
      year: 10,
      years: [10],
      gradeNum: 9,
      gradeLabel: 'Grade 9',
      unit: 'Grade 9 • Algebraic Probability',
      topic: 'Algebraic Probability (Quadratic Equations)',
      tier: 'higher',
      title: 'Algebraic Probability (Quadratic Equations)',
      syllabus: 'Form and solve a quadratic equation from probability without replacement.',
      generate() {
        const r = pick([3, 4, 5]), n = pick([6, 8, 9]);
        const fracStr = simplifyFrac(r * (r - 1), n * (n - 1));
        const askBlue = pickMode(this, [false, true]);
        if (!askBlue) {
          return {
            mode: 'free',
            prompt: `A bag contains <strong>${r} red</strong> sweets and <strong>b blue</strong> sweets. Two sweets are eaten without replacement. If P(both red) = <strong>${fracStr}</strong>, find the <strong>total number of sweets</strong> initially in the bag.`,
            expected: [String(n)],
            displayAnswer: String(n),
            formatHint: 'Enter a whole number.',
            hint: `Solve (${r}/N) × (${r - 1}/(N − 1)) = ${fracStr}.`,
            solution: `N(N − 1) = ${n * (n - 1)} ⇒ N = <strong>${n}</strong>.`
          };
        }
        const b = n - r;
        return {
          mode: 'free',
          prompt: `A bag contains <strong>${r} red</strong> sweets and <strong>b blue</strong> sweets. Two sweets are eaten without replacement. If P(both red) = <strong>${fracStr}</strong>, find the value of <strong>b</strong>.`,
          expected: [String(b)],
          displayAnswer: String(b),
          formatHint: 'Enter a whole number.',
          hint: `First solve (${r}/N) × (${r - 1}/(N − 1)) = ${fracStr} to find total N = ${n}, then subtract ${r}.`,
          solution: `N(N − 1) = ${n * (n - 1)} ⇒ N = ${n}, so b = ${n} − ${r} = <strong>${b}</strong>.`
        };
      }
    }
  ];

  // Register into window.IGCSE_QUESTS for app_2.js AND expose UNIFIED_DATA_BANK
  global.IGCSE_QUESTS = Array.isArray(global.IGCSE_QUESTS) ? global.IGCSE_QUESTS : [];
  global.IGCSE_QUESTS.push(...UNIFIED_DATA_BANK);
  global.UNIFIED_DATA_BANK = UNIFIED_DATA_BANK;
  global.evaluateDataAnswer = evaluateDataAnswer;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { UNIFIED_DATA_BANK, evaluateDataAnswer };
  }
})(typeof window !== 'undefined' ? window : globalThis);