/**
 * UNIFIED MATHEMATICS QUESTION BANK — SHAPE, SPACE & MEASURE (YEAR 4 – IGCSE GRADE 9)
 * ====================================================================================
 * Complete Audited High-Variety Edition (All Upgrades Merged • 145+ Question Modes)
 * Compatible with app_2.js (window.IGCSE_QUESTS) & cross-year `years: [...]` filtering.
 */

(function (global) {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. SELF-CONTAINED HELPERS & ANTI-REPEAT BAG SHUFFLER
  // ---------------------------------------------------------------------------
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const roundTo = (n, dp) => Number(n.toFixed(dp));

  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      [a, b] = [b, a % b];
    }
    return a || 1;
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
    const unique = [];
    const seen = new Set([String(correct)]);
    for (const d of distractors) {
      const key = String(d);
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(d);
      }
    }
    const pool = shuffleArray([correct, ...unique.slice(0, 3)]);
    return { options: pool, answerIndex: pool.indexOf(correct) };
  }

  // ---------------------------------------------------------------------------
  // 2. INLINE SVG GEOMETRY VISUALIZERS
  // ---------------------------------------------------------------------------
  function svgRightTriangle(baseLabel, heightLabel, hypLabel, angleLabel = '') {
    return `<svg viewBox="0 0 240 150" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <polygon points="48,22 48,118 195,118" fill="rgba(20,184,166,0.16)" stroke="#0d9488" stroke-width="2.4"/>
      <rect x="48" y="104" width="14" height="14" fill="none" stroke="#d97706" stroke-width="1.8"/>
      ${baseLabel ? `<text x="122" y="136" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="middle">${baseLabel}</text>` : ''}
      ${heightLabel ? `<text x="40" y="75" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="end">${heightLabel}</text>` : ''}
      ${hypLabel ? `<text x="132" y="64" font-size="11.5" font-weight="800" fill="#4f46e5">${hypLabel}</text>` : ''}
      ${angleLabel ? `<text x="158" y="111" font-size="11.5" font-weight="800" fill="#e11d48">${angleLabel}</text>` : ''}
    </svg>`;
  }

  function svgParallelLinesPos(deg, gPos, xPos) {
    const coords = {
      'top-TL': { x: 102, y: 38, anchor: 'end' },
      'top-TR': { x: 126, y: 38, anchor: 'start' },
      'top-BL': { x: 96, y: 62, anchor: 'end' },
      'top-BR': { x: 120, y: 62, anchor: 'start' },
      'bot-TL': { x: 156, y: 108, anchor: 'end' },
      'bot-TR': { x: 180, y: 108, anchor: 'start' },
      'bot-BL': { x: 150, y: 132, anchor: 'end' },
      'bot-BR': { x: 174, y: 132, anchor: 'start' }
    };
    const g = coords[gPos] || coords['top-BL'];
    const x = coords[xPos] || coords['bot-TR'];
    return `<svg viewBox="0 0 280 155" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <line x1="25" y1="45" x2="255" y2="45" stroke="#0f172a" stroke-width="2.5"/>
      <line x1="25" y1="115" x2="255" y2="115" stroke="#0f172a" stroke-width="2.5"/>
      <polyline points="55,40 65,45 55,50" fill="none" stroke="#0d9488" stroke-width="2"/>
      <polyline points="55,110 65,115 55,120" fill="none" stroke="#0d9488" stroke-width="2"/>
      <line x1="85" y1="15" x2="195" y2="145" stroke="#4f46e5" stroke-width="2.5"/>
      <text x="${g.x}" y="${g.y}" text-anchor="${g.anchor}" font-size="12.5" font-weight="800" fill="#0f172a">${deg}°</text>
      <text x="${x.x}" y="${x.y}" text-anchor="${x.anchor}" font-size="13" font-weight="800" fill="#e11d48">x°</text>
    </svg>`;
  }

  function svgCircleArea(val, isDiameter) {
    return `<svg viewBox="0 0 220 155" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <circle cx="110" cy="76" r="54" fill="rgba(20,184,166,0.16)" stroke="#0d9488" stroke-width="2.4"/>
      <circle cx="110" cy="76" r="3" fill="#0f172a"/>
      ${isDiameter
        ? `<line x1="56" y1="76" x2="164" y2="76" stroke="#4f46e5" stroke-width="2.2"/>
           <text x="110" y="68" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="middle">d = ${val} cm</text>`
        : `<line x1="110" y1="76" x2="164" y2="76" stroke="#4f46e5" stroke-width="2.2"/>
           <text x="137" y="68" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="middle">r = ${val} cm</text>`}
    </svg>`;
  }

  function svgBearing(bearingDeg) {
    const rad = ((bearingDeg - 90) * Math.PI) / 180;
    const cx = 120, cy = 88;
    const bx = cx + 62 * Math.cos(rad);
    const by = cy + 62 * Math.sin(rad);
    return `<svg viewBox="0 0 240 175" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <line x1="${cx}" y1="${cy}" x2="${cx}" y2="16" stroke="#64748b" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="${cx - 4}" y="12" font-size="11" font-weight="800" fill="#475569">N</text>
      <line x1="${cx}" y1="${cy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#0d9488" stroke-width="2.5"/>
      <circle cx="${cx}" cy="${cy}" r="4" fill="#0f172a"/>
      <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="4" fill="#e11d48"/>
      <text x="${cx - 14}" y="${cy + 14}" font-size="12" font-weight="800" fill="#0f172a">A</text>
      <text x="${(bx + 6).toFixed(1)}" y="${(by + 4).toFixed(1)}" font-size="12" font-weight="800" fill="#e11d48">B</text>
      <text x="14" y="162" font-size="11.5" font-weight="800" fill="#0d9488">Bearing B from A = ${String(bearingDeg).padStart(3, '0')}°</text>
    </svg>`;
  }

  function svgSimilarShapes(smallLabel, largeLabel) {
    return `<svg viewBox="0 0 280 140" class="mx-auto h-32 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <polygon points="25,115 25,65 85,115" fill="#14b8a6" fill-opacity="0.16" stroke="#0d9488" stroke-width="2.2"/>
      <text x="55" y="131" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">${smallLabel}</text>
      <polygon points="140,115 140,25 255,115" fill="#6366f1" fill-opacity="0.16" stroke="#4f46e5" stroke-width="2.2"/>
      <text x="198" y="131" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">${largeLabel}</text>
    </svg>`;
  }

  function svgCircleTheorem(centreLabel, circumLabel) {
    return `<svg viewBox="0 0 220 160" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <circle cx="110" cy="82" r="64" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <polygon points="110,18 58,118 110,82 162,118" fill="#14b8a6" fill-opacity="0.14" stroke="#0d9488" stroke-width="2"/>
      <circle cx="110" cy="82" r="3.5" fill="#0f172a"/>
      <text x="110" y="42" font-size="12" font-weight="800" fill="#0d9488" text-anchor="middle">${circumLabel}</text>
      <text x="110" y="103" font-size="12" font-weight="800" fill="#e11d48" text-anchor="middle">${centreLabel}</text>
      <text x="118" y="80" font-size="11" font-weight="800" fill="#475569">O</text>
    </svg>`;
  }

  function svgSemicircleAngle(angleA) {
    return `<svg viewBox="0 0 220 155" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <circle cx="110" cy="80" r="62" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="48" y1="80" x2="172" y2="80" stroke="#4f46e5" stroke-width="2.2"/>
      <polygon points="48,80 135,23 172,80" fill="#14b8a6" fill-opacity="0.15" stroke="#0d9488" stroke-width="2"/>
      <circle cx="110" cy="80" r="3.5" fill="#0f172a"/>
      <text x="72" y="75" font-size="11.5" font-weight="800" fill="#0f172a">${angleA}°</text>
      <text x="150" y="75" font-size="11.5" font-weight="800" fill="#e11d48">x°</text>
    </svg>`;
  }

  function svgCyclicQuad(oppAngle) {
    return `<svg viewBox="0 0 220 160" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <circle cx="110" cy="80" r="64" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <polygon points="110,16 170,66 142,135 55,105" fill="#6366f1" fill-opacity="0.15" stroke="#4f46e5" stroke-width="2.2"/>
      <text x="108" y="36" font-size="12" font-weight="800" fill="#0f172a" text-anchor="middle">${oppAngle}°</text>
      <text x="134" y="124" font-size="12" font-weight="800" fill="#e11d48" text-anchor="middle">x°</text>
    </svg>`;
  }

  function svgCircleTangent(angleO) {
    return `<svg viewBox="0 0 230 155" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <circle cx="85" cy="80" r="54" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="85" y1="80" x2="139" y2="80" stroke="#0d9488" stroke-width="2.2"/>
      <line x1="139" y1="15" x2="139" y2="145" stroke="#4f46e5" stroke-width="2.2"/>
      <line x1="85" y1="80" x2="139" y2="26" stroke="#d97706" stroke-width="2.2"/>
      <rect x="129" y="70" width="10" height="10" fill="none" stroke="#0d9488" stroke-width="1.6"/>
      <text x="108" y="74" font-size="11" font-weight="800" fill="#0f172a">${angleO}°</text>
      <text x="126" y="48" font-size="11.5" font-weight="800" fill="#e11d48">x°</text>
    </svg>`;
  }

  function svgDynamicSector(r, deg) {
    const rad = ((deg - 90) * Math.PI) / 180;
    const x2 = (105 + 54 * Math.cos(rad)).toFixed(1);
    const y2 = (82 + 54 * Math.sin(rad)).toFixed(1);
    const large = deg > 180 ? 1 : 0;
    return `<svg viewBox="0 0 210 155" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <path d="M105,82 L105,28 A54,54 0 ${large},1 ${x2},${y2} Z" fill="rgba(20,184,166,0.22)" stroke="#0d9488" stroke-width="2.2"/>
      <text x="105" y="148" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="middle">r = ${r} cm, θ = ${deg}°</text>
    </svg>`;
  }

  function svgCalcTriangle(aLabel, bLabel, deg) {
    return `<svg viewBox="0 0 240 150" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <polygon points="35,122 205,122 145,28" fill="rgba(20,184,166,0.16)" stroke="#0d9488" stroke-width="2.4"/>
      <text x="120" y="139" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="middle">${aLabel}</text>
      <text x="80" y="70" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="end">${bLabel}</text>
      <text x="64" y="114" font-size="11.5" font-weight="800" fill="#e11d48">${deg}°</text>
    </svg>`;
  }

  function svgConeOrSphere(kind, label) {
    if (kind === 'Sphere') {
      return `<svg viewBox="0 0 210 150" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
        <circle cx="105" cy="70" r="50" fill="rgba(99,102,241,0.14)" stroke="#4f46e5" stroke-width="2.2"/>
        <ellipse cx="105" cy="70" rx="50" ry="14" fill="none" stroke="#4f46e5" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="105" y="140" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="middle">${label}</text>
      </svg>`;
    }
    return `<svg viewBox="0 0 210 155" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <polygon points="105,20 55,115 155,115" fill="rgba(20,184,166,0.16)" stroke="#0d9488" stroke-width="2.2"/>
      <ellipse cx="105" cy="115" rx="50" ry="12" fill="rgba(20,184,166,0.22)" stroke="#0d9488" stroke-width="2"/>
      <line x1="105" y1="20" x2="105" y2="115" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4 3"/>
      <text x="105" y="146" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">${label}</text>
    </svg>`;
  }

  function svgCuboid3D(l, w, h) {
    return `<svg viewBox="0 0 240 155" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <rect x="45" y="55" width="110" height="65" fill="rgba(20,184,166,0.16)" stroke="#0d9488" stroke-width="2"/>
      <polygon points="45,55 82,28 192,28 155,55" fill="rgba(20,184,166,0.26)" stroke="#0d9488" stroke-width="2"/>
      <polygon points="155,55 192,28 192,93 155,120" fill="rgba(20,184,166,0.22)" stroke="#0d9488" stroke-width="2"/>
      <line x1="45" y1="120" x2="192" y2="28" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="100" y="137" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">${l} cm</text>
      <text x="184" y="114" font-size="11" font-weight="800" fill="#0f172a">${w} cm</text>
      <text x="200" y="64" font-size="11" font-weight="800" fill="#0f172a">${h} cm</text>
    </svg>`;
  }

  function svgIntersectingChords(a, b, c, dLabel) {
    return `<svg viewBox="0 0 220 155" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <circle cx="110" cy="78" r="62" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="55" y1="52" x2="168" y2="95" stroke="#0d9488" stroke-width="2.2"/>
      <line x1="75" y1="125" x2="145" y2="30" stroke="#4f46e5" stroke-width="2.2"/>
      <text x="78" y="56" font-size="11" font-weight="800" fill="#0d9488">${a}</text>
      <text x="138" y="80" font-size="11" font-weight="800" fill="#0d9488">${b}</text>
      <text x="128" y="48" font-size="11" font-weight="800" fill="#4f46e5">${c}</text>
      <text x="86" y="110" font-size="11.5" font-weight="800" fill="#e11d48">${dLabel}</text>
    </svg>`;
  }

  function svgVectorTriangle(oaLabel, abLabel, obLabel) {
    return `<svg viewBox="0 0 240 150" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <polygon points="40,120 115,28 200,120" fill="rgba(99,102,241,0.12)" stroke="#4f46e5" stroke-width="2.2"/>
      <text x="26" y="132" font-size="11.5" font-weight="900" fill="#0f172a">O</text>
      <text x="115" y="20" font-size="11.5" font-weight="900" fill="#0f172a" text-anchor="middle">A</text>
      <text x="208" y="132" font-size="11.5" font-weight="900" fill="#0f172a">B</text>
      <text x="64" y="68" font-size="11" font-weight="800" fill="#0d9488" text-anchor="end">${oaLabel}</text>
      <text x="165" y="68" font-size="11" font-weight="800" fill="#e11d48">${abLabel}</text>
      <text x="120" y="138" font-size="11" font-weight="800" fill="#4f46e5" text-anchor="middle">${obLabel}</text>
    </svg>`;
  }

  // ---------------------------------------------------------------------------
  // 3. FALLBACK ANSWER EVALUATOR
  // ---------------------------------------------------------------------------
  function parseMathValue(raw) {
    let s = String(raw ?? '').trim().toLowerCase()
      .replace(/^[a-z]\s*=\s*/i, '')
      .replace(/^[$£€]\s*/, '')
      .replace(/\s+/g, '')
      .replace(/−/g, '-')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/π/g, 'pi')
      .replace(/(?:%|°|deg(?:rees)?|cm[²³23]?|m[²³23]?|mm[²³23]?|km\/h|km|m|g|kg|litres?|l|ml|inches|miles|sides|pairs|people|pupils|minutes|cubes?)$/i, '');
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

  function fallbackEvaluateStudentAnswer(userRaw, expectedRaw, opts = {}) {
    const tol = opts.tolerance ?? 0.05;
    const expList = Array.isArray(expectedRaw) ? expectedRaw : [expectedRaw];
    const uStr = String(userRaw ?? '').trim().toLowerCase().replace(/\s+/g, '').replace(/−/g, '-');
    if (!uStr) return { status: 'wrong' };

    for (const exp of expList) {
      const eStr = String(exp ?? '').trim().toLowerCase().replace(/\s+/g, '').replace(/−/g, '-');
      if (uStr === eStr) return { status: 'correct' };
      const uVal = parseMathValue(uStr);
      const eVal = parseMathValue(eStr);
      if (Number.isFinite(uVal) && Number.isFinite(eVal) && Math.abs(uVal - eVal) <= tol) {
        if (typeof opts.strictDp === 'number') {
          const m = uStr.match(/\.(\d+)/);
          const dp = m ? m[1].length : 0;
          if (dp !== opts.strictDp) {
            return { status: 'near_miss', reason: `Round your answer to ${opts.strictDp} decimal place(s).` };
          }
        }
        return { status: 'correct' };
      }
    }
    return { status: 'wrong' };
  }

  if (typeof global.evaluateStudentAnswer !== 'function') {
    global.evaluateStudentAnswer = fallbackEvaluateStudentAnswer;
  }

  // ---------------------------------------------------------------------------
  // 4. UNIFIED SHAPE QUESTION BANK (YEAR 4 – IGCSE GRADE 9 • ALL UPGRADES MERGED)
  // ---------------------------------------------------------------------------
  const UNIFIED_SHAPE_BANK = [
    // ==================== YEAR 4 ====================
    {
      id: 'y4-shp-2d-3d-classify',
      domain: 'Shape',
      years: [4, 5],
      gradeNum: 1,
      gradeLabel: 'Year 4',
      unit: 'Year 4 • Geometry & Properties',
      topic: '2D Polygons, Triangles & Quadrilaterals',
      tier: 'foundation',
      isPractical: true,
      title: 'Classify 2D Polygons, Triangles & Quadrilaterals',
      syllabus: 'Identify acute/obtuse/right/reflex angles, classify triangles and quadrilaterals, quarter-turns, and lines of symmetry.',
      generate() {
        const mode = pickMode(this, ['angle_type', 'tri_type', 'quad_prop', 'sym_y4', 'turns']);
        if (mode === 'angle_type') {
          const deg = pickFresh(this, 'y4_ang', [25, 48, 72, 90, 115, 148, 210, 295]);
          const ans = deg < 90 ? 'Acute angle' : deg === 90 ? 'Right angle' : deg < 180 ? 'Obtuse angle' : 'Reflex angle';
          const mc = makeMC(ans, ['Acute angle', 'Right angle', 'Obtuse angle', 'Reflex angle']);
          return {
            mode: 'mc',
            prompt: `An angle measures <strong>${deg}°</strong>. What type of angle is it?`,
            ...mc,
            displayAnswer: ans,
            hint: 'Acute < 90°, Right = 90°, Obtuse is 90°–180°, Reflex is 180°–360°.',
            solution: `<strong>${ans}</strong> (${deg}°).`
          };
        }
        if (mode === 'tri_type') {
          const cases = [
            { q: 'A triangle has sides <strong>7 cm, 7 cm, and 5 cm</strong>. What type of triangle is it?', ans: 'Isosceles triangle', wrong: ['Equilateral triangle', 'Scalene triangle', 'Right-angled square'] },
            { q: 'A triangle has sides <strong>6 cm, 6 cm, and 6 cm</strong>. What type of triangle is it?', ans: 'Equilateral triangle', wrong: ['Isosceles triangle', 'Scalene triangle', 'Obtuse-only triangle'] },
            { q: 'A triangle has sides <strong>4 cm, 7 cm, and 9 cm</strong> (all different). What type of triangle is it?', ans: 'Scalene triangle', wrong: ['Isosceles triangle', 'Equilateral triangle', 'Regular triangle'] },
            { q: 'A triangle has interior angles <strong>90°, 40°, and 50°</strong>. What type of triangle is it?', ans: 'Right-angled triangle', wrong: ['Equilateral triangle', 'Obtuse triangle', 'Isosceles triangle'] }
          ];
          const item = pickFresh(this, 'y4_tri', cases);
          const mc = makeMC(item.ans, item.wrong);
          return {
            mode: 'mc',
            prompt: item.q,
            ...mc,
            displayAnswer: item.ans,
            hint: 'Equilateral = 3 equal sides; Isosceles = 2 equal sides; Scalene = 0 equal sides.',
            solution: `<strong>${item.ans}</strong>.`
          };
        }
        if (mode === 'quad_prop') {
          const cases = [
            { q: 'Which quadrilateral has <strong>4 equal sides</strong> and <strong>4 right angles</strong>?', ans: 'Square', wrong: ['Rhombus', 'Rectangle', 'Trapezium'] },
            { q: 'Which quadrilateral has <strong>4 equal sides</strong>, opposite angles equal, and <strong>no right angles</strong>?', ans: 'Rhombus', wrong: ['Square', 'Rectangle', 'Kite'] },
            { q: 'Which quadrilateral has <strong>exactly one pair</strong> of parallel sides?', ans: 'Trapezium', wrong: ['Parallelogram', 'Rhombus', 'Rectangle'] },
            { q: 'Which quadrilateral has <strong>two pairs of adjacent equal sides</strong> and <strong>no parallel sides</strong>?', ans: 'Kite', wrong: ['Parallelogram', 'Trapezium', 'Rectangle'] }
          ];
          const item = pickFresh(this, 'y4_quad', cases);
          const mc = makeMC(item.ans, item.wrong);
          return {
            mode: 'mc',
            prompt: item.q,
            ...mc,
            displayAnswer: item.ans,
            hint: 'Compare side lengths, parallel pairs, and right angles.',
            solution: `<strong>${item.ans}</strong>.`
          };
        }
        if (mode === 'turns') {
          const qTurns = pickFresh(this, 'y4_turns', [1, 2, 3, 4]);
          const deg = qTurns * 90;
          return {
            mode: 'free',
            prompt: `How many <strong>degrees</strong> are in <strong>${qTurns} quarter-turn${qTurns > 1 ? 's' : ''}</strong>?`,
            expected: [String(deg)],
            displayAnswer: `${deg}°`,
            formatHint: 'Enter a number in degrees.',
            hint: '1 quarter-turn = 90°.',
            solution: `${qTurns} × 90° = <strong>${deg}°</strong>.`
          };
        }
        const shapes = [
          { name: 'a square', ans: 4 },
          { name: 'a rectangle (non-square)', ans: 2 },
          { name: 'an equilateral triangle', ans: 3 },
          { name: 'a regular pentagon', ans: 5 },
          { name: 'a regular octagon', ans: 8 }
        ];
        const s = pickFresh(this, 'y4_sym', shapes);
        return {
          mode: 'free',
          prompt: `How many <strong>lines of symmetry</strong> does ${s.name} have?`,
          expected: [String(s.ans)],
          displayAnswer: String(s.ans),
          formatHint: 'Enter a whole number.',
          hint: 'Count how many mirror fold lines divide the shape into two identical halves.',
          solution: `It has <strong>${s.ans}</strong> lines of symmetry.`
        };
      }
    },
    {
      id: 'y4-meas-rectilinear-perimeter-area',
      domain: 'Shape',
      years: [4, 5],
      gradeNum: 1,
      gradeLabel: 'Year 4',
      unit: 'Year 4 • Length, Perimeter & Area',
      topic: 'Perimeter & Area of Rectangles',
      tier: 'foundation',
      isPractical: true,
      title: 'Perimeter & Area of Rectangles and Squares',
      syllabus: 'Calculate perimeter and area of rectangles and squares, find missing sides, and convert between cm and m.',
      generate() {
        const mode = pickMode(this, ['perim', 'area', 'square_perim', 'rev_rect_side', 'metric_cm_m']);
        if (mode === 'perim') {
          const l = randInt(6, 15), w = randInt(3, l - 1);
          const ans = 2 * (l + w);
          return {
            mode: 'free',
            prompt: `A rectangle is <strong>${l} cm</strong> long and <strong>${w} cm</strong> wide. Find its <strong>perimeter</strong>.`,
            expected: [String(ans)],
            displayAnswer: `${ans} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `Add all 4 sides: ${l} + ${w} + ${l} + ${w}.`,
            solution: `2 × (${l} + ${w}) = <strong>${ans} cm</strong>.`
          };
        }
        if (mode === 'area') {
          const l = randInt(5, 12), w = randInt(3, 9);
          const ans = l * w;
          return {
            mode: 'free',
            prompt: `A rectangle is <strong>${l} cm</strong> long and <strong>${w} cm</strong> wide. Find its <strong>area</strong>.`,
            expected: [String(ans)],
            displayAnswer: `${ans} cm²`,
            formatHint: 'Enter a number in cm².',
            hint: `Multiply length × width: ${l} × ${w}.`,
            solution: `${l} × ${w} = <strong>${ans} cm²</strong>.`
          };
        }
        if (mode === 'rev_rect_side') {
          const l = randInt(6, 14), w = randInt(3, 8), area = l * w;
          return {
            mode: 'free',
            prompt: `A rectangle has <strong>area ${area} cm²</strong> and <strong>length ${l} cm</strong>. Find its <strong>width</strong>.`,
            expected: [String(w)],
            displayAnswer: `${w} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `Divide area by length: ${area} ÷ ${l}.`,
            solution: `${area} ÷ ${l} = <strong>${w} cm</strong>.`
          };
        }
        if (mode === 'square_perim') {
          const s = randInt(4, 12), perim = 4 * s;
          return {
            mode: 'free',
            prompt: `A square has a perimeter of <strong>${perim} cm</strong>. What is the length of <strong>one side</strong>?`,
            expected: [String(s)],
            displayAnswer: `${s} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `A square has 4 equal sides: ${perim} ÷ 4.`,
            solution: `${perim} ÷ 4 = <strong>${s} cm</strong>.`
          };
        }
        const m = randInt(3, 14), cm = m * 100;
        return {
          mode: 'free',
          prompt: `Convert <strong>${m} m</strong> into <strong>centimetres (cm)</strong>.`,
          expected: [String(cm)],
          displayAnswer: `${cm} cm`,
          formatHint: 'Enter a number in cm.',
          hint: '1 metre = 100 centimetres.',
          solution: `${m} × 100 = <strong>${cm} cm</strong>.`
        };
      }
    },
    {
      id: 'y4-geo-first-quadrant-coords',
      domain: 'Shape',
      years: [4, 5],
      gradeNum: 1,
      gradeLabel: 'Year 4',
      unit: 'Year 4 • Position & Direction',
      topic: 'First-Quadrant Coordinates & Translations',
      tier: 'foundation',
      isPractical: true,
      title: 'Coordinates, Translations & Midpoints (First Quadrant)',
      syllabus: 'Read, translate, describe translations, find midpoints, and complete rectangle vertices (x, y) in the first quadrant.',
      generate() {
        const mode = pickMode(this, ['translate', 'fourth_vertex', 'describe_move', 'midpoint_grid']);
        if (mode === 'midpoint_grid') {
          const x1 = randInt(1, 5), x2 = x1 + pick([2, 4, 6]);
          const y = randInt(1, 8);
          const mx = (x1 + x2) / 2;
          return {
            mode: 'free',
            prompt: `Find the <strong>midpoint</strong> of the horizontal line segment joining <strong>(${x1}, ${y})</strong> and <strong>(${x2}, ${y})</strong>.`,
            expected: [`(${mx},${y})`],
            displayAnswer: `(${mx}, ${y})`,
            formatHint: 'Enter coordinates like (4, 5).',
            hint: `Average the x-coordinates: (${x1} + ${x2}) ÷ 2.`,
            solution: `(${x1} + ${x2}) ÷ 2 = ${mx}, y stays ${y} ⇒ <strong>(${mx}, ${y})</strong>.`
          };
        }
        if (mode === 'describe_move') {
          const x1 = randInt(1, 5), y1 = randInt(1, 5);
          const dx = randInt(2, 5), dy = randInt(1, 4);
          const ans = `${dx} right, ${dy} up`;
          const mc = makeMC(ans, [
            `${dy} right, ${dx} up`,
            `${dx} left, ${dy} down`,
            `${dx} right, ${dy} down`
          ]);
          return {
            mode: 'mc',
            prompt: `Point A moves from <strong>(${x1}, ${y1})</strong> to <strong>(${x1 + dx}, ${y1 + dy})</strong>. Describe the translation.`,
            ...mc,
            displayAnswer: ans,
            hint: `x increased by ${dx} (right) and y increased by ${dy} (up).`,
            solution: `<strong>${ans}</strong>.`
          };
        }
        if (mode === 'fourth_vertex') {
          const x1 = randInt(1, 5), x2 = x1 + randInt(3, 6);
          const y1 = randInt(1, 5), y2 = y1 + randInt(2, 5);
          return {
            mode: 'free',
            prompt: `Three corners of an axis-aligned rectangle are <strong>(${x1}, ${y1})</strong>, <strong>(${x2}, ${y1})</strong>, and <strong>(${x1}, ${y2})</strong>. Write the coordinates of the <strong>fourth corner</strong>.`,
            expected: [`(${x2},${y2})`],
            displayAnswer: `(${x2}, ${y2})`,
            formatHint: 'Enter coordinates like (7, 6).',
            hint: 'Match the opposite x-coordinate and opposite y-coordinate.',
            solution: `The missing corner pairs x = ${x2} with y = ${y2} ⇒ <strong>(${x2}, ${y2})</strong>.`
          };
        }
        const x = randInt(2, 7), y = randInt(2, 7);
        const dx = randInt(1, 4), dy = randInt(1, 4);
        const leftRight = Math.random() < 0.5 ? 'right' : 'left';
        const upDown = Math.random() < 0.5 ? 'up' : 'down';
        const nx = leftRight === 'right' ? x + dx : Math.max(0, x - dx);
        const ny = upDown === 'up' ? y + dy : Math.max(0, y - dy);
        const actualDx = Math.abs(nx - x);
        const actualDy = Math.abs(ny - y);
        return {
          mode: 'free',
          prompt: `Point <strong>P(${x}, ${y})</strong> moves <strong>${actualDx} units ${leftRight}</strong> and <strong>${actualDy} units ${upDown}</strong>. Write the new coordinates as <strong>(x, y)</strong>.`,
          expected: [`(${nx},${ny})`],
          displayAnswer: `(${nx}, ${ny})`,
          formatHint: 'Enter coordinates like (5, 8).',
          hint: `${leftRight === 'right' ? 'Add to' : 'Subtract from'} x, and ${upDown === 'up' ? 'add to' : 'subtract from'} y.`,
          solution: `<strong>(${nx}, ${ny})</strong>.`
        };
      }
    },

    // ==================== YEAR 5 ====================
    {
      id: 'y5-meas-perimeter-rectilinear',
      domain: 'Shape',
      years: [5, 6],
      gradeNum: 1,
      gradeLabel: 'Year 5',
      unit: 'Year 5 • Perimeter & Area',
      topic: 'Perimeter of Compound L-Shapes & Regular Polygons',
      tier: 'foundation',
      title: 'Perimeter of Rectilinear L-Shapes & Regular Polygons',
      syllabus: 'Calculate perimeter of composite L-shapes (including unlabelled edges) and regular polygons (forward & reverse).',
      generate() {
        const mode = pickMode(this, ['all_labeled', 'missing_edges', 'regular_poly']);
        if (mode === 'regular_poly') {
          const polys = [
            { n: 5, name: 'regular pentagon' },
            { n: 6, name: 'regular hexagon' },
            { n: 7, name: 'regular heptagon' },
            { n: 8, name: 'regular octagon' }
          ];
          const p = pickFresh(this, 'reg_p', polys);
          const side = randInt(4, 14), perim = p.n * side;
          const askSide = Math.random() < 0.5;
          return askSide
            ? {
                mode: 'free',
                prompt: `A <strong>${p.name}</strong> has a perimeter of <strong>${perim} cm</strong>. Find the length of <strong>one side</strong>.`,
                expected: [String(side)],
                displayAnswer: `${side} cm`,
                formatHint: 'Enter a number in cm.',
                hint: `Divide the perimeter by ${p.n} equal sides: ${perim} ÷ ${p.n}.`,
                solution: `${perim} ÷ ${p.n} = <strong>${side} cm</strong>.`
              }
            : {
                mode: 'free',
                prompt: `A <strong>${p.name}</strong> has side length <strong>${side} cm</strong>. Find its total <strong>perimeter</strong>.`,
                expected: [String(perim)],
                displayAnswer: `${perim} cm`,
                formatHint: 'Enter a number in cm.',
                hint: `Multiply ${p.n} × ${side}.`,
                solution: `${p.n} × ${side} = <strong>${perim} cm</strong>.`
              };
        }

        const outerW = randInt(12, 20), outerH = randInt(10, 16);
        const cutW = randInt(4, outerW - 4), cutH = randInt(3, outerH - 4);
        const remTop = outerW - cutW, remRight = outerH - cutH;
        const perim = 2 * (outerW + outerH);

        if (mode === 'missing_edges') {
          const svg = `<svg viewBox="0 0 320 195" class="mx-auto w-full max-w-md rounded-xl bg-white p-2 ring-1 ring-slate-200">
            <polygon points="75,35 195,35 195,85 255,85 255,155 75,155" fill="rgba(16,185,129,0.16)" stroke="#059669" stroke-width="3"/>
            <text x="135" y="26" fill="#0f172a" font-size="12" font-weight="800" text-anchor="middle">${remTop} cm</text>
            <text x="205" y="65" fill="#e11d48" font-size="12" font-weight="800">a</text>
            <text x="225" y="78" fill="#e11d48" font-size="12" font-weight="800" text-anchor="middle">b</text>
            <text x="265" y="124" fill="#0f172a" font-size="12" font-weight="800">${remRight} cm</text>
            <text x="165" y="175" fill="#0f172a" font-size="12" font-weight="800" text-anchor="middle">${outerW} cm</text>
            <text x="64" y="100" fill="#0f172a" font-size="12" font-weight="800" text-anchor="end">${outerH} cm</text>
          </svg>`;
          return {
            mode: 'free',
            visual: svg,
            prompt: 'Two inner edges (<strong>a</strong> and <strong>b</strong>) are unlabelled. Deduce their lengths and find the total <strong>perimeter</strong>.',
            expected: [String(perim)],
            displayAnswer: `${perim} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `a = ${outerH} − ${remRight} = ${cutH} cm, and b = ${outerW} − ${remTop} = ${cutW} cm.`,
            solution: `a = ${cutH} cm, b = ${cutW} cm. Total perimeter = 2 × (${outerW} + ${outerH}) = <strong>${perim} cm</strong>.`
          };
        }

        const svg = `<svg viewBox="0 0 320 195" class="mx-auto w-full max-w-md rounded-xl bg-white p-2 ring-1 ring-slate-200">
          <polygon points="75,35 195,35 195,85 255,85 255,155 75,155" fill="rgba(16,185,129,0.16)" stroke="#059669" stroke-width="3"/>
          <text x="135" y="26" fill="#0f172a" font-size="12" font-weight="800" text-anchor="middle">${remTop} cm</text>
          <text x="205" y="65" fill="#0f172a" font-size="12" font-weight="800">${cutH} cm</text>
          <text x="225" y="78" fill="#0f172a" font-size="12" font-weight="800" text-anchor="middle">${cutW} cm</text>
          <text x="265" y="124" fill="#0f172a" font-size="12" font-weight="800">${remRight} cm</text>
          <text x="165" y="175" fill="#0f172a" font-size="12" font-weight="800" text-anchor="middle">${outerW} cm</text>
          <text x="64" y="100" fill="#0f172a" font-size="12" font-weight="800" text-anchor="end">${outerH} cm</text>
        </svg>`;
        return {
          mode: 'free',
          visual: svg,
          prompt: 'Find the total <strong>perimeter</strong> of this compound L-shape.',
          expected: [String(perim)],
          displayAnswer: `${perim} cm`,
          formatHint: 'Enter a number in cm.',
          hint: 'Walk around all 6 outer edges and add every length together.',
          solution: `${remTop} + ${cutH} + ${cutW} + ${remRight} + ${outerW} + ${outerH} = <strong>${perim} cm</strong>.`
        };
      }
    },
    {
      id: 'y5-meas-area-compound',
      domain: 'Shape',
      years: [5, 6, 7],
      gradeNum: 2,
      gradeLabel: 'Year 5',
      unit: 'Year 5 • Perimeter & Area',
      topic: 'Area of Compound Shapes',
      tier: 'foundation',
      title: 'Area of Compound Shapes (L-Shapes, Borders & Gables)',
      syllabus: 'Calculate compound areas by splitting into rectangles/triangles, subtracting cut-outs, or finding uniform border paths.',
      generate() {
        const mode = pickMode(this, ['l_split', 'cutout', 'path_border', 'house_gable']);
        if (mode === 'path_border') {
          const l = randInt(6, 12), w = randInt(4, 8), p = pick([1, 2]);
          const area = (l + 2 * p) * (w + 2 * p) - l * w;
          return {
            mode: 'free',
            prompt: `A rectangular lawn measuring <strong>${l} m × ${w} m</strong> is surrounded on all four sides by a path of uniform width <strong>${p} m</strong>. Find the <strong>area of the path</strong>.`,
            expected: [String(area)],
            displayAnswer: `${area} m²`,
            formatHint: 'Enter a number in m².',
            hint: `Outer rectangle is (${l + 2 * p} m × ${w + 2 * p} m). Subtract the lawn area (${l * w} m²).`,
            solution: `(${l + 2 * p} × ${w + 2 * p}) − (${l} × ${w}) = ${(l + 2 * p) * (w + 2 * p)} − ${l * w} = <strong>${area} m²</strong>.`
          };
        }
        if (mode === 'house_gable') {
          const w = randInt(4, 10) * 2, wallH = randInt(4, 8), roofH = randInt(3, 6);
          const area = w * wallH + (w * roofH) / 2;
          return {
            mode: 'free',
            prompt: `The front of a shed is a rectangle <strong>${w} m wide × ${wallH} m high</strong> topped by a triangular roof of height <strong>${roofH} m</strong>. Find the total area.`,
            expected: [String(area)],
            displayAnswer: `${area} m²`,
            formatHint: 'Enter a number in m².',
            hint: `Rectangle (${w} × ${wallH}) + Triangle (½ × ${w} × ${roofH}).`,
            solution: `${w * wallH} + ${(w * roofH) / 2} = <strong>${area} m²</strong>.`
          };
        }
        if (mode === 'cutout') {
          const outerW = randInt(10, 16), outerH = randInt(8, 13);
          const holeW = randInt(3, 6), holeH = randInt(2, 5);
          const area = outerW * outerH - holeW * holeH;
          return {
            mode: 'free',
            prompt: `A rectangular wall measuring <strong>${outerW} m × ${outerH} m</strong> has a rectangular window measuring <strong>${holeW} m × ${holeH} m</strong> cut out of it. Find the <strong>shaded wall area</strong>.`,
            expected: [String(area)],
            displayAnswer: `${area} m²`,
            formatHint: 'Enter a number in m².',
            hint: `Outer rectangle area (${outerW * outerH}) minus window area (${holeW * holeH}).`,
            solution: `(${outerW} × ${outerH}) − (${holeW} × ${holeH}) = ${outerW * outerH} − ${holeW * holeH} = <strong>${area} m²</strong>.`
          };
        }
        const leftW = randInt(4, 8), totalH = randInt(9, 14);
        const rightW = randInt(5, 9), rightH = randInt(4, totalH - 3);
        const totalW = leftW + rightW;
        const area = leftW * totalH + rightW * rightH;
        const svg = `<svg viewBox="0 0 320 195" class="mx-auto w-full max-w-md rounded-xl bg-white p-2 ring-1 ring-slate-200">
          <polygon points="75,30 145,30 145,95 245,95 245,160 75,160" fill="rgba(16,185,129,0.16)" stroke="#059669" stroke-width="3"/>
          <text x="110" y="22" fill="#0f172a" font-size="12" font-weight="800" text-anchor="middle">${leftW} cm</text>
          <text x="64" y="98" fill="#0f172a" font-size="12" font-weight="800" text-anchor="end">${totalH} cm</text>
          <text x="255" y="132" fill="#0f172a" font-size="12" font-weight="800">${rightH} cm</text>
          <text x="160" y="178" fill="#0f172a" font-size="12" font-weight="800" text-anchor="middle">${totalW} cm</text>
        </svg>`;
        return {
          mode: 'free',
          visual: svg,
          prompt: 'Split this compound shape into two rectangles to calculate its total <strong>area</strong> in cm².',
          expected: [String(area)],
          displayAnswer: `${area} cm²`,
          formatHint: 'Enter a number in cm².',
          hint: `Left rectangle = ${leftW} × ${totalH}. Right rectangle width = ${totalW} − ${leftW} = ${rightW} cm.`,
          solution: `(${leftW} × ${totalH}) + (${rightW} × ${rightH}) = ${leftW * totalH} + ${rightW * rightH} = <strong>${area} cm²</strong>.`
        };
      }
    },
    {
      id: 'y5-geo-angles-around-point',
      domain: 'Shape',
      years: [5, 6, 7],
      gradeNum: 2,
      gradeLabel: 'Year 5',
      unit: 'Year 5 • Properties of Shapes',
      topic: 'Angles Around a Point (360°)',
      tier: 'foundation',
      title: 'Angles Around a Point (360°)',
      syllabus: 'Use the fact that angles around a full turn at a point sum to 360° (including ratio splits).',
      generate() {
        const mode = pickMode(this, ['three_angles', 'right_angle_plus', 'ratio_point']);
        if (mode === 'right_angle_plus') {
          const a = randInt(105, 165), ans = 360 - 90 - a;
          return {
            mode: 'free',
            prompt: `Three angles meet at a point: a <strong>right angle (90°)</strong>, an angle of <strong>${a}°</strong>, and angle <strong>x</strong>. Find <strong>x</strong>.`,
            expected: [String(ans)],
            displayAnswer: `${ans}°`,
            formatHint: 'Enter a number in degrees.',
            hint: `360° − (90° + ${a}°).`,
            solution: `360° − ${90 + a}° = <strong>${ans}°</strong>.`
          };
        }
        if (mode === 'ratio_point') {
          const ratios = [[1, 2, 3], [2, 3, 4], [1, 3, 5], [2, 3, 5], [1, 4, 5]];
          const [r1, r2, r3] = pickFresh(this, 'pt_ratio', ratios);
          const part = 360 / (r1 + r2 + r3);
          const largest = r3 * part;
          return {
            mode: 'free',
            prompt: `Three angles around a point are in the ratio <strong>${r1} : ${r2} : ${r3}</strong>. Find the size of the <strong>largest</strong> angle.`,
            expected: [String(largest)],
            displayAnswer: `${largest}°`,
            formatHint: 'Enter a number in degrees.',
            hint: `Total parts = ${r1 + r2 + r3}. Each part = 360° ÷ ${r1 + r2 + r3} = ${part}°.`,
            solution: `${r3} × ${part}° = <strong>${largest}°</strong>.`
          };
        }
        const a = randInt(95, 150), b = randInt(85, 140), ans = 360 - (a + b);
        return {
          mode: 'free',
          prompt: `Three angles meet at a point (360°). Two measure <strong>${a}°</strong> and <strong>${b}°</strong>. Find the third angle.`,
          expected: [String(ans)],
          displayAnswer: `${ans}°`,
          formatHint: 'Enter a number in degrees.',
          hint: `Subtract (${a} + ${b}) from 360°.`,
          solution: `360° − (${a}° + ${b}°) = 360° − ${a + b}° = <strong>${ans}°</strong>.`
        };
      }
    },
    {
      id: 'y5-geo-3d-properties',
      domain: 'Shape',
      years: [5, 6],
      gradeNum: 1,
      gradeLabel: 'Year 5',
      unit: 'Year 5 • Properties of Shapes',
      topic: '3D Shapes: Faces, Edges, Vertices & Nets',
      tier: 'foundation',
      title: '3D Shapes: Faces, Edges, Vertices, Nets & Euler',
      syllabus: 'Identify faces, edges, vertices, 3D nets, and apply Euler’s formula (F + V − E = 2).',
      generate() {
        const mode = pickMode(this, ['count', 'net_mc', 'euler']);
        if (mode === 'net_mc') {
          const nets = [
            { desc: '1 square and 4 congruent triangles', ans: 'Square-based pyramid', wrong: ['Triangular prism', 'Cube', 'Tetrahedron'] },
            { desc: '2 congruent triangles and 3 rectangles', ans: 'Triangular prism', wrong: ['Square-based pyramid', 'Cylinder', 'Cuboid'] },
            { desc: '2 circles and 1 rectangle', ans: 'Cylinder', wrong: ['Cone', 'Sphere', 'Hexagonal prism'] },
            { desc: '4 equilateral triangles', ans: 'Tetrahedron', wrong: ['Square-based pyramid', 'Triangular prism', 'Octahedron'] }
          ];
          const item = pickFresh(this, 'net_3d', nets);
          const mc = makeMC(item.ans, item.wrong);
          return {
            mode: 'mc',
            prompt: `A 3D net consists of <strong>${item.desc}</strong>. Which 3D solid does it fold into?`,
            ...mc,
            displayAnswer: item.ans,
            hint: 'Count the base shapes and side faces.',
            solution: `<strong>${item.ans}</strong>.`
          };
        }
        if (mode === 'euler') {
          const solids = [
            { f: 7, v: 10, e: 15 }, { f: 8, v: 12, e: 18 }, { f: 6, v: 8, e: 12 }, { f: 9, v: 14, e: 21 }
          ];
          const s = pickFresh(this, 'euler_s', solids);
          return {
            mode: 'free',
            prompt: `A polyhedron has <strong>${s.f} faces</strong> and <strong>${s.v} vertices</strong>. Use Euler's formula (<strong>F + V − E = 2</strong>) to find its number of <strong>edges (E)</strong>.`,
            expected: [String(s.e)],
            displayAnswer: String(s.e),
            formatHint: 'Enter a whole number.',
            hint: `E = F + V − 2 = ${s.f} + ${s.v} − 2.`,
            solution: `${s.f} + ${s.v} − 2 = <strong>${s.e} edges</strong>.`
          };
        }
        const shapes = [
          { name: 'square-based pyramid', faces: 5, edges: 8, vertices: 5 },
          { name: 'triangular prism', faces: 5, edges: 9, vertices: 6 },
          { name: 'hexagonal prism', faces: 8, edges: 18, vertices: 12 },
          { name: 'tetrahedron (triangular pyramid)', faces: 4, edges: 6, vertices: 4 },
          { name: 'pentagonal prism', faces: 7, edges: 15, vertices: 10 },
          { name: 'octagonal prism', faces: 10, edges: 24, vertices: 16 }
        ];
        const s = pickFresh(this, 'y5_3d', shapes);
        const prop = pickFresh(this, 'y5_3d_prop', ['faces', 'edges', 'vertices']);
        return {
          mode: 'free',
          prompt: `How many <strong>${prop}</strong> does a <strong>${s.name}</strong> have?`,
          expected: [String(s[prop])],
          displayAnswer: String(s[prop]),
          formatHint: 'Enter a whole number.',
          hint: `Euler's formula: F + V − E = 2 (${s.faces} faces, ${s.edges} edges, ${s.vertices} vertices).`,
          solution: `A ${s.name} has <strong>${s[prop]} ${prop}</strong>.`
        };
      }
    },

    // ==================== YEAR 6 ====================
    {
      id: 'y6-alg-area-parallelogram-rev-tri',
      domain: 'Shape',
      years: [6, 7, 8],
      gradeNum: 2,
      gradeLabel: 'Year 6',
      unit: 'Year 6 • Area & Volume',
      topic: 'Parallelograms, Rhombuses & Reverse Triangles',
      tier: 'foundation',
      title: 'Parallelograms, Rhombuses & Reverse Triangle Area',
      syllabus: 'Calculate parallelogram area (forward & reverse), rhombus area from diagonals (½d₁d₂), and reverse triangle base/height.',
      generate() {
        const mode = pickMode(this, ['para', 'rev_para_h', 'rhombus_diag', 'rev_tri_h', 'rev_tri_b']);
        if (mode === 'para') {
          const base = randInt(7, 15), perpH = randInt(4, 9), slant = perpH + randInt(2, 4);
          const area = base * perpH;
          return {
            mode: 'free',
            prompt: `A parallelogram has base <strong>${base} cm</strong>, perpendicular height <strong>${perpH} cm</strong>, and slanted side <strong>${slant} cm</strong>. Calculate its <strong>area</strong>.`,
            expected: [String(area)],
            displayAnswer: `${area} cm²`,
            formatHint: 'Enter a number in cm².',
            hint: `Use the perpendicular height (${perpH} cm), not the slanted side.`,
            solution: `${base} × ${perpH} = <strong>${area} cm²</strong>.`
          };
        }
        if (mode === 'rev_para_h') {
          const base = randInt(6, 14), h = randInt(4, 10), area = base * h;
          return {
            mode: 'free',
            prompt: `A parallelogram has an <strong>area of ${area} cm²</strong> and a <strong>base of ${base} cm</strong>. Find its perpendicular height.`,
            expected: [String(h)],
            displayAnswer: `${h} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `Height = Area ÷ Base = ${area} ÷ ${base}.`,
            solution: `${area} ÷ ${base} = <strong>${h} cm</strong>.`
          };
        }
        if (mode === 'rhombus_diag') {
          const d1 = pickFresh(this, 'rh_d1', [6, 8, 10, 12, 14]), d2 = randInt(5, 13);
          const area = (d1 * d2) / 2;
          return {
            mode: 'free',
            prompt: `A rhombus (or kite) has diagonals measuring <strong>${d1} cm</strong> and <strong>${d2} cm</strong>. Calculate its <strong>area</strong>.`,
            expected: [String(area)],
            displayAnswer: `${area} cm²`,
            formatHint: 'Enter a number in cm².',
            hint: `Area = ½ × d₁ × d₂ = 0.5 × ${d1} × ${d2}.`,
            solution: `½ × ${d1} × ${d2} = <strong>${area} cm²</strong>.`
          };
        }
        if (mode === 'rev_tri_b') {
          const base = randInt(5, 14), height = pickFresh(this, 'rev_tri_h', [4, 6, 8, 10, 12]);
          const area = (base * height) / 2;
          return {
            mode: 'free',
            prompt: `A triangle has an <strong>area of ${area} cm²</strong> and a perpendicular <strong>height of ${height} cm</strong>. Find its <strong>base</strong>.`,
            expected: [String(base)],
            displayAnswer: `${base} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `(2 × ${area}) ÷ ${height}.`,
            solution: `(${area} × 2) ÷ ${height} = <strong>${base} cm</strong>.`
          };
        }
        const base = pickFresh(this, 'rev_tri_b', [6, 8, 9, 10, 12]), height = randInt(4, 11);
        const area = (base * height) / 2;
        return {
          mode: 'free',
          prompt: `A triangle has an <strong>area of ${area} cm²</strong> and a <strong>base of ${base} cm</strong>. Find its perpendicular height.`,
          expected: [String(height)],
          displayAnswer: `${height} cm`,
          formatHint: 'Enter a number in cm.',
          hint: `(2 × ${area}) ÷ ${base}.`,
          solution: `(${area} × 2) ÷ ${base} = <strong>${height} cm</strong>.`
        };
      }
    },
    {
      id: 'y6-alg-volume-cuboid',
      domain: 'Shape',
      years: [5, 6, 7, 8],
      gradeNum: 2,
      gradeLabel: 'Year 6',
      unit: 'Year 6 • Area & Volume',
      topic: 'Volume of Cubes & Cuboids (Forward, Reverse & Packing)',
      tier: 'foundation',
      title: 'Volume of Cubes & Cuboids (Packing & SA→Volume)',
      syllabus: 'Calculate cuboid volume, reverse height, cube edge from volume, cube packing, and cube surface area to volume.',
      generate() {
        const mode = pickMode(this, ['forward', 'reverse_h', 'cube_edge', 'cube_pack', 'cube_sa_to_vol']);
        if (mode === 'cube_pack') {
          const s = 2;
          const nx = randInt(2, 5), ny = randInt(2, 4), nz = randInt(2, 4);
          const ans = nx * ny * nz;
          return {
            mode: 'free',
            prompt: `How many <strong>${s} cm × ${s} cm × ${s} cm</strong> cubes can fit completely inside a box measuring <strong>${nx * s} cm × ${ny * s} cm × ${nz * s} cm</strong>?`,
            expected: [String(ans)],
            displayAnswer: `${ans} cubes`,
            formatHint: 'Enter a whole number.',
            hint: `Along each edge: ${nx} × ${ny} × ${nz}.`,
            solution: `(${nx * s}÷${s}) × (${ny * s}÷${s}) × (${nz * s}÷${s}) = ${nx} × ${ny} × ${nz} = <strong>${ans} cubes</strong>.`
          };
        }
        if (mode === 'cube_sa_to_vol') {
          const s = pickFresh(this, 'csa_s', [2, 3, 4, 5, 6]);
          const sa = 6 * s * s, vol = s * s * s;
          return {
            mode: 'free',
            prompt: `A cube has a total <strong>surface area of ${sa} cm²</strong>. Calculate its <strong>volume</strong> in cm³.`,
            expected: [String(vol)],
            displayAnswer: `${vol} cm³`,
            formatHint: 'Enter a number in cm³.',
            hint: `1 face area = ${sa} ÷ 6 = ${s * s} cm² ⇒ edge = ${s} cm ⇒ volume = ${s}³.`,
            solution: `Edge = √(${sa} ÷ 6) = ${s} cm ⇒ Volume = ${s}³ = <strong>${vol} cm³</strong>.`
          };
        }
        if (mode === 'cube_edge') {
          const s = pickFresh(this, 'cube_s', [2, 3, 4, 5, 6, 7, 8, 9, 10]);
          const vol = s * s * s;
          return {
            mode: 'free',
            prompt: `A cube has a volume of <strong>${vol} cm³</strong>. Find the length of <strong>one edge</strong>.`,
            expected: [String(s)],
            displayAnswer: `${s} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `Find the cube root: ∛${vol}.`,
            solution: `∛${vol} = <strong>${s} cm</strong>.`
          };
        }
        const l = randInt(5, 10), w = randInt(3, 6), h = randInt(3, 8);
        const vol = l * w * h;
        if (mode === 'reverse_h') {
          return {
            mode: 'free',
            visual: svgCuboid3D(l, w, '?'),
            prompt: `A cuboid has volume <strong>${vol} cm³</strong>, length <strong>${l} cm</strong>, and width <strong>${w} cm</strong>. Find its height.`,
            expected: [String(h)],
            displayAnswer: `${h} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `${vol} ÷ (${l} × ${w}).`,
            solution: `${vol} ÷ ${l * w} = <strong>${h} cm</strong>.`
          };
        }
        return {
          mode: 'free',
          visual: svgCuboid3D(l, w, h),
          prompt: `Calculate the <strong>volume</strong> of a cuboid measuring <strong>${l} cm × ${w} cm × ${h} cm</strong>.`,
          expected: [String(vol)],
          displayAnswer: `${vol} cm³`,
          formatHint: 'Enter a number in cm³.',
          hint: `Multiply ${l} × ${w} × ${h}.`,
          solution: `${l} × ${w} × ${h} = <strong>${vol} cm³</strong>.`
        };
      }
    },
    {
      id: 'y6-shape-angles-quads-reflections',
      domain: 'Shape',
      years: [6, 7, 8, 9],
      gradeNum: 2,
      gradeLabel: 'Year 6',
      unit: 'Year 6 • Angles & Transformations',
      topic: 'Quadrilaterals, Reflections & Rotations',
      tier: 'foundation',
      title: 'Quadrilateral Angles, Reflections & Rotations',
      syllabus: 'Find missing angles in quadrilaterals (360°), reflect points in axes or y = x, and rotate points around (0, 0).',
      generate() {
        const mode = pickMode(this, ['quad', 'reflect_axis', 'reflect_yx', 'rotate_origin']);
        const x = pick([-4, -3, -2, 2, 3, 4]), y = pick([-5, -3, -2, 2, 3, 5]);
        if (mode === 'reflect_axis') {
          const reflectX = Math.random() < 0.5;
          const ansX = reflectX ? x : -x;
          const ansY = reflectX ? -y : y;
          return {
            mode: 'free',
            prompt: `Point <strong>A(${x}, ${y})</strong> is reflected in the <strong>${reflectX ? 'x-axis' : 'y-axis'}</strong>. What are the new coordinates?`,
            expected: [`(${ansX},${ansY})`],
            displayAnswer: `(${ansX}, ${ansY})`,
            formatHint: 'Enter coordinates like (-3, 4).',
            hint: reflectX ? 'Reflecting in the x-axis flips the sign of y.' : 'Reflecting in the y-axis flips the sign of x.',
            solution: `<strong>(${ansX}, ${ansY})</strong>.`
          };
        }
        if (mode === 'reflect_yx') {
          return {
            mode: 'free',
            prompt: `Point <strong>A(${x}, ${y})</strong> is reflected in the line <strong>y = x</strong>. What are the new coordinates?`,
            expected: [`(${y},${x})`],
            displayAnswer: `(${y}, ${x})`,
            formatHint: 'Enter coordinates like (3, -2).',
            hint: 'Reflecting in y = x swaps the x and y coordinates: (x, y) → (y, x).',
            solution: `Swapping x and y gives <strong>(${y}, ${x})</strong>.`
          };
        }
        if (mode === 'rotate_origin') {
          const rot = pickFresh(this, 'rot_type', ['90° clockwise', '90° anticlockwise', '180°']);
          let ansX, ansY, rule;
          if (rot === '90° clockwise') {
            ansX = y; ansY = -x; rule = '(x, y) → (y, −x)';
          } else if (rot === '90° anticlockwise') {
            ansX = -y; ansY = x; rule = '(x, y) → (−y, x)';
          } else {
            ansX = -x; ansY = -y; rule = '(x, y) → (−x, −y)';
          }
          return {
            mode: 'free',
            prompt: `Point <strong>A(${x}, ${y})</strong> is rotated <strong>${rot}</strong> about the origin <strong>(0, 0)</strong>. What are the new coordinates?`,
            expected: [`(${ansX},${ansY})`],
            displayAnswer: `(${ansX}, ${ansY})`,
            formatHint: 'Enter coordinates like (-3, 2).',
            hint: `Rotation rule for ${rot}: ${rule}.`,
            solution: `${rule} ⇒ <strong>(${ansX}, ${ansY})</strong>.`
          };
        }
        const a1 = randInt(80, 115), a2 = randInt(75, 110), a3 = randInt(70, 105);
        const ans = 360 - a1 - a2 - a3;
        return {
          mode: 'free',
          prompt: `Three interior angles of a <strong>quadrilateral</strong> are <strong>${a1}°</strong>, <strong>${a2}°</strong>, and <strong>${a3}°</strong>. Find the fourth angle.`,
          expected: [String(ans)],
          displayAnswer: `${ans}°`,
          formatHint: 'Enter a number in degrees.',
          hint: 'Interior angles of a quadrilateral sum to 360°.',
          solution: `360° − (${a1}° + ${a2}° + ${a3}°) = <strong>${ans}°</strong>.`
        };
      }
    },

    // ==================== YEAR 7 ====================
    {
      id: 'y7-u5-core-trapezium-fixed-perim',
      domain: 'Shape',
      years: [7, 8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Year 7',
      unit: 'Year 7 • Area & Perimeter',
      topic: 'Area of Trapeziums & Fixed-Perimeter Max Area',
      tier: 'core',
      title: 'Area of Trapeziums (Forward, Reverse h/b) & Max Area',
      syllabus: 'Calculate trapezium area ½(a + b)h, solve backwards for height h or parallel side b, and find max area for fixed perimeter.',
      generate() {
        const mode = pickMode(this, ['trap', 'rev_trap_h', 'rev_trap_b', 'maxArea']);
        if (mode === 'rev_trap_b') {
          const a = randInt(4, 9), b = a + randInt(3, 8), h = pickFresh(this, 'trap_rb_h', [4, 6, 8, 10]);
          const area = 0.5 * (a + b) * h;
          return {
            mode: 'free',
            prompt: `A trapezium has area <strong>${area} cm²</strong>, perpendicular height <strong>${h} cm</strong>, and one parallel side <strong>a = ${a} cm</strong>. Find the other parallel side <strong>b</strong>.`,
            expected: [String(b)],
            displayAnswer: `${b} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `a + b = (2 × ${area}) ÷ ${h} = ${a + b}. Subtract ${a}.`,
            solution: `(2 × ${area}) ÷ ${h} − ${a} = ${a + b} − ${a} = <strong>${b} cm</strong>.`
          };
        }
        if (mode === 'trap') {
          const a = randInt(4, 10), b = a + randInt(2, 8), h = pickFresh(this, 'trap_h', [4, 6, 8, 10]);
          const area = 0.5 * (a + b) * h;
          return {
            mode: 'free',
            prompt: `A trapezium has parallel sides of <strong>${a} cm</strong> and <strong>${b} cm</strong>, and perpendicular height <strong>${h} cm</strong>. Calculate its area (in cm²).`,
            expected: [String(area)],
            displayAnswer: `${area} cm²`,
            formatHint: 'Enter a number in cm².',
            hint: 'Area = ½(a + b) × h.',
            solution: `½(${a} + ${b}) × ${h} = <strong>${area} cm²</strong>.`
          };
        }
        if (mode === 'rev_trap_h') {
          const a = randInt(4, 9), b = a + randInt(2, 8), h = randInt(3, 9);
          const area = 0.5 * (a + b) * h;
          return {
            mode: 'free',
            prompt: `A trapezium has parallel sides <strong>${a} cm</strong> and <strong>${b} cm</strong>, and an <strong>area of ${area} cm²</strong>. Find its perpendicular height <strong>h</strong>.`,
            expected: [String(h)],
            displayAnswer: `${h} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `Average parallel width = (${a} + ${b}) ÷ 2 = ${0.5 * (a + b)} cm. Divide ${area} by ${0.5 * (a + b)}.`,
            solution: `h = (2 × ${area}) ÷ (${a} + ${b}) = <strong>${h} cm</strong>.`
          };
        }
        const side = randInt(4, 12), perim = side * 4, maxArea = side * side;
        return {
          mode: 'free',
          prompt: `A rectangle has a fixed perimeter of <strong>${perim} cm</strong>. What is the <strong>maximum possible area</strong> (in cm²) it can have?`,
          expected: [String(maxArea)],
          displayAnswer: `${maxArea} cm²`,
          formatHint: 'Enter a number in cm².',
          hint: 'A rectangle with fixed perimeter achieves maximum area when formed into a square.',
          solution: `Side = ${perim} ÷ 4 = ${side} cm ⇒ Max area = ${side}² = <strong>${maxArea} cm²</strong>.`
        };
      }
    },
    {
      id: 'y7-u5-ext-circumference-prism-sa',
      domain: 'Shape',
      years: [7, 8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Year 7',
      unit: 'Year 7 • Circles & 3D Solids',
      topic: 'Circumference, Semicircles, Quarter-Circles & Cuboid SA',
      tier: 'extension',
      isExtension: true,
      title: 'Circumference (Forward/Reverse), Arcs & Cuboid SA',
      syllabus: 'Calculate exact circumference, reverse radius from Cπ, semicircle/quarter-circle perimeters, and cuboid surface area.',
      generate() {
        const mode = pickMode(this, ['circ_r', 'circ_d', 'rev_circ', 'semi_perim', 'quarter_perim', 'sa']);
        if (mode === 'sa') {
          const l = randInt(4, 8), w = randInt(3, 6), h = randInt(2, 5);
          const sa = 2 * (l * w + l * h + w * h);
          return {
            mode: 'free',
            prompt: `Calculate the <strong>total surface area</strong> (in cm²) of a cuboid measuring <strong>${l} cm × ${w} cm × ${h} cm</strong>.`,
            expected: [String(sa)],
            displayAnswer: `${sa} cm²`,
            formatHint: 'Enter a number in cm².',
            hint: 'SA = 2(lw + lh + wh).',
            solution: `2(${l * w} + ${l * h} + ${w * h}) = <strong>${sa} cm²</strong>.`
          };
        }
        if (mode === 'rev_circ') {
          const r = randInt(3, 14), cCoeff = 2 * r;
          return {
            mode: 'free',
            prompt: `A circle has an exact <strong>circumference of ${cCoeff}π cm</strong>. Find its <strong>radius</strong>.`,
            expected: [String(r)],
            displayAnswer: `${r} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `2πr = ${cCoeff}π ⇒ r = ${cCoeff} ÷ 2.`,
            solution: `r = ${cCoeff} ÷ 2 = <strong>${r} cm</strong>.`
          };
        }
        if (mode === 'quarter_perim') {
          const r = pickFresh(this, 'qc_r', [4, 6, 8, 10, 12]), arcCoeff = r / 2, twoR = 2 * r;
          return {
            mode: 'free',
            prompt: `A <strong>quarter-circle</strong> has radius <strong>${r} cm</strong>. Find its <strong>total perimeter</strong> (curved arc + 2 straight radii) in terms of <strong>π</strong> (e.g. 3pi+12).`,
            expected: [`${arcCoeff}pi+${twoR}`, `${twoR}+${arcCoeff}pi`, String(roundTo(arcCoeff * Math.PI + twoR, 2))],
            displayAnswer: `${arcCoeff}π + ${twoR} cm`,
            formatHint: 'Write in terms of π (e.g. 3pi+12).',
            hint: `Curved arc = ¼(2π × ${r}) = ${arcCoeff}π, plus 2 straight radii = ${twoR} cm.`,
            solution: `${arcCoeff}π + ${twoR} = <strong>${arcCoeff}π + ${twoR} cm</strong>.`
          };
        }
        if (mode === 'semi_perim') {
          const r = randInt(3, 10), d = 2 * r;
          return {
            mode: 'free',
            prompt: `A <strong>semicircle</strong> has radius <strong>${r} cm</strong>. Find its <strong>total perimeter</strong> (curved arc + straight diameter) in terms of <strong>π</strong> (e.g. 5pi+10).`,
            expected: [`${r}pi+${d}`, `${d}+${r}pi`, String(roundTo(r * Math.PI + d, 2))],
            displayAnswer: `${r}π + ${d} cm`,
            formatHint: 'Write in terms of π (e.g. 5pi+10).',
            hint: `Curved arc = ½(2πr) = ${r}π, plus straight diameter = 2r = ${d} cm.`,
            solution: `Curved arc (${r}π) + diameter (${d}) = <strong>${r}π + ${d} cm</strong>.`
          };
        }
        const r = randInt(3, 12), d = 2 * r;
        const useDia = mode === 'circ_d';
        return {
          mode: 'free',
          visual: svgCircleArea(useDia ? d : r, useDia),
          prompt: useDia
            ? `A circle has <strong>diameter ${d} cm</strong>. Give its <strong>circumference</strong> in terms of <strong>π</strong> (e.g. 12pi).`
            : `A circle has <strong>radius ${r} cm</strong>. Give its <strong>circumference</strong> in terms of <strong>π</strong> (e.g. 12pi).`,
          expected: [`${d}pi`, String(roundTo(d * Math.PI, 2))],
          displayAnswer: `${d}π cm`,
          formatHint: 'Give your answer in terms of π (e.g. 12pi).',
          hint: useDia ? `Circumference = π × d = π × ${d}.` : `Circumference = 2 × π × r = 2 × π × ${r}.`,
          solution: `<strong>${d}π cm</strong>.`
        };
      }
    },

    // ==================== YEAR 8 ====================
    {
      id: 'y8-u3-algebraic-angles-reasoning',
      domain: 'Shape',
      years: [8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Year 8',
      unit: 'Year 8 • Angles & Reasoning',
      topic: 'Algebraic Angles & Geometric Proof Reasoning',
      tier: 'core',
      title: 'Algebraic Angles & Parallel-Line Reasoning',
      syllabus: 'Form and solve linear equations from angle properties and justify parallel-line angle facts.',
      generate() {
        const mode = pickMode(this, ['alg_tri', 'alg_line', 'alg_co_int', 'alt_mc', 'corr_mc']);
        if (mode === 'alt_mc') {
          const a = randInt(48, 78);
          const correct = `${a}° because alternate angles between parallel lines are equal`;
          const mc = makeMC(correct, [
            `${180 - a}° because alternate angles sum to 180°`,
            `${a}° because corresponding angles are equal`,
            `${180 - a}° because co-interior angles are equal`
          ]);
          return {
            mode: 'mc',
            visual: svgParallelLinesPos(a, 'top-BL', 'bot-TR'),
            prompt: 'Find <strong>x</strong> and select the <strong>correct geometric reasoning</strong>.',
            ...mc,
            displayAnswer: correct,
            hint: 'Look at the Z-angle formed across the parallel lines.',
            solution: `<strong>${correct}</strong>.`
          };
        }
        if (mode === 'corr_mc') {
          const a = randInt(52, 82);
          const correct = `${a}° because corresponding angles on parallel lines are equal`;
          const mc = makeMC(correct, [
            `${180 - a}° because corresponding angles sum to 180°`,
            `${a}° because alternate angles are equal`,
            `${180 - a}° because co-interior angles sum to 180°`
          ]);
          return {
            mode: 'mc',
            visual: svgParallelLinesPos(a, 'top-TR', 'bot-TR'),
            prompt: 'Find <strong>x</strong> and select the <strong>correct geometric reasoning</strong>.',
            ...mc,
            displayAnswer: correct,
            hint: 'Look at the F-shape in matching corners along the transversal.',
            solution: `<strong>${correct}</strong>.`
          };
        }
        if (mode === 'alg_co_int') {
          const x = randInt(20, 38), c = 180 - 4 * x;
          return {
            mode: 'free',
            prompt: `Two co-interior (allied) angles between parallel lines measure <strong>(3x + ${c})°</strong> and <strong>x°</strong>. Solve for <strong>x</strong>.`,
            expected: [String(x)],
            displayAnswer: `x = ${x}`,
            formatHint: 'Enter a number for x.',
            hint: `Co-interior angles sum to 180°: 3x + ${c} + x = 180.`,
            solution: `4x + ${c} = 180 ⇒ 4x = ${180 - c} ⇒ x = <strong>${x}</strong>.`
          };
        }
        if (mode === 'alg_line') {
          const x = randInt(16, 35), c = 180 - 4 * x;
          return {
            mode: 'free',
            prompt: `Two angles on a straight line are <strong>3x°</strong> and <strong>(x + ${c})°</strong>. Solve for <strong>x</strong>.`,
            expected: [String(x)],
            displayAnswer: `x = ${x}`,
            formatHint: 'Enter a number for x.',
            hint: `3x + x + ${c} = 180 ⇒ 4x = ${180 - c}.`,
            solution: `4x + ${c} = 180 ⇒ 4x = ${180 - c} ⇒ x = <strong>${x}</strong>.`
          };
        }
        const x = randInt(15, 32), third = 180 - 5 * x;
        return {
          mode: 'free',
          prompt: `The three interior angles of a triangle are <strong>2x°</strong>, <strong>3x°</strong>, and <strong>${third}°</strong>. Solve for <strong>x</strong>.`,
          expected: [String(x)],
          displayAnswer: `x = ${x}`,
          formatHint: 'Enter a number for x.',
          hint: `2x + 3x + ${third} = 180.`,
          solution: `5x = ${180 - third} ⇒ x = <strong>${x}</strong>.`
        };
      }
    },
    {
      id: 'y8-u3-constructions-loci',
      domain: 'Shape',
      years: [8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Year 8',
      unit: 'Year 8 • Constructions & Loci',
      topic: 'Compass Constructions & Loci',
      tier: 'core',
      title: 'Compass Constructions & Loci',
      syllabus: 'Identify standard compass-and-straightedge constructions and loci conditions.',
      generate() {
        const items = [
          {
            q: 'Which compass-and-straightedge construction gives the locus of all points equidistant from two fixed points A and B?',
            ans: 'The perpendicular bisector of segment AB',
            wrong: ['The angle bisector at A', 'A circle with centre A and radius AB', 'A line parallel to AB']
          },
          {
            q: 'Which construction gives the locus of all points equidistant from two intersecting lines AB and AC?',
            ans: 'The angle bisector of ∠BAC',
            wrong: ['The perpendicular bisector of BC', 'A circle centred at A', 'A tangent at A']
          },
          {
            q: 'Describe the locus of all points in a plane that are exactly 4 cm from a finite line segment AB (including around its endpoints).',
            ans: 'A stadium (racetrack) shape: two parallel lines 4 cm from AB joined by two semicircles of radius 4 cm',
            wrong: ['A single circle of radius 4 cm', 'Two parallel lines only, stopping at A and B', 'A square of side 8 cm']
          },
          {
            q: 'How do you construct a <strong>regular hexagon</strong> inscribed inside a circle using only a compass and straightedge?',
            ans: 'Keep the compass set to the circle’s radius and step 6 equal chords around the circumference',
            wrong: ['Bisect the diameter twice to mark 4 points on the circle', 'Set the compass to twice the radius and draw 6 arcs', 'Construct three perpendicular bisectors through the centre']
          },
          {
            q: 'Two buoys A and B are 10 km apart. A boat sails so it is always <strong>closer to A than to B</strong> and <strong>within 6 km of B</strong>. Which two loci define this region?',
            ans: 'The A-side of the perpendicular bisector of AB, intersected with the interior of a circle of radius 6 km centred at B',
            wrong: ['The B-side of the angle bisector, outside a circle at A', 'Two parallel lines 6 km from AB', 'The exterior of both circles of radius 6 km at A and B']
          }
        ];
        const item = pickFresh(this, 'loci', items);
        const mc = makeMC(item.ans, item.wrong);
        return {
          mode: 'mc',
          prompt: item.q,
          ...mc,
          displayAnswer: item.ans,
          hint: 'Match the geometric distance condition to its compass construction.',
          solution: `<strong>${item.ans}</strong>.`
        };
      }
    },
    {
      id: 'y8-u5-cylinders-metric-area',
      domain: 'Shape',
      years: [8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Year 8',
      unit: 'Year 8 • 3D Mensuration',
      topic: 'Cylinders & Metric Area/Volume Conversions',
      tier: 'core',
      title: 'Cylinders (Forward & Reverse r/h) & Metric Conversions',
      syllabus: 'Calculate cylinder volume (πr²h), reverse height/radius, and surface area (2πr² + 2πrh) in terms of π, plus cm²/mm², m³/cm³, and cm³/litres.',
      generate() {
        const mode = pickMode(this, ['cyl_vol', 'cyl_rev_h', 'cyl_rev_r', 'cyl_sa', 'cm2_mm2', 'm3_cm3', 'cm3_litres']);
        if (mode === 'cm2_mm2') {
          const cm2 = randInt(4, 15), mm2 = cm2 * 100;
          return {
            mode: 'free',
            prompt: `Convert <strong>${cm2} cm²</strong> into <strong>mm²</strong>.`,
            expected: [String(mm2)],
            displayAnswer: `${mm2} mm²`,
            formatHint: 'Enter a number in mm².',
            hint: '1 cm = 10 mm, so 1 cm² = 10 × 10 = 100 mm².',
            solution: `${cm2} × 100 = <strong>${mm2} mm²</strong>.`
          };
        }
        if (mode === 'm3_cm3') {
          const m3 = randInt(2, 6), cm3 = m3 * 1000000;
          return {
            mode: 'free',
            prompt: `Convert <strong>${m3} m³</strong> into <strong>cm³</strong>.`,
            expected: [String(cm3)],
            displayAnswer: `${cm3.toLocaleString()} cm³`,
            formatHint: 'Enter a whole number in cm³.',
            hint: '1 m = 100 cm, so 1 m³ = 100³ = 1,000,000 cm³.',
            solution: `${m3} × 1,000,000 = <strong>${cm3.toLocaleString()} cm³</strong>.`
          };
        }
        if (mode === 'cm3_litres') {
          const cm3 = pickFresh(this, 'cm3_l', [1500, 2000, 2500, 3200, 4500, 6000, 7500]);
          const litres = cm3 / 1000;
          return {
            mode: 'free',
            prompt: `Convert <strong>${cm3.toLocaleString()} cm³</strong> into <strong>litres</strong>.`,
            expected: [String(litres)],
            displayAnswer: `${litres} L`,
            formatHint: 'Enter a number in litres.',
            hint: '1 litre = 1,000 cm³.',
            solution: `${cm3.toLocaleString()} ÷ 1,000 = <strong>${litres} litres</strong>.`
          };
        }
        const r = randInt(2, 7), h = randInt(4, 10);
        if (mode === 'cyl_rev_r') {
          const volCoeff = r * r * h;
          return {
            mode: 'free',
            prompt: `A cylinder has height <strong>h = ${h} cm</strong> and volume <strong>${volCoeff}π cm³</strong>. Find its radius <strong>r</strong>.`,
            expected: [String(r)],
            displayAnswer: `${r} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `πr²(${h}) = ${volCoeff}π ⇒ r² = ${volCoeff} ÷ ${h} = ${r * r}.`,
            solution: `r² = ${r * r} ⇒ r = <strong>${r} cm</strong>.`
          };
        }
        if (mode === 'cyl_rev_h') {
          const volCoeff = r * r * h;
          return {
            mode: 'free',
            prompt: `A cylinder has radius <strong>r = ${r} cm</strong> and volume <strong>${volCoeff}π cm³</strong>. Find its height <strong>h</strong>.`,
            expected: [String(h)],
            displayAnswer: `${h} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `π(${r}²)h = ${volCoeff}π ⇒ ${r * r}h = ${volCoeff}.`,
            solution: `h = ${volCoeff} ÷ ${r * r} = <strong>${h} cm</strong>.`
          };
        }
        if (mode === 'cyl_vol') {
          const coeff = r * r * h;
          return {
            mode: 'free',
            prompt: `Find the <strong>volume</strong> of a cylinder with radius <strong>${r} cm</strong> and height <strong>${h} cm</strong> in terms of <strong>π</strong> (e.g. 45pi).`,
            expected: [`${coeff}pi`, String(roundTo(coeff * Math.PI, 2))],
            displayAnswer: `${coeff}π cm³`,
            formatHint: 'Give your answer in terms of π (e.g. 45pi).',
            hint: `V = πr²h = π × ${r}² × ${h}.`,
            solution: `π × ${r}² × ${h} = <strong>${coeff}π cm³</strong>.`
          };
        }
        const coeff = 2 * r * r + 2 * r * h;
        return {
          mode: 'free',
          prompt: `Find the <strong>total surface area</strong> of a closed cylinder with radius <strong>${r} cm</strong> and height <strong>${h} cm</strong> in terms of <strong>π</strong> (e.g. 40pi).`,
          expected: [`${coeff}pi`, String(roundTo(coeff * Math.PI, 2))],
          displayAnswer: `${coeff}π cm²`,
          formatHint: 'Give your answer in terms of π (e.g. 40pi).',
          hint: `SA = 2πr² + 2πrh = ${2 * r * r}π + ${2 * r * h}π.`,
          solution: `2π(${r}²) + 2π(${r})(${h}) = <strong>${coeff}π cm²</strong>.`
        };
      }
    },

    // ==================== YEAR 9 ====================
    {
      id: 'y9-u5-coord-distance',
      domain: 'Shape',
      years: [9, 10],
      gradeNum: 4,
      gradeLabel: 'Year 9',
      unit: 'Year 9 • Pythagoras & Trigonometry',
      topic: 'Distance & Midpoint Between Coordinate Points',
      tier: 'core',
      title: 'Distance, Midpoint & Reverse Coordinate Geometry',
      syllabus: 'Find exact distances between points across all quadrants, 2D midpoints, and missing coordinates given distance.',
      generate() {
        const mode = pickMode(this, ['dist', 'midpoint', 'rev_y']);
        if (mode === 'midpoint') {
          const x1 = randInt(-6, 4), y1 = randInt(-6, 4);
          const x2 = x1 + pick([-6, -4, -2, 2, 4, 6]), y2 = y1 + pick([-6, -4, -2, 2, 4, 6]);
          const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
          return {
            mode: 'free',
            prompt: `Find the <strong>midpoint</strong> of the line segment joining <strong>A(${x1}, ${y1})</strong> and <strong>B(${x2}, ${y2})</strong>.`,
            expected: [`(${mx},${my})`],
            displayAnswer: `(${mx}, ${my})`,
            formatHint: 'Enter coordinates like (-1, 3).',
            hint: `Average x and average y: ((${x1}+${x2})/2, (${y1}+${y2})/2).`,
            solution: `<strong>(${mx}, ${my})</strong>.`
          };
        }
        const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25], [9, 12, 15]];
        const [a, b, c] = pickFresh(this, 'coord_trip', triples);
        if (mode === 'rev_y') {
          return {
            mode: 'free',
            prompt: `The distance between <strong>A(0, 0)</strong> and <strong>B(${a}, k)</strong> (where k > 0) is <strong>${c}</strong>. Find <strong>k</strong>.`,
            expected: [String(b)],
            displayAnswer: String(b),
            formatHint: 'Enter a positive whole number.',
            hint: `${a}² + k² = ${c}² ⇒ k = √(${c * c} − ${a * a}).`,
            solution: `k = √${b * b} = <strong>${b}</strong>.`
          };
        }
        const sx = Math.random() < 0.5 ? 1 : -1;
        const sy = Math.random() < 0.5 ? 1 : -1;
        const x1 = randInt(-4, 4), y1 = randInt(-4, 4);
        const x2 = x1 + sx * a, y2 = y1 + sy * b;
        return {
          mode: 'free',
          prompt: `Find the exact distance between <strong>A(${x1}, ${y1})</strong> and <strong>B(${x2}, ${y2})</strong> on a coordinate grid.`,
          expected: [String(c)],
          displayAnswer: String(c),
          formatHint: 'Enter a whole number.',
          hint: `Δx = ${sx * a}, Δy = ${sy * b}. Use √(Δx² + Δy²) = √(${a}² + ${b}²).`,
          solution: `√((${sx * a})² + (${sy * b})²) = √(${a * a} + ${b * b}) = √${c * c} = <strong>${c}</strong>.`
        };
      }
    },
    {
      id: 'y9-u5-exact-trig-values',
      domain: 'Shape',
      years: [9, 10],
      gradeNum: 5,
      gradeLabel: 'Year 9',
      unit: 'Year 9 • Trigonometry Extension',
      topic: 'Exact Trigonometric Values (Non-Calculator)',
      tier: 'extension',
      isExtension: true,
      title: 'Exact Trigonometric Values & Exact Trig Arithmetic',
      syllabus: 'Recall and combine exact values of sin θ, cos θ, and tan θ for 0°, 30°, 45°, 60°, and 90° without a calculator.',
      generate() {
        const mode = pickMode(this, ['recall', 'recall', 'arith']);
        if (mode === 'arith') {
          const exprs = [
            { q: '2sin(30°) + cos(60°)', ans: '3/2', dist: ['1', '2', '√3'], sol: '2(1/2) + 1/2 = 1 + 1/2 = 3/2' },
            { q: 'tan(45°) + 2sin(30°)', ans: '2', dist: ['3/2', '1', '√2'], sol: '1 + 2(1/2) = 1 + 1 = 2' },
            { q: '4cos(60°) + sin(90°)', ans: '3', dist: ['2', '5/2', '4'], sol: '4(1/2) + 1 = 2 + 1 = 3' },
            { q: '6sin(30°) − cos(0°)', ans: '2', dist: ['3', '5', '1'], sol: '6(1/2) − 1 = 3 − 1 = 2' },
            { q: 'sin²(30°) + cos²(30°)', ans: '1', dist: ['1/2', '3/4', '2'], sol: '(1/2)² + (√3/2)² = 1/4 + 3/4 = 1' }
          ];
          const item = pickFresh(this, 'exact_arith', exprs);
          const mc = makeMC(item.ans, item.dist);
          return {
            mode: 'mc',
            prompt: `Without a calculator, evaluate <strong>${item.q}</strong>.`,
            ...mc,
            displayAnswer: item.ans,
            hint: 'Substitute exact values: sin(30°) = 1/2, cos(60°) = 1/2, tan(45°) = 1.',
            solution: `${item.sol} = <strong>${item.ans}</strong>.`
          };
        }
        const pool = [
          { q: 'sin(30°)', ans: '1/2', dist: ['√3/2', '√2/2', '1'] },
          { q: 'cos(60°)', ans: '1/2', dist: ['√3/2', '√2/2', '√3'] },
          { q: 'tan(45°)', ans: '1', dist: ['1/2', '√2/2', '√3'] },
          { q: 'sin(60°)', ans: '√3/2', dist: ['1/2', '√2/2', '√3'] },
          { q: 'cos(30°)', ans: '√3/2', dist: ['1/2', '√2/2', '1/√3'] },
          { q: 'tan(60°)', ans: '√3', dist: ['1/√3', '√3/2', '1/2'] },
          { q: 'sin(45°)', ans: '√2/2', dist: ['1/2', '√3/2', '1'] },
          { q: 'cos(45°)', ans: '√2/2', dist: ['1/2', '√3/2', '1'] },
          { q: 'sin(90°)', ans: '1', dist: ['0', '1/2', '√3/2'] },
          { q: 'cos(0°)', ans: '1', dist: ['0', '1/2', '√2/2'] }
        ];
        const item = pickFresh(this, 'exact_trig', pool);
        const mc = makeMC(item.ans, item.dist);
        return {
          mode: 'mc',
          prompt: `Without using a calculator, state the exact value of <strong>${item.q}</strong>.`,
          ...mc,
          displayAnswer: item.ans,
          hint: 'Use the 30°-60°-90° triangle (1, √3, 2) or 45°-45°-90° triangle (1, 1, √2).',
          solution: `<strong>${item.q} = ${item.ans}</strong>.`
        };
      }
    },

    // ==================== IGCSE GRADES 1–9 ====================
    // Grade 1–2
    {
      id: 'shp-g2-triarea',
      domain: 'Shape',
      years: [6, 7, 8, 9, 10],
      gradeNum: 2,
      gradeLabel: 'Grade 1–2',
      unit: 'Grade 1–2 • Mensuration',
      topic: 'Area of Triangles',
      tier: 'foundation',
      title: 'Area of Triangles (Right-Angled & Scalene)',
      syllabus: 'Calculate the area of a triangle using Area = ½ × base × perpendicular height (including extra distractor side lengths).',
      generate() {
        const useSlant = pickMode(this, ['right', 'with_slant']) === 'with_slant';
        const b = randInt(4, 12) * 2, h = randInt(3, 10);
        const area = (b * h) / 2;
        if (useSlant) {
          const slant = h + randInt(2, 5);
          return {
            mode: 'free',
            prompt: `A triangle has base <strong>${b} cm</strong>, perpendicular height <strong>${h} cm</strong>, and slanted side <strong>${slant} cm</strong>. Find its <strong>area</strong>.`,
            expected: [String(area)],
            displayAnswer: `${area} cm²`,
            formatHint: 'Enter a number in cm².',
            hint: `Use the perpendicular height (${h} cm), not the slanted side (${slant} cm).`,
            solution: `½ × ${b} × ${h} = <strong>${area} cm²</strong>.`
          };
        }
        return {
          mode: 'free',
          visual: svgRightTriangle(`${b} cm`, `${h} cm`, ''),
          prompt: `Find the <strong>area</strong> of a triangle with base <strong>${b} cm</strong> and height <strong>${h} cm</strong>.`,
          expected: [String(area)],
          displayAnswer: `${area} cm²`,
          formatHint: 'Enter a number in cm².',
          hint: `Calculate 0.5 × ${b} × ${h}.`,
          solution: `½ × ${b} × ${h} = <strong>${area} cm²</strong>.`
        };
      }
    },
    {
      id: 'shp-g2-straight',
      domain: 'Shape',
      years: [5, 6, 7, 8, 9, 10],
      gradeNum: 2,
      gradeLabel: 'Grade 1–2',
      unit: 'Grade 1–2 • Angles',
      topic: 'Angles on a Straight Line',
      tier: 'foundation',
      title: 'Angles on a Straight Line (2-Angle, 3-Angle & Ratio)',
      syllabus: 'Use the fact that angles on a straight line sum to 180°.',
      generate() {
        const mode = pickMode(this, ['two', 'three', 'ratio']);
        if (mode === 'three') {
          const a = randInt(30, 65), b = randInt(35, 70), ans = 180 - a - b;
          return {
            mode: 'free',
            prompt: `Three angles lie on a straight line. Two measure <strong>${a}°</strong> and <strong>${b}°</strong>. Find the third angle.`,
            expected: [String(ans)],
            displayAnswer: `${ans}°`,
            formatHint: 'Enter a number in degrees.',
            hint: `180° − (${a}° + ${b}°).`,
            solution: `180° − ${a + b}° = <strong>${ans}°</strong>.`
          };
        }
        if (mode === 'ratio') {
          const ratios = [[1, 2], [1, 3], [2, 3], [1, 4], [2, 7], [4, 5]];
          const [r1, r2] = pickFresh(this, 'line_ratio', ratios);
          const part = 180 / (r1 + r2);
          const larger = r2 * part;
          return {
            mode: 'free',
            prompt: `Two angles on a straight line are in the ratio <strong>${r1} : ${r2}</strong>. Find the size of the <strong>larger</strong> angle.`,
            expected: [String(larger)],
            displayAnswer: `${larger}°`,
            formatHint: 'Enter a number in degrees.',
            hint: `180° ÷ (${r1} + ${r2}) = ${part}° per part.`,
            solution: `${r2} × ${part}° = <strong>${larger}°</strong>.`
          };
        }
        const a = randInt(38, 142);
        const ans = 180 - a;
        return {
          mode: 'free',
          prompt: `Two angles lie on a straight line. One angle is <strong>${a}°</strong>. Find the other angle.`,
          expected: [String(ans)],
          displayAnswer: `${ans}°`,
          formatHint: 'Enter a number in degrees.',
          hint: `180 − ${a}.`,
          solution: `180° − ${a}° = <strong>${ans}°</strong>.`
        };
      }
    },
    {
      id: 'shp-g2-triang',
      domain: 'Shape',
      years: [5, 6, 7, 8, 9, 10],
      gradeNum: 2,
      gradeLabel: 'Grade 1–2',
      unit: 'Grade 1–2 • Angles',
      topic: 'Angles in a Triangle',
      tier: 'foundation',
      title: 'Angles in a Triangle (Scalene, Isosceles & Exterior)',
      syllabus: 'Use the angle sum of a triangle (180°), isosceles triangle symmetry, and exterior angle of a triangle.',
      generate() {
        const type = pickMode(this, ['scalene', 'iso_base', 'iso_apex', 'exterior']);
        if (type === 'scalene') {
          const a = randInt(35, 80), b = randInt(35, 70);
          const ans = 180 - a - b;
          const visual = `<svg viewBox="0 0 260 150" class="mx-auto w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
            <polygon points="32,130 228,130 108,22" fill="rgba(20,184,166,0.18)" stroke="#0d9488" stroke-width="2.4"/>
            <text x="60" y="122" fill="#0f172a" font-size="12" font-weight="800">${a}°</text>
            <text x="172" y="122" fill="#0f172a" font-size="12" font-weight="800">${b}°</text>
            <text x="103" y="54" fill="#e11d48" font-size="13" font-weight="800">x°</text>
          </svg>`;
          return {
            mode: 'free',
            visual,
            prompt: `Find the missing angle <strong>x</strong> in the triangle shown.`,
            expected: [String(ans)],
            displayAnswer: `${ans}°`,
            formatHint: 'Enter a number in degrees.',
            hint: `Calculate 180 − (${a} + ${b}).`,
            solution: `180° − ${a + b}° = <strong>${ans}°</strong>.`
          };
        }
        if (type === 'iso_base') {
          const apex = randInt(20, 60) * 2;
          const ans = (180 - apex) / 2;
          const visual = `<svg viewBox="0 0 260 155" class="mx-auto w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
            <polygon points="48,135 212,135 130,20" fill="rgba(99,102,241,0.16)" stroke="#4f46e5" stroke-width="2.4"/>
            <line x1="81" y1="73" x2="95" y2="83" stroke="#d97706" stroke-width="2.4"/>
            <line x1="179" y1="73" x2="165" y2="83" stroke="#d97706" stroke-width="2.4"/>
            <text x="130" y="52" fill="#0f172a" font-size="12" font-weight="800" text-anchor="middle">${apex}°</text>
            <text x="72" y="127" fill="#e11d48" font-size="13" font-weight="800">x°</text>
          </svg>`;
          return {
            mode: 'free',
            visual,
            prompt: `The diagram shows an <strong>isosceles triangle</strong>. Find the base angle <strong>x</strong>.`,
            expected: [String(ans)],
            displayAnswer: `${ans}°`,
            formatHint: 'Enter a number in degrees.',
            hint: `Subtract ${apex}° from 180°, then divide by 2.`,
            solution: `(180° − ${apex}°) ÷ 2 = ${180 - apex}° ÷ 2 = <strong>${ans}°</strong>.`
          };
        }
        if (type === 'iso_apex') {
          const base = randInt(35, 78);
          const ans = 180 - 2 * base;
          const visual = `<svg viewBox="0 0 260 155" class="mx-auto w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
            <polygon points="48,135 212,135 130,20" fill="rgba(99,102,241,0.16)" stroke="#4f46e5" stroke-width="2.4"/>
            <line x1="81" y1="73" x2="95" y2="83" stroke="#d97706" stroke-width="2.4"/>
            <line x1="179" y1="73" x2="165" y2="83" stroke="#d97706" stroke-width="2.4"/>
            <text x="130" y="52" fill="#e11d48" font-size="13" font-weight="800" text-anchor="middle">x°</text>
            <text x="68" y="127" fill="#0f172a" font-size="12" font-weight="800">${base}°</text>
          </svg>`;
          return {
            mode: 'free',
            visual,
            prompt: `The diagram shows an <strong>isosceles triangle</strong>. Find the top angle <strong>x</strong>.`,
            expected: [String(ans)],
            displayAnswer: `${ans}°`,
            formatHint: 'Enter a number in degrees.',
            hint: `Both base angles are ${base}°. Subtract 2 × ${base}° from 180°.`,
            solution: `180° − (2 × ${base}°) = 180° − ${2 * base}° = <strong>${ans}°</strong>.`
          };
        }
        const a = randInt(36, 75), b = randInt(40, 80), ext = a + b;
        return {
          mode: 'free',
          prompt: `Two interior angles of a triangle are <strong>${a}°</strong> and <strong>${b}°</strong>. Find the size of the <strong>exterior angle</strong> at the third vertex.`,
          expected: [String(ext)],
          displayAnswer: `${ext}°`,
          formatHint: 'Enter a number in degrees.',
          hint: 'The exterior angle of a triangle equals the sum of the two opposite interior angles.',
          solution: `${a}° + ${b}° = <strong>${ext}°</strong>.`
        };
      }
    },

    // Grade 3
    {
      id: 'shp-g3-parallel',
      domain: 'Shape',
      years: [8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Grade 3',
      unit: 'Grade 3 • Angles & Polygons',
      topic: 'Angles in Parallel Lines',
      tier: 'foundation',
      title: 'Angles in Parallel Lines',
      syllabus: 'Find missing angles using alternate, corresponding, co-interior, and multi-step parallel line rules.',
      generate() {
        const acute = randInt(42, 78);
        const obtuse = 180 - acute;
        const variant = pickFresh(this, 'par', [
          { deg: acute, gPos: 'top-BL', xPos: 'bot-TR', ans: acute,
            hint: 'Look for the Z-angle: alternate angles between parallel lines are equal.',
            sol: `Alternate angles are equal, so x = <strong>${acute}°</strong>.` },
          { deg: obtuse, gPos: 'top-BR', xPos: 'bot-TL', ans: obtuse,
            hint: 'Alternate (Z) interior angles are equal.',
            sol: `Alternate angles are equal, so x = <strong>${obtuse}°</strong>.` },
          { deg: acute, gPos: 'top-TR', xPos: 'bot-TR', ans: acute,
            hint: 'Look for the F-angle: corresponding angles are equal.',
            sol: `Corresponding angles are equal, so x = <strong>${acute}°</strong>.` },
          { deg: obtuse, gPos: 'top-BR', xPos: 'bot-BR', ans: obtuse,
            hint: 'Corresponding (F) angles in matching positions are equal.',
            sol: `Corresponding angles are equal, so x = <strong>${obtuse}°</strong>.` },
          { deg: acute, gPos: 'top-BL', xPos: 'bot-TL', ans: obtuse,
            hint: 'Look for the C-angle: co-interior (allied) angles add up to 180°.',
            sol: `Co-interior angles sum to 180°, so x = 180° − ${acute}° = <strong>${obtuse}°</strong>.` },
          { deg: obtuse, gPos: 'top-BR', xPos: 'bot-TR', ans: acute,
            hint: 'Co-interior (allied) angles between parallel lines sum to 180°.',
            sol: `Co-interior angles sum to 180°, so x = 180° − ${obtuse}° = <strong>${acute}°</strong>.` },
          { deg: acute, gPos: 'top-TR', xPos: 'bot-TL', ans: obtuse,
            hint: 'Use corresponding angles first, then angles on a straight line sum to 180°.',
            sol: `Corresponding angle = ${acute}°. On a straight line: x = 180° − ${acute}° = <strong>${obtuse}°</strong>.` },
          { deg: acute, gPos: 'top-TR', xPos: 'bot-BL', ans: acute,
            hint: 'Use vertically opposite angles (or corresponding + vertically opposite).',
            sol: `Corresponding angle is ${acute}° and vertically opposite angles are equal, so x = <strong>${acute}°</strong>.` }
        ]);
        return {
          mode: 'free',
          visual: svgParallelLinesPos(variant.deg, variant.gPos, variant.xPos),
          prompt: `The diagram shows two parallel lines crossed by a transversal. Find the size of angle <strong>x</strong>.`,
          expected: [String(variant.ans)],
          displayAnswer: `${variant.ans}°`,
          formatHint: 'Enter a number in degrees.',
          hint: variant.hint,
          solution: variant.sol
        };
      }
    },
    {
      id: 'shp-g3-polyext',
      domain: 'Shape',
      years: [7, 8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Grade 3',
      unit: 'Grade 3 • Angles & Polygons',
      topic: 'Interior & Exterior Angles of Polygons',
      tier: 'foundation',
      title: 'Interior & Exterior Angles of Polygons',
      syllabus: 'Calculate interior angles, exterior angles, angle sums, and number of sides of polygons.',
      generate() {
        const mode = pickMode(this, ['ext', 'int', 'sumInt', 'sidesFromInt', 'sidesFromExt', 'irregular']);
        const n = pickFresh(this, 'poly_n', [5, 6, 8, 9, 10, 12, 15, 18, 20, 24]);
        const ext = 360 / n;
        const intAng = 180 - ext;

        if (mode === 'ext') {
          return {
            mode: 'free',
            prompt: `Find the size of one <strong>exterior angle</strong> of a regular <strong>${n}-sided</strong> polygon.`,
            expected: [String(ext)],
            displayAnswer: `${ext}°`,
            formatHint: 'Enter a number in degrees.',
            hint: `Divide 360° by ${n}.`,
            solution: `360° ÷ ${n} = <strong>${ext}°</strong>.`
          };
        }
        if (mode === 'int') {
          return {
            mode: 'free',
            prompt: `Find the size of one <strong>interior angle</strong> of a regular <strong>${n}-sided</strong> polygon.`,
            expected: [String(intAng)],
            displayAnswer: `${intAng}°`,
            formatHint: 'Enter a number in degrees.',
            hint: `First find the exterior angle (360° ÷ ${n} = ${ext}°), then subtract from 180°.`,
            solution: `Exterior = 360° ÷ ${n} = ${ext}°. Interior = 180° − ${ext}° = <strong>${intAng}°</strong>.`
          };
        }
        if (mode === 'sumInt') {
          const sides = pickFresh(this, 'poly_sum_n', [5, 6, 7, 8, 9, 10, 12]);
          const names = { 5: 'pentagon', 6: 'hexagon', 7: 'heptagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon', 12: 'dodecagon' };
          const total = (sides - 2) * 180;
          return {
            mode: 'free',
            prompt: `Calculate the <strong>sum of the interior angles</strong> of a <strong>${names[sides]}</strong> (${sides} sides).`,
            expected: [String(total)],
            displayAnswer: `${total}°`,
            formatHint: 'Enter a number in degrees.',
            hint: `(${sides} − 2) × 180° = ${sides - 2} × 180°.`,
            solution: `(${sides} − 2) × 180° = ${sides - 2} × 180° = <strong>${total}°</strong>.`
          };
        }
        if (mode === 'sidesFromExt') {
          return {
            mode: 'free',
            prompt: `Each <strong>exterior angle</strong> of a regular polygon is <strong>${ext}°</strong>. How many sides does it have?`,
            expected: [String(n)],
            displayAnswer: `${n} sides`,
            formatHint: 'Enter a whole number.',
            hint: `Divide 360° by ${ext}°.`,
            solution: `360° ÷ ${ext}° = <strong>${n}</strong>.`
          };
        }
        if (mode === 'sidesFromInt') {
          return {
            mode: 'free',
            prompt: `Each <strong>interior angle</strong> of a regular polygon is <strong>${intAng}°</strong>. How many sides does it have?`,
            expected: [String(n)],
            displayAnswer: `${n} sides`,
            formatHint: 'Enter a whole number.',
            hint: `Exterior angle = 180° − ${intAng}° = ${ext}°. Then calculate 360° ÷ ${ext}°.`,
            solution: `Exterior = 180° − ${intAng}° = ${ext}°. Number of sides = 360° ÷ ${ext}° = <strong>${n}</strong>.`
          };
        }
        const a1 = randInt(85, 125), a2 = randInt(85, 125), a3 = randInt(85, 120), a4 = randInt(85, 115);
        const ans = 540 - (a1 + a2 + a3 + a4);
        return {
          mode: 'free',
          prompt: `Four interior angles of an irregular <strong>pentagon</strong> are <strong>${a1}°, ${a2}°, ${a3}°, and ${a4}°</strong>. Find the fifth interior angle.`,
          expected: [String(ans)],
          displayAnswer: `${ans}°`,
          formatHint: 'Enter a number in degrees.',
          hint: `Add the four angles (${a1 + a2 + a3 + a4}°) and subtract from 540°.`,
          solution: `540° − (${a1} + ${a2} + ${a3} + ${a4})° = 540° − ${a1 + a2 + a3 + a4}° = <strong>${ans}°</strong>.`
        };
      }
    },
    {
      id: 'shp-g3-circle',
      domain: 'Shape',
      years: [7, 8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Grade 3',
      unit: 'Grade 3 • Circles',
      topic: 'Area of Circles, Semicircles & Annuli',
      tier: 'foundation',
      title: 'Area of Circles, Semicircles, Annuli & Reverse Radius',
      syllabus: 'Calculate exact areas of circles, semicircles, and concentric rings (annuli) in terms of π, or solve backwards for radius.',
      generate() {
        const mode = pickMode(this, ['radius', 'diameter', 'reverse_r', 'annulus', 'semicircle']);
        if (mode === 'annulus') {
          const r = randInt(2, 6), R = r + randInt(2, 5);
          const coeff = R * R - r * r;
          return {
            mode: 'free',
            prompt: `A shaded ring (annulus) lies between two concentric circles of radii <strong>R = ${R} cm</strong> and <strong>r = ${r} cm</strong>. Find the shaded area in terms of <strong>π</strong> (e.g. 21pi).`,
            expected: [`${coeff}pi`, String(roundTo(coeff * Math.PI, 2))],
            displayAnswer: `${coeff}π cm²`,
            formatHint: 'Give your answer in terms of π (e.g. 21pi).',
            hint: `Outer area (${R * R}π) − Inner area (${r * r}π).`,
            solution: `${R * R}π − ${r * r}π = <strong>${coeff}π cm²</strong>.`
          };
        }
        if (mode === 'semicircle') {
          const r = pickFresh(this, 'semi_r', [4, 6, 8, 10, 12]);
          const coeff = (r * r) / 2;
          return {
            mode: 'free',
            prompt: `Find the exact <strong>area of a semicircle</strong> with radius <strong>r = ${r} cm</strong> in terms of <strong>π</strong> (e.g. 18pi).`,
            expected: [`${coeff}pi`, String(roundTo(coeff * Math.PI, 2))],
            displayAnswer: `${coeff}π cm²`,
            formatHint: 'Give your answer in terms of π (e.g. 18pi).',
            hint: `Area = ½ × π × ${r}².`,
            solution: `½ × ${r * r}π = <strong>${coeff}π cm²</strong>.`
          };
        }
        const r = randInt(3, 12);
        const d = 2 * r;
        const coeff = r * r;
        if (mode === 'reverse_r') {
          return {
            mode: 'free',
            prompt: `A circle has an exact <strong>area of ${coeff}π cm²</strong>. Find its <strong>radius</strong>.`,
            expected: [String(r)],
            displayAnswer: `${r} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `πr² = ${coeff}π ⇒ r² = ${coeff}.`,
            solution: `r = √${coeff} = <strong>${r} cm</strong>.`
          };
        }
        const useDiameter = mode === 'diameter';
        return {
          mode: 'free',
          visual: svgCircleArea(useDiameter ? d : r, useDiameter),
          prompt: useDiameter
            ? `A circle has <strong>diameter ${d} cm</strong>. Give its <strong>area</strong> in terms of <strong>π</strong> (e.g. 25pi).`
            : `A circle has <strong>radius ${r} cm</strong>. Give its <strong>area</strong> in terms of <strong>π</strong> (e.g. 25pi).`,
          expected: [`${coeff}pi`, String(roundTo(coeff * Math.PI, 2))],
          displayAnswer: `${coeff}π cm²`,
          formatHint: 'Give your answer in terms of π (e.g. 25pi).',
          hint: useDiameter ? `Radius = ${d} ÷ 2 = ${r} cm. Then square ${r} and multiply by π.` : `Square ${r} and multiply by π.`,
          solution: useDiameter
            ? `r = ${d} ÷ 2 = ${r} cm ⇒ Area = π × ${r}² = <strong>${coeff}π cm²</strong>.`
            : `Area = π × ${r}² = <strong>${coeff}π cm²</strong>.`
        };
      }
    },

    // Grade 4
    {
      id: 'shp-g4-pyth',
      domain: 'Shape',
      years: [9, 10],
      gradeNum: 4,
      gradeLabel: 'Grade 4',
      unit: 'Grade 4 • Pythagoras & Bearings',
      topic: 'Pythagoras Theorem (2D & Applied)',
      tier: 'foundation',
      title: 'Pythagoras Theorem (Triangles, Diagonals & Ladders)',
      syllabus: 'Find missing hypotenuses, shorter sides, isosceles heights, rectangle diagonals, and ladder-against-wall distances.',
      generate() {
        const triples = [
          [3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17],
          [7, 24, 25], [9, 12, 15], [12, 16, 20], [10, 24, 26]
        ];
        const [a, b, c] = pickFresh(this, 'pyth_trip', triples);
        const mode = pickMode(this, ['hyp', 'short_base', 'short_height', 'iso_height', 'rect_diag', 'ladder']);
        if (mode === 'rect_diag') {
          return {
            mode: 'free',
            prompt: `A rectangular TV screen measures <strong>${a} cm</strong> wide by <strong>${b} cm</strong> tall. Calculate the exact length of its <strong>diagonal</strong>.`,
            expected: [String(c)],
            displayAnswer: `${c} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `Diagonal = √(${a}² + ${b}²).`,
            solution: `√(${a * a} + ${b * b}) = √${c * c} = <strong>${c} cm</strong>.`
          };
        }
        if (mode === 'ladder') {
          return {
            mode: 'free',
            prompt: `A <strong>${c} m</strong> ladder leans against a vertical wall with its foot placed <strong>${a} m</strong> from the base of the wall. How high up the wall does the ladder reach?`,
            expected: [String(b)],
            displayAnswer: `${b} m`,
            formatHint: 'Enter a number in m.',
            hint: `Height = √(${c}² − ${a}²).`,
            solution: `√(${c * c} − ${a * a}) = √${b * b} = <strong>${b} m</strong>.`
          };
        }
        if (mode === 'hyp') {
          return {
            mode: 'free',
            visual: svgRightTriangle(`${a} cm`, `${b} cm`, 'x'),
            prompt: `Find the length of the hypotenuse <strong>x</strong>.`,
            expected: [String(c)],
            displayAnswer: `${c} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `Use a² + b² = c²: √(${a}² + ${b}²).`,
            solution: `x = √(${a * a} + ${b * b}) = √${c * c} = <strong>${c} cm</strong>.`
          };
        }
        if (mode === 'iso_height') {
          const fullBase = 2 * a;
          return {
            mode: 'free',
            prompt: `An isosceles triangle has base <strong>${fullBase} cm</strong> and two equal slanted sides of <strong>${c} cm</strong>. Find its <strong>perpendicular height</strong>.`,
            expected: [String(b)],
            displayAnswer: `${b} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `Splitting the base in half gives a right triangle with base ${a} cm and hypotenuse ${c} cm.`,
            solution: `Half-base = ${a} cm ⇒ h = √(${c}² − ${a}²) = √${b * b} = <strong>${b} cm</strong>.`
          };
        }
        const askBase = mode === 'short_base';
        const ans = askBase ? a : b;
        const known = askBase ? b : a;
        return {
          mode: 'free',
          visual: askBase
            ? svgRightTriangle('x', `${known} cm`, `${c} cm`)
            : svgRightTriangle(`${known} cm`, 'x', `${c} cm`),
          prompt: `Find the length of the shorter side <strong>x</strong>.`,
          expected: [String(ans)],
          displayAnswer: `${ans} cm`,
          formatHint: 'Enter a number in cm.',
          hint: `Use x² = c² − b²: √(${c}² − ${known}²).`,
          solution: `x = √(${c * c} − ${known * known}) = √${ans * ans} = <strong>${ans} cm</strong>.`
        };
      }
    },
    {
      id: 'shp-g4-bearing',
      domain: 'Shape',
      years: [8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Grade 4',
      unit: 'Grade 4 • Pythagoras & Bearings',
      topic: 'Three-Figure Bearings',
      tier: 'foundation',
      title: 'Three-Figure Bearings (Back Bearings, Turns & Compass)',
      syllabus: 'Convert compass directions and South offsets to 3-figure bearings, apply 90° turns, and calculate back bearings.',
      generate() {
        const mode = pickMode(this, ['back_bearing', 'compass_mc', 'turn_90', 'south_offset']);
        if (mode === 'turn_90') {
          const start = randInt(20, 250);
          const dir = Math.random() < 0.5 ? 'clockwise' : 'anticlockwise';
          const ans = (start + (dir === 'clockwise' ? 90 : 270)) % 360;
          const ansStr = String(ans).padStart(3, '0');
          return {
            mode: 'free',
            prompt: `A ship sails on a bearing of <strong>${String(start).padStart(3, '0')}°</strong>, then turns <strong>90° ${dir}</strong>. What is its new 3-figure bearing?`,
            expected: [ansStr, String(ans)],
            displayAnswer: `${ansStr}°`,
            formatHint: 'Enter a 3-figure bearing (e.g. 045).',
            hint: dir === 'clockwise' ? `Add 90° to ${start}°.` : `Subtract 90° from ${start}° (add 360° if negative).`,
            solution: `<strong>${ansStr}°</strong>.`
          };
        }
        if (mode === 'south_offset') {
          const off = randInt(15, 70);
          const west = Math.random() < 0.5;
          const ans = west ? 180 + off : 180 - off;
          const ansStr = String(ans).padStart(3, '0');
          return {
            mode: 'free',
            prompt: `A lighthouse lies <strong>${off}° ${west ? 'West' : 'East'} of due South</strong>. Write its 3-figure bearing.`,
            expected: [ansStr, String(ans)],
            displayAnswer: `${ansStr}°`,
            formatHint: 'Enter a 3-figure bearing.',
            hint: `Due South is 180°. ${west ? 'Add' : 'Subtract'} ${off}°.`,
            solution: `180° ${west ? '+' : '−'} ${off}° = <strong>${ansStr}°</strong>.`
          };
        }
        if (mode === 'compass_mc') {
          const dirs = [
            { d: 'North-East (NE)', ans: '045°', wrong: ['090°', '135°', '315°'] },
            { d: 'South-East (SE)', ans: '135°', wrong: ['045°', '225°', '180°'] },
            { d: 'South-West (SW)', ans: '225°', wrong: ['135°', '315°', '270°'] },
            { d: 'North-West (NW)', ans: '315°', wrong: ['045°', '225°', '270°'] },
            { d: 'Due West (W)', ans: '270°', wrong: ['090°', '180°', '360°'] }
          ];
          const item = pickFresh(this, 'comp_dir', dirs);
          const mc = makeMC(item.ans, item.wrong);
          return {
            mode: 'mc',
            prompt: `What is the 3-figure bearing for <strong>${item.d}</strong>?`,
            ...mc,
            displayAnswer: item.ans,
            hint: 'Measure clockwise from North (000°).',
            solution: `${item.d} is <strong>${item.ans}</strong> clockwise from North.`
          };
        }
        const deg = randInt(15, 345);
        const ans = deg < 180 ? deg + 180 : deg - 180;
        const degStr = String(deg).padStart(3, '0');
        const ansStr = String(ans).padStart(3, '0');
        return {
          mode: 'free',
          visual: svgBearing(deg),
          prompt: `The bearing of <strong>B from A</strong> is <strong>${degStr}°</strong>. Work out the bearing of <strong>A from B</strong>.`,
          expected: [ansStr, String(ans)],
          displayAnswer: `${ansStr}°`,
          formatHint: 'Enter a 3-figure bearing (e.g. 045).',
          hint: deg < 180
            ? `Since ${degStr}° < 180°, add 180°.`
            : `Since ${degStr}° ≥ 180°, subtract 180°.`,
          solution: `${degStr}° ${deg < 180 ? '+' : '−'} 180° = <strong>${ansStr}°</strong>.`
        };
      }
    },
    {
      id: 'shp-g4-prism',
      domain: 'Shape',
      years: [7, 8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Grade 4',
      unit: 'Grade 4 • 3D Volume',
      topic: 'Volume of Prisms',
      tier: 'foundation',
      title: 'Volume of Prisms (General, Triangular, Trapezoidal & Reverse)',
      syllabus: 'Calculate volume of general, triangular, and trapezoidal prisms and solve backwards for prism length.',
      generate() {
        const mode = pickMode(this, ['general', 'triangular', 'trapezoidal', 'reverse_len']);
        if (mode === 'trapezoidal') {
          const a = randInt(4, 8), b = a + randInt(2, 6), h = pickFresh(this, 'trp_pr_h', [4, 6]), len = randInt(5, 10);
          const cs = 0.5 * (a + b) * h;
          const vol = cs * len;
          return {
            mode: 'free',
            prompt: `A prism has a trapezium cross-section with parallel sides <strong>${a} cm</strong> and <strong>${b} cm</strong>, height <strong>${h} cm</strong>, and prism length <strong>${len} cm</strong>. Find its <strong>volume</strong>.`,
            expected: [String(vol)],
            displayAnswer: `${vol} cm³`,
            formatHint: 'Enter a number in cm³.',
            hint: `Trapezium area = ½(${a} + ${b}) × ${h} = ${cs} cm². Multiply by length ${len} cm.`,
            solution: `${cs} × ${len} = <strong>${vol} cm³</strong>.`
          };
        }
        if (mode === 'triangular') {
          const b = randInt(4, 10), h = pickFresh(this, 'tri_pr_h', [4, 6, 8]), len = randInt(5, 12);
          const vol = 0.5 * b * h * len;
          return {
            mode: 'free',
            prompt: `A triangular prism has triangle base <strong>${b} cm</strong>, triangle height <strong>${h} cm</strong>, and prism length <strong>${len} cm</strong>. Find its <strong>volume</strong>.`,
            expected: [String(vol)],
            displayAnswer: `${vol} cm³`,
            formatHint: 'Enter a number in cm³.',
            hint: `Cross-sectional area = ½ × ${b} × ${h} = ${0.5 * b * h} cm². Multiply by length ${len} cm.`,
            solution: `(½ × ${b} × ${h}) × ${len} = ${0.5 * b * h} × ${len} = <strong>${vol} cm³</strong>.`
          };
        }
        if (mode === 'reverse_len') {
          const area = randInt(9, 25), len = randInt(4, 12), vol = area * len;
          return {
            mode: 'free',
            prompt: `A prism has volume <strong>${vol} cm³</strong> and cross-sectional area <strong>${area} cm²</strong>. Find its <strong>length</strong>.`,
            expected: [String(len)],
            displayAnswer: `${len} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `Length = Volume ÷ Cross-sectional Area = ${vol} ÷ ${area}.`,
            solution: `${vol} ÷ ${area} = <strong>${len} cm</strong>.`
          };
        }
        const area = randInt(8, 24), len = randInt(4, 11);
        const vol = area * len;
        return {
          mode: 'free',
          prompt: `A prism has cross-sectional area <strong>${area} cm²</strong> and length <strong>${len} cm</strong>. Find its volume.`,
          expected: [String(vol)],
          displayAnswer: `${vol} cm³`,
          formatHint: 'Enter a number in cm³.',
          hint: `Multiply ${area} × ${len}.`,
          solution: `${area} × ${len} = <strong>${vol} cm³</strong>.`
        };
      }
    },

    // Grade 5
    {
      id: 'shp-g5-sin',
      domain: 'Shape',
      years: [9, 10],
      gradeNum: 5,
      gradeLabel: 'Grade 5',
      unit: 'Grade 5 • Trigonometry & Similarity',
      topic: 'SOHCAHTOA: Missing Sides',
      tier: 'foundation',
      title: 'SOHCAHTOA: Missing Sides & Elevation/Depression',
      syllabus: 'Find missing opposite, adjacent, and hypotenuse sides using sin, cos, and tan (including angles of elevation/depression).',
      generate() {
        const deg = pickFresh(this, 'trig_deg', [25, 30, 35, 40, 48, 55, 62]);
        const rad = (deg * Math.PI) / 180;
        const type = pickMode(this, ['sin_opp', 'cos_adj', 'tan_elev', 'sin_hyp', 'cos_hyp']);

        if (type === 'sin_opp') {
          const hyp = randInt(8, 20);
          const ans = roundTo(hyp * Math.sin(rad), 1);
          return {
            mode: 'free',
            strictDp: 1,
            visual: svgRightTriangle('', 'x', `${hyp} cm`, `${deg}°`),
            prompt: `Use trigonometry to find <strong>x</strong> to <strong>1 decimal place</strong>.`,
            expected: [ans.toFixed(1), String(ans)],
            displayAnswer: `${ans.toFixed(1)} cm`,
            formatHint: 'Give your answer in cm to 1 d.p.',
            hint: `sin(${deg}°) = x / ${hyp} ⇒ x = ${hyp} × sin(${deg}°).`,
            solution: `x = ${hyp} × sin(${deg}°) = <strong>${ans.toFixed(1)} cm</strong>.`
          };
        }
        if (type === 'cos_adj') {
          const hyp = randInt(8, 20);
          const ans = roundTo(hyp * Math.cos(rad), 1);
          return {
            mode: 'free',
            strictDp: 1,
            visual: svgRightTriangle('x', '', `${hyp} cm`, `${deg}°`),
            prompt: `Use trigonometry to find <strong>x</strong> to <strong>1 decimal place</strong>.`,
            expected: [ans.toFixed(1), String(ans)],
            displayAnswer: `${ans.toFixed(1)} cm`,
            formatHint: 'Give your answer in cm to 1 d.p.',
            hint: `cos(${deg}°) = x / ${hyp} ⇒ x = ${hyp} × cos(${deg}°).`,
            solution: `x = ${hyp} × cos(${deg}°) = <strong>${ans.toFixed(1)} cm</strong>.`
          };
        }
        if (type === 'tan_elev') {
          const dist = pickFresh(this, 'elev_d', [25, 35, 45, 60, 80]);
          const ans = roundTo(dist * Math.tan(rad), 1);
          return {
            mode: 'free',
            strictDp: 1,
            visual: svgRightTriangle(`${dist} m`, 'h', '', `${deg}°`),
            prompt: `Standing <strong>${dist} m</strong> from the base of a cliff, the angle of elevation to the top is <strong>${deg}°</strong>. Find height <strong>h</strong> to <strong>1 decimal place</strong>.`,
            expected: [ans.toFixed(1), String(ans)],
            displayAnswer: `${ans.toFixed(1)} m`,
            formatHint: 'Give your answer in m to 1 d.p.',
            hint: `tan(${deg}°) = h / ${dist} ⇒ h = ${dist} × tan(${deg}°).`,
            solution: `h = ${dist} × tan(${deg}°) = <strong>${ans.toFixed(1)} m</strong>.`
          };
        }
        if (type === 'cos_hyp') {
          const adj = randInt(6, 15);
          const ans = roundTo(adj / Math.cos(rad), 1);
          return {
            mode: 'free',
            strictDp: 1,
            visual: svgRightTriangle(`${adj} cm`, '', 'x', `${deg}°`),
            prompt: `Use trigonometry to find the hypotenuse <strong>x</strong> to <strong>1 decimal place</strong>.`,
            expected: [ans.toFixed(1), String(ans)],
            displayAnswer: `${ans.toFixed(1)} cm`,
            formatHint: 'Give your answer in cm to 1 d.p.',
            hint: `cos(${deg}°) = ${adj} / x ⇒ x = ${adj} ÷ cos(${deg}°).`,
            solution: `x = ${adj} ÷ cos(${deg}°) = <strong>${ans.toFixed(1)} cm</strong>.`
          };
        }
        const opp = randInt(5, 14);
        const ans = roundTo(opp / Math.sin(rad), 1);
        return {
          mode: 'free',
          strictDp: 1,
          visual: svgRightTriangle('', `${opp} cm`, 'x', `${deg}°`),
          prompt: `Use trigonometry to find the hypotenuse <strong>x</strong> to <strong>1 decimal place</strong>.`,
          expected: [ans.toFixed(1), String(ans)],
          displayAnswer: `${ans.toFixed(1)} cm`,
          formatHint: 'Give your answer in cm to 1 d.p.',
          hint: `sin(${deg}°) = ${opp} / x ⇒ x = ${opp} ÷ sin(${deg}°).`,
          solution: `x = ${opp} ÷ sin(${deg}°) = <strong>${ans.toFixed(1)} cm</strong>.`
        };
      }
    },
    {
      id: 'shp-g5-cos',
      domain: 'Shape',
      years: [9, 10],
      gradeNum: 5,
      gradeLabel: 'Grade 5',
      unit: 'Grade 5 • Trigonometry & Similarity',
      topic: 'SOHCAHTOA: Missing Angles',
      tier: 'foundation',
      title: 'SOHCAHTOA: Finding Missing Angles',
      syllabus: 'Find missing angles in right-angled triangles using inverse sin⁻¹, cos⁻¹, and tan⁻¹.',
      generate() {
        const type = pickMode(this, ['acos', 'asin', 'atan']);
        if (type === 'acos') {
          const hyp = randInt(10, 22);
          const adj = randInt(4, hyp - 2);
          const ans = roundTo((Math.acos(adj / hyp) * 180) / Math.PI, 1);
          return {
            mode: 'free',
            strictDp: 1,
            visual: svgRightTriangle(`${adj} cm`, '', `${hyp} cm`, 'θ'),
            prompt: `Find angle <strong>θ</strong> in degrees to <strong>1 decimal place</strong>.`,
            expected: [ans.toFixed(1), String(ans)],
            displayAnswer: `${ans.toFixed(1)}°`,
            formatHint: 'Give your answer in degrees to 1 d.p.',
            hint: `cos(θ) = ${adj} / ${hyp} ⇒ θ = cos⁻¹(${adj}/${hyp}).`,
            solution: `θ = cos<sup>−1</sup>(${adj}/${hyp}) = <strong>${ans.toFixed(1)}°</strong>.`
          };
        }
        if (type === 'asin') {
          const hyp = randInt(10, 22);
          const opp = randInt(4, hyp - 2);
          const ans = roundTo((Math.asin(opp / hyp) * 180) / Math.PI, 1);
          return {
            mode: 'free',
            strictDp: 1,
            visual: svgRightTriangle('', `${opp} cm`, `${hyp} cm`, 'θ'),
            prompt: `Find angle <strong>θ</strong> in degrees to <strong>1 decimal place</strong>.`,
            expected: [ans.toFixed(1), String(ans)],
            displayAnswer: `${ans.toFixed(1)}°`,
            formatHint: 'Give your answer in degrees to 1 d.p.',
            hint: `sin(θ) = ${opp} / ${hyp} ⇒ θ = sin⁻¹(${opp}/${hyp}).`,
            solution: `θ = sin<sup>−1</sup>(${opp}/${hyp}) = <strong>${ans.toFixed(1)}°</strong>.`
          };
        }
        const adj = randInt(5, 16);
        const opp = randInt(5, 16);
        const ans = roundTo((Math.atan(opp / adj) * 180) / Math.PI, 1);
        return {
          mode: 'free',
          strictDp: 1,
          visual: svgRightTriangle(`${adj} cm`, `${opp} cm`, '', 'θ'),
          prompt: `Find angle <strong>θ</strong> in degrees to <strong>1 decimal place</strong>.`,
          expected: [ans.toFixed(1), String(ans)],
          displayAnswer: `${ans.toFixed(1)}°`,
          formatHint: 'Give your answer in degrees to 1 d.p.',
          hint: `tan(θ) = ${opp} / ${adj} ⇒ θ = tan⁻¹(${opp}/${adj}).`,
          solution: `θ = tan<sup>−1</sup>(${opp}/${adj}) = <strong>${ans.toFixed(1)}°</strong>.`
        };
      }
    },
    {
      id: 'shp-g5-simlen',
      domain: 'Shape',
      years: [8, 9, 10],
      gradeNum: 5,
      gradeLabel: 'Grade 5',
      unit: 'Grade 5 • Trigonometry & Similarity',
      topic: 'Similar Shapes: Length Scale Factor',
      tier: 'foundation',
      title: 'Similar Shapes: Length Scale Factor',
      syllabus: 'Find missing lengths in similar shapes by finding the scale factor k first (both enlarging and reducing).',
      generate() {
        const k = pickFresh(this, 'sim_len_k', [1.5, 2, 2.5, 3, 4]);
        const baseSmall = randInt(3, 8) * 2;
        const baseLarge = baseSmall * k;
        const sideSmall = randInt(3, 9) * 2;
        const sideLarge = sideSmall * k;
        const findLarger = pickMode(this, [true, false]);
        const ans = findLarger ? sideLarge : sideSmall;
        return {
          mode: 'free',
          visual: svgSimilarShapes(`${baseSmall} cm`, `${baseLarge} cm`),
          prompt: findLarger
            ? `Two shapes are mathematically similar. Their bases are <strong>${baseSmall} cm</strong> and <strong>${baseLarge} cm</strong>. If a side on the smaller shape is <strong>${sideSmall} cm</strong>, find the corresponding side on the larger shape.`
            : `Two shapes are mathematically similar. Their bases are <strong>${baseSmall} cm</strong> and <strong>${baseLarge} cm</strong>. If a side on the larger shape is <strong>${sideLarge} cm</strong>, find the corresponding side on the smaller shape.`,
          expected: [String(ans)],
          displayAnswer: `${ans} cm`,
          formatHint: 'Enter a number in cm.',
          hint: `Length scale factor k = ${baseLarge} ÷ ${baseSmall} = ${k}. ${findLarger ? 'Multiply' : 'Divide'} by ${k}.`,
          solution: `Scale factor k = ${baseLarge} ÷ ${baseSmall} = ${k}. Missing side = ${findLarger ? `${sideSmall} × ${k}` : `${sideLarge} ÷ ${k}`} = <strong>${ans} cm</strong>.`
        };
      }
    },

    // Grade 6 (Higher)
    {
      id: 'shp-g6-circ1',
      domain: 'Shape',
      years: [8, 9, 10],
      gradeNum: 6,
      gradeLabel: 'Grade 6',
      unit: 'Grade 6 • Circle Theorems & Sectors',
      topic: 'Circle Theorems: Centre, Semicircle & Same Segment',
      tier: 'higher',
      title: 'Circle Theorems: Centre, Reflex, Semicircle & Same Segment',
      syllabus: 'Apply angle at centre = 2 × circumference (acute & reflex), semicircle = 90°, same segment, and isosceles radius triangles.',
      generate() {
        const mode = pickMode(this, ['centre', 'circum', 'reflex_centre', 'semicircle', 'same_segment', 'iso_radius']);
        if (mode === 'reflex_centre') {
          const circum = randInt(98, 134);
          const reflex = circum * 2;
          return {
            mode: 'free',
            prompt: `Points A, B, and C lie on a circle with centre O. The obtuse angle at the circumference is <strong>∠ABC = ${circum}°</strong>. Find the <strong>reflex angle ∠AOC</strong> at the centre.`,
            expected: [String(reflex)],
            displayAnswer: `${reflex}°`,
            formatHint: 'Enter a number in degrees.',
            hint: `Reflex angle at centre = 2 × obtuse angle at circumference = 2 × ${circum}°.`,
            solution: `2 × ${circum}° = <strong>${reflex}°</strong>.`
          };
        }
        if (mode === 'same_segment') {
          const deg = randInt(32, 74);
          return {
            mode: 'free',
            prompt: `Points A, B, C, and D lie on a circle in order, so ∠ADB and ∠ACB are subtended by the same arc AB in the <strong>same segment</strong>. If <strong>∠ADB = ${deg}°</strong>, find <strong>∠ACB</strong>.`,
            expected: [String(deg)],
            displayAnswer: `${deg}°`,
            formatHint: 'Enter a number in degrees.',
            hint: 'Angles subtended by the same arc in the same segment are equal.',
            solution: `Angles in the same segment are equal ⇒ ∠ACB = <strong>${deg}°</strong>.`
          };
        }
        if (mode === 'semicircle') {
          const a = randInt(24, 66), ans = 90 - a;
          return {
            mode: 'free',
            visual: svgSemicircleAngle(a),
            prompt: `The chord passes through the centre O (a diameter). If one angle in the triangle is <strong>${a}°</strong>, find angle <strong>x</strong>.`,
            expected: [String(ans)],
            displayAnswer: `${ans}°`,
            formatHint: 'Enter a number in degrees.',
            hint: `The angle in a semicircle is 90°, so 180° − 90° − ${a}°.`,
            solution: `Angle in semicircle = 90° ⇒ x = 90° − ${a}° = <strong>${ans}°</strong>.`
          };
        }
        if (mode === 'iso_radius') {
          const centre = randInt(25, 65) * 2;
          const ans = (180 - centre) / 2;
          return {
            mode: 'free',
            prompt: `OA and OB are radii of a circle with centre O, forming an angle <strong>∠AOB = ${centre}°</strong>. Find <strong>∠OAB</strong>.`,
            expected: [String(ans)],
            displayAnswer: `${ans}°`,
            formatHint: 'Enter a number in degrees.',
            hint: 'OA = OB (both radii), so triangle OAB is isosceles!',
            solution: `OA = OB ⇒ isosceles triangle ⇒ (180° − ${centre}°) ÷ 2 = <strong>${ans}°</strong>.`
          };
        }
        const circum = randInt(24, 68);
        const centre = circum * 2;
        if (mode === 'centre') {
          return {
            mode: 'free',
            visual: svgCircleTheorem('x°', `${circum}°`),
            prompt: `O is the centre of the circle. The angle at the circumference is <strong>${circum}°</strong>. Find angle <strong>x</strong> at the centre.`,
            expected: [String(centre)],
            displayAnswer: `${centre}°`,
            formatHint: 'Enter a number in degrees.',
            hint: `The angle at the centre is twice the angle at the circumference: 2 × ${circum}°.`,
            solution: `2 × ${circum}° = <strong>${centre}°</strong>.`
          };
        }
        return {
          mode: 'free',
          visual: svgCircleTheorem(`${centre}°`, 'x°'),
          prompt: `O is the centre of the circle. The angle at the centre is <strong>${centre}°</strong>. Find angle <strong>x</strong> at the circumference.`,
          expected: [String(circum)],
          displayAnswer: `${circum}°`,
          formatHint: 'Enter a number in degrees.',
          hint: `Halve the angle at the centre: ${centre} ÷ 2.`,
          solution: `${centre}° ÷ 2 = <strong>${circum}°</strong>.`
        };
      }
    },
    {
      id: 'shp-g6-cyclic',
      domain: 'Shape',
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Grade 6',
      unit: 'Grade 6 • Circle Theorems & Sectors',
      topic: 'Cyclic Quadrilaterals & Tangent Theorems',
      tier: 'higher',
      title: 'Cyclic Quadrilaterals, Tangents & Alternate Segment',
      syllabus: 'Apply cyclic quadrilateral opposite/exterior angles, tangent-radius 90°, two-tangent kites, and alternate segment theorem.',
      generate() {
        const mode = pickMode(this, ['cyclic_opp', 'cyclic_ext', 'tangent_rad', 'two_tangents', 'alt_seg']);
        if (mode === 'tangent_rad') {
          const angleO = randInt(28, 66);
          const ans = 90 - angleO;
          return {
            mode: 'free',
            visual: svgCircleTangent(angleO),
            prompt: `A tangent meets the radius at 90°. If the angle at centre O is <strong>${angleO}°</strong>, find angle <strong>x</strong>.`,
            expected: [String(ans)],
            displayAnswer: `${ans}°`,
            formatHint: 'Enter a number in degrees.',
            hint: `Angles in the right-angled triangle add up to 180°: 180 − (90 + ${angleO}).`,
            solution: `180° − 90° − ${angleO}° = <strong>${ans}°</strong>.`
          };
        }
        if (mode === 'two_tangents') {
          const pAngle = randInt(20, 48) * 2;
          const ans = (180 - pAngle) / 2;
          return {
            mode: 'free',
            prompt: `Two tangents from an external point P touch a circle at A and B, forming <strong>∠APB = ${pAngle}°</strong>. Find <strong>∠PAB</strong>.`,
            expected: [String(ans)],
            displayAnswer: `${ans}°`,
            formatHint: 'Enter a number in degrees.',
            hint: 'Tangents from an external point are equal in length (PA = PB), forming an isosceles triangle PAB.',
            solution: `PA = PB ⇒ (180° − ${pAngle}°) ÷ 2 = <strong>${ans}°</strong>.`
          };
        }
        if (mode === 'alt_seg') {
          const tangAngle = randInt(38, 76);
          return {
            mode: 'free',
            prompt: `A tangent touches a circle at A, and chord AB makes an angle of <strong>${tangAngle}°</strong> with the tangent. By the <strong>alternate segment theorem</strong>, find the angle subtended by chord AB in the alternate segment.`,
            expected: [String(tangAngle)],
            displayAnswer: `${tangAngle}°`,
            formatHint: 'Enter a number in degrees.',
            hint: 'Alternate segment theorem: the angle between a tangent and chord equals the angle in the alternate segment.',
            solution: `By the alternate segment theorem, the angle is <strong>${tangAngle}°</strong>.`
          };
        }
        if (mode === 'cyclic_ext') {
          const intOpp = randInt(68, 122);
          return {
            mode: 'free',
            prompt: `ABCD is a cyclic quadrilateral. Side DC is extended to E, forming an exterior angle <strong>∠BCE</strong>. If the opposite interior angle <strong>∠BAD = ${intOpp}°</strong>, find <strong>∠BCE</strong>.`,
            expected: [String(intOpp)],
            displayAnswer: `${intOpp}°`,
            formatHint: 'Enter a number in degrees.',
            hint: `Interior ∠BCD = 180° − ${intOpp}°, and ∠BCE = 180° − ∠BCD.`,
            solution: `The exterior angle of a cyclic quadrilateral equals the opposite interior angle: <strong>${intOpp}°</strong>.`
          };
        }
        const opp = randInt(62, 128);
        const ans = 180 - opp;
        return {
          mode: 'free',
          visual: svgCyclicQuad(opp),
          prompt: `All four vertices touch the circle (cyclic quadrilateral). Opposite angle is <strong>${opp}°</strong>. Find <strong>x</strong>.`,
          expected: [String(ans)],
          displayAnswer: `${ans}°`,
          formatHint: 'Enter a number in degrees.',
          hint: `Opposite angles in a cyclic quadrilateral add up to 180°: 180 − ${opp}.`,
          solution: `180° − ${opp}° = <strong>${ans}°</strong>.`
        };
      }
    },
    {
      id: 'shp-g6-sector',
      domain: 'Shape',
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Grade 6',
      unit: 'Grade 6 • Circle Theorems & Sectors',
      topic: 'Arc Length, Sector Area & Sector Perimeter',
      tier: 'higher',
      title: 'Arc Length, Sector Area & Perimeter (Forward & Reverse θ/r)',
      syllabus: 'Calculate exact arc lengths, sector areas, sector perimeters (2r + arc), and solve backwards for central angle θ or radius r.',
      generate() {
        const mode = pickMode(this, ['arc', 'sector', 'perim', 'rev_angle', 'rev_radius']);
        if (mode === 'rev_radius') {
          const clean = [[90, 4], [90, 6], [90, 8], [60, 6], [120, 3], [120, 6], [45, 8], [72, 5], [72, 10]];
          const [deg, r] = pickFresh(this, 'sec_rev_r', clean);
          const areaCoeff = (deg / 360) * r * r;
          return {
            mode: 'free',
            prompt: `A sector with central angle <strong>θ = ${deg}°</strong> has an exact area of <strong>${areaCoeff}π cm²</strong>. Find its radius <strong>r</strong>.`,
            expected: [String(r)],
            displayAnswer: `${r} cm`,
            formatHint: 'Enter a whole number in cm.',
            hint: `(${deg}/360) × r² = ${areaCoeff} ⇒ r² = ${r * r}.`,
            solution: `r² = ${areaCoeff} × (360/${deg}) = ${r * r} ⇒ r = <strong>${r} cm</strong>.`
          };
        }

        const combos = [
          [30, 6], [30, 12], [40, 9], [45, 4], [45, 8], [45, 12],
          [60, 3], [60, 6], [60, 9], [60, 12], [72, 5], [72, 10],
          [90, 4], [90, 6], [90, 8], [90, 10], [120, 3], [120, 6], [120, 9],
          [135, 4], [135, 8], [150, 6], [150, 12], [240, 3], [240, 6]
        ];
        const [deg, r] = pickFresh(this, 'sec_combo', combos);
        const fracNum = deg / gcd(deg, 360);
        const fracDen = 360 / gcd(deg, 360);

        if (mode === 'perim') {
          const arcCoeff = (deg / 360) * 2 * r;
          const twoR = 2 * r;
          return {
            mode: 'free',
            visual: svgDynamicSector(r, deg),
            prompt: `A sector has radius <strong>r = ${r} cm</strong> and angle <strong>θ = ${deg}°</strong>. Find its <strong>total perimeter</strong> (arc + two radii) in terms of <strong>π</strong> (e.g. 2pi+12).`,
            expected: [`${arcCoeff}pi+${twoR}`, `${twoR}+${arcCoeff}pi`, String(roundTo(arcCoeff * Math.PI + twoR, 2))],
            displayAnswer: `${arcCoeff}π + ${twoR} cm`,
            formatHint: 'Write in terms of π (e.g. 2pi+12).',
            hint: `Arc = (${deg}/360) × 2π(${r}) = ${arcCoeff}π, plus 2 straight radii = ${twoR} cm.`,
            solution: `Arc (${arcCoeff}π) + 2 radii (${twoR}) = <strong>${arcCoeff}π + ${twoR} cm</strong>.`
          };
        }
        if (mode === 'rev_angle') {
          const arcCoeff = (deg / 360) * 2 * r;
          return {
            mode: 'free',
            prompt: `A sector of radius <strong>r = ${r} cm</strong> has an exact <strong>arc length of ${arcCoeff}π cm</strong>. Find its central angle <strong>θ</strong> in degrees.`,
            expected: [String(deg)],
            displayAnswer: `${deg}°`,
            formatHint: 'Enter a number in degrees.',
            hint: `(θ/360) × ${2 * r}π = ${arcCoeff}π ⇒ θ = (${arcCoeff} ÷ ${2 * r}) × 360.`,
            solution: `θ = (${arcCoeff} ÷ ${2 * r}) × 360° = <strong>${deg}°</strong>.`
          };
        }

        const askArc = mode === 'arc';
        const coeff = askArc ? (deg / 360) * 2 * r : (deg / 360) * r * r;
        const exactNum = roundTo(coeff * Math.PI, 2);
        const measure = askArc ? 'arc length' : 'area';
        const unit = askArc ? 'cm' : 'cm²';
        const formulaHint = askArc
          ? `Arc length = (${deg}/360) × 2 × π × ${r} = (${fracNum}/${fracDen}) × ${2 * r}π.`
          : `Sector area = (${deg}/360) × π × ${r}² = (${fracNum}/${fracDen}) × ${r * r}π.`;
        return {
          mode: 'free',
          visual: svgDynamicSector(r, deg),
          prompt: `A sector has radius <strong>r = ${r} cm</strong> and angle <strong>θ = ${deg}°</strong>. Find its <strong>${measure}</strong> in terms of <strong>π</strong> (e.g. 6pi).`,
          expected: [`${coeff}pi`, String(exactNum)],
          displayAnswer: `${coeff}π ${unit}`,
          formatHint: 'Give your answer in terms of π (e.g. 6pi).',
          hint: formulaHint,
          solution: `(${deg}/360) × ${askArc ? `2π(${r})` : `π(${r}²)`} = <strong>${coeff}π ${unit}</strong>.`
        };
      }
    },
    {
      id: 'shp-g6-simarea',
      domain: 'Shape',
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Grade 6',
      unit: 'Grade 6 • Circle Theorems & Sectors',
      topic: 'Similar Shapes: Area Scale Factor (k²)',
      tier: 'higher',
      title: 'Similar Shapes: Area Scale Factor (k² & Reverse k)',
      syllabus: 'Calculate areas of similar shapes using Area SF = k², and find linear scale factor k from two areas.',
      generate() {
        const mode = pickMode(this, ['find_large_area', 'find_small_area', 'find_len_from_area']);
        const k = pickFresh(this, 'sim_area_k', [2, 3, 4, 5]);
        const baseSmall = randInt(2, 6);
        const baseLarge = baseSmall * k;
        const areaSmall = randInt(4, 15);
        const areaLarge = areaSmall * k * k;

        if (mode === 'find_len_from_area') {
          return {
            mode: 'free',
            visual: svgSimilarShapes(`${baseSmall} cm`, 'x'),
            prompt: `Two similar shapes have areas <strong>${areaSmall} cm²</strong> and <strong>${areaLarge} cm²</strong>. If the base of the smaller shape is <strong>${baseSmall} cm</strong>, find the corresponding base <strong>x</strong> of the larger shape.`,
            expected: [String(baseLarge)],
            displayAnswer: `${baseLarge} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `Area SF = ${areaLarge} ÷ ${areaSmall} = ${k * k}, so Length SF k = √${k * k} = ${k}.`,
            solution: `k² = ${k * k} ⇒ k = ${k} ⇒ x = ${baseSmall} × ${k} = <strong>${baseLarge} cm</strong>.`
          };
        }

        const findLarger = mode === 'find_large_area';
        const ans = findLarger ? areaLarge : areaSmall;
        return {
          mode: 'free',
          visual: svgSimilarShapes(`${baseSmall} cm`, `${baseLarge} cm`),
          prompt: findLarger
            ? `Two similar shapes have bases <strong>${baseSmall} cm</strong> and <strong>${baseLarge} cm</strong>. The smaller shape has area <strong>${areaSmall} cm²</strong>. Find the area of the larger shape.`
            : `Two similar shapes have bases <strong>${baseSmall} cm</strong> and <strong>${baseLarge} cm</strong>. The larger shape has area <strong>${areaLarge} cm²</strong>. Find the area of the smaller shape.`,
          expected: [String(ans)],
          displayAnswer: `${ans} cm²`,
          formatHint: 'Enter a number in cm².',
          hint: `Length SF k = ${baseLarge} ÷ ${baseSmall} = ${k}, so Area SF = ${k}² = ${k * k}. ${findLarger ? 'Multiply' : 'Divide'} by ${k * k}.`,
          solution: `Area SF = ${k}² = ${k * k}. Area = ${findLarger ? `${areaSmall} × ${k * k}` : `${areaLarge} ÷ ${k * k}`} = <strong>${ans} cm²</strong>.`
        };
      }
    },

    // Grade 7 (Higher)
    {
      id: 'shp-g7-simvol',
      domain: 'Shape',
      years: [10],
      gradeNum: 7,
      gradeLabel: 'Grade 7',
      unit: 'Grade 7 • Vectors, Trig & Similarity',
      topic: 'Similar Solids: Volume Scale Factor (k³)',
      tier: 'higher',
      title: 'Similar Solids: Volume SF (k³), Area↔Volume & Volume→Length',
      syllabus: 'Find volumes of similar 3D solids using Volume SF = k³, convert Area SF to Volume SF, and find heights from Volume SF.',
      generate() {
        const mode = pickMode(this, ['find_large_vol', 'find_small_vol', 'area_to_vol', 'vol_to_len']);
        const k = pickFresh(this, 'sim_vol_k', [2, 3, 4]);
        const hSmall = randInt(2, 5);
        const hLarge = hSmall * k;
        const vSmall = randInt(5, 25);
        const vLarge = vSmall * k * k * k;

        if (mode === 'vol_to_len') {
          return {
            mode: 'free',
            visual: svgSimilarShapes(`h = ${hSmall} cm`, 'h = ?'),
            prompt: `Two mathematically similar solids have volumes <strong>${vSmall} cm³</strong> and <strong>${vLarge} cm³</strong>. If the smaller solid is <strong>${hSmall} cm</strong> tall, find the height of the larger solid.`,
            expected: [String(hLarge)],
            displayAnswer: `${hLarge} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `Volume SF k³ = ${vLarge} ÷ ${vSmall} = ${k * k * k} ⇒ Length SF k = ∛${k * k * k} = ${k}.`,
            solution: `k = ∛${k * k * k} = ${k} ⇒ Height = ${hSmall} × ${k} = <strong>${hLarge} cm</strong>.`
          };
        }
        if (mode === 'area_to_vol') {
          const saSmall = randInt(10, 30), saLarge = saSmall * k * k;
          return {
            mode: 'free',
            prompt: `Two mathematically similar bottles have surface areas <strong>${saSmall} cm²</strong> and <strong>${saLarge} cm²</strong>. If the smaller bottle holds <strong>${vSmall} cm³</strong>, find the volume of the larger bottle.`,
            expected: [String(vLarge)],
            displayAnswer: `${vLarge} cm³`,
            formatHint: 'Enter a number in cm³.',
            hint: `Area SF k² = ${saLarge} ÷ ${saSmall} = ${k * k} ⇒ k = ${k} ⇒ Volume SF = ${k}³ = ${k * k * k}.`,
            solution: `k = √${k * k} = ${k} ⇒ k³ = ${k * k * k} ⇒ Volume = ${vSmall} × ${k * k * k} = <strong>${vLarge} cm³</strong>.`
          };
        }

        const findLarger = mode === 'find_large_vol';
        const ans = findLarger ? vLarge : vSmall;
        return {
          mode: 'free',
          visual: svgSimilarShapes(`h = ${hSmall} cm`, `h = ${hLarge} cm`),
          prompt: findLarger
            ? `Two mathematically similar solids have heights <strong>${hSmall} cm</strong> and <strong>${hLarge} cm</strong>. The smaller solid has volume <strong>${vSmall} cm³</strong>. Find the volume of the larger solid.`
            : `Two mathematically similar solids have heights <strong>${hSmall} cm</strong> and <strong>${hLarge} cm</strong>. The larger solid has volume <strong>${vLarge} cm³</strong>. Find the volume of the smaller solid.`,
          expected: [String(ans)],
          displayAnswer: `${ans} cm³`,
          formatHint: 'Enter a number in cm³.',
          hint: `Length SF k = ${hLarge} ÷ ${hSmall} = ${k}, so Volume SF = ${k}³ = ${k * k * k}.`,
          solution: `Volume SF = ${k}³ = ${k * k * k}. Volume = ${findLarger ? `${vSmall} × ${k * k * k}` : `${vLarge} ÷ ${k * k * k}`} = <strong>${ans} cm³</strong>.`
        };
      }
    },
    {
      id: 'shp-g7-vec',
      domain: 'Shape',
      years: [10],
      gradeNum: 7,
      gradeLabel: 'Grade 7',
      unit: 'Grade 7 • Vectors, Trig & Similarity',
      topic: 'Vector Geometry',
      tier: 'higher',
      title: 'Vector Geometry (Triangles, Midpoints & Ratio Splits)',
      syllabus: 'Express vectors AB, BA, midpoints M, and ratio divisions AP:PB in terms of base vectors a and b.',
      generate() {
        const mode = pickMode(this, ['AB', 'BA', 'OM_mid', 'AM_mid', 'ratio_1_2', 'ratio_3_1']);
        if (mode === 'AB') {
          const mc = makeMC('b - a', ['a - b', 'a + b', '-a - b']);
          return {
            mode: 'mc',
            visual: svgVectorTriangle('OA = a', 'AB = ?', 'OB = b'),
            prompt: `In triangle OAB, <strong>OA = a</strong> and <strong>OB = b</strong>. Find the vector <strong>AB</strong>.`,
            ...mc,
            displayAnswer: 'b - a',
            hint: 'Travel from A → O (−a) and then O → B (+b).',
            solution: `AB = AO + OB = −a + b = <strong>b − a</strong>.`
          };
        }
        if (mode === 'BA') {
          const mc = makeMC('a - b', ['b - a', 'a + b', '-a - b']);
          return {
            mode: 'mc',
            visual: svgVectorTriangle('OA = a', 'BA = ?', 'OB = b'),
            prompt: `In triangle OAB, <strong>OA = a</strong> and <strong>OB = b</strong>. Find the vector <strong>BA</strong>.`,
            ...mc,
            displayAnswer: 'a - b',
            hint: 'Travel from B → O (−b) and then O → A (+a).',
            solution: `BA = BO + OA = −b + a = <strong>a − b</strong>.`
          };
        }
        if (mode === 'OM_mid') {
          const mc = makeMC('0.5a + 0.5b', ['a + b', '0.5b - 0.5a', '0.5a - 0.5b']);
          return {
            mode: 'mc',
            visual: svgVectorTriangle('OA = a', 'M = midpoint of AB', 'OB = b'),
            prompt: `In triangle OAB, <strong>OA = a</strong>, <strong>OB = b</strong>, and <strong>M</strong> is the midpoint of AB. Find <strong>OM</strong>.`,
            ...mc,
            displayAnswer: '0.5a + 0.5b',
            hint: 'OM = OA + ½AB = a + ½(b − a).',
            solution: `OM = a + 0.5(b − a) = <strong>0.5a + 0.5b</strong>.`
          };
        }
        if (mode === 'ratio_1_2') {
          const mc = makeMC('(2/3)a + (1/3)b', ['(1/3)a + (2/3)b', '(1/2)a + (1/2)b', '(2/3)b - (1/3)a']);
          return {
            mode: 'mc',
            visual: svgVectorTriangle('OA = a', 'AP : PB = 1 : 2', 'OB = b'),
            prompt: `In triangle OAB, <strong>OA = a</strong>, <strong>OB = b</strong>, and point <strong>P</strong> divides AB in the ratio <strong>AP : PB = 1 : 2</strong>. Find <strong>OP</strong>.`,
            ...mc,
            displayAnswer: '(2/3)a + (1/3)b',
            hint: 'OP = OA + (1/3)AB = a + (1/3)(b − a).',
            solution: `OP = a + (1/3)(b − a) = <strong>(2/3)a + (1/3)b</strong>.`
          };
        }
        if (mode === 'ratio_3_1') {
          const mc = makeMC('0.25a + 0.75b', ['0.75a + 0.25b', '0.5a + 0.5b', '0.75b - 0.25a']);
          return {
            mode: 'mc',
            visual: svgVectorTriangle('OA = a', 'AP : PB = 3 : 1', 'OB = b'),
            prompt: `In triangle OAB, <strong>OA = a</strong>, <strong>OB = b</strong>, and point <strong>P</strong> divides AB in the ratio <strong>AP : PB = 3 : 1</strong>. Find <strong>OP</strong>.`,
            ...mc,
            displayAnswer: '0.25a + 0.75b',
            hint: 'OP = OA + 0.75AB = a + 0.75(b − a).',
            solution: `OP = a + 0.75(b − a) = <strong>0.25a + 0.75b</strong>.`
          };
        }
        const mc = makeMC('0.5b - 0.5a', ['0.5a - 0.5b', '0.5a + 0.5b', 'b - a']);
        return {
          mode: 'mc',
          visual: svgVectorTriangle('OA = a', 'M = midpoint of AB', 'OB = b'),
          prompt: `In triangle OAB, <strong>OA = a</strong>, <strong>OB = b</strong>, and <strong>M</strong> is the midpoint of AB. Find <strong>AM</strong>.`,
          ...mc,
          displayAnswer: '0.5b - 0.5a',
          hint: 'AM is half of AB, and AB = b − a.',
          solution: `AM = 0.5(AB) = 0.5(b − a) = <strong>0.5b − 0.5a</strong>.`
        };
      }
    },
    {
      id: 'shp-g7-triareasin',
      domain: 'Shape',
      years: [10],
      gradeNum: 7,
      gradeLabel: 'Grade 7',
      unit: 'Grade 7 • Vectors, Trig & Similarity',
      topic: 'Area of Any Triangle (½ab sin C)',
      tier: 'higher',
      title: 'Area of Any Triangle (½ab sin C — Forward & Reverse)',
      syllabus: 'Calculate the area of non-right-angled triangles across acute and obtuse angles, or solve backwards for a missing side.',
      generate() {
        const mode = pickMode(this, ['forward', 'forward', 'reverse_side']);
        const a = randInt(5, 14), b = randInt(6, 15);
        const deg = pickFresh(this, 'sin_area_deg', [28, 30, 35, 42, 50, 58, 65, 75, 105, 115, 120, 130, 135, 145]);
        const area = roundTo(0.5 * a * b * Math.sin((deg * Math.PI) / 180), 1);

        if (mode === 'reverse_side') {
          const areaExact = 0.5 * a * b * Math.sin((deg * Math.PI) / 180);
          const givenArea = roundTo(areaExact, 1);
          const ansB = roundTo((2 * givenArea) / (a * Math.sin((deg * Math.PI) / 180)), 1);
          return {
            mode: 'free',
            strictDp: 1,
            visual: svgCalcTriangle('x', `${a} cm`, deg),
            prompt: `A triangle has area <strong>${givenArea.toFixed(1)} cm²</strong>, side <strong>a = ${a} cm</strong>, and included angle <strong>C = ${deg}°</strong>. Find side <strong>x</strong> to <strong>1 decimal place</strong>.`,
            expected: [ansB.toFixed(1), String(ansB)],
            displayAnswer: `${ansB.toFixed(1)} cm`,
            formatHint: 'Give your answer in cm to 1 d.p.',
            hint: `0.5 × ${a} × x × sin(${deg}°) = ${givenArea.toFixed(1)}.`,
            solution: `x = (2 × ${givenArea.toFixed(1)}) ÷ (${a} × sin(${deg}°)) = <strong>${ansB.toFixed(1)} cm</strong>.`
          };
        }

        return {
          mode: 'free',
          strictDp: 1,
          visual: svgCalcTriangle(`${a} cm`, `${b} cm`, deg),
          prompt: `Find the area of the triangle shown to <strong>1 decimal place</strong>.`,
          expected: [area.toFixed(1), String(area)],
          displayAnswer: `${area.toFixed(1)} cm²`,
          formatHint: 'Give your answer in cm² to 1 d.p.',
          hint: `Use Area = 0.5 × ${a} × ${b} × sin(${deg}°).`,
          solution: `0.5 × ${a} × ${b} × sin(${deg}°) = <strong>${area.toFixed(1)} cm²</strong>.`
        };
      }
    },

    // Grade 8 (Higher)
    {
      id: 'shp-g8-conevol',
      domain: 'Shape',
      years: [10],
      gradeNum: 8,
      gradeLabel: 'Grade 8',
      unit: 'Grade 8 • 3D Solids & Circle Proofs',
      topic: 'Cones: Volume, Curved SA, Total SA & Reverse',
      tier: 'higher',
      title: 'Cones: Volume (⅓πr²h), Curved/Total SA & Reverse',
      syllabus: 'Calculate exact cone volume (⅓πr²h), curved SA (πrl), total SA (πr² + πrl), and solve backwards for r or h.',
      generate() {
        const mode = pickMode(this, ['vol', 'csa', 'tsa', 'findH', 'findR']);
        if (mode === 'csa' || mode === 'tsa') {
          const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]];
          const [r, h, l] = pickFresh(this, 'cone_csa', triples);
          if (mode === 'tsa') {
            const coeff = r * r + r * l;
            return {
              mode: 'free',
              visual: svgConeOrSphere('Cone', `r = ${r} cm, h = ${h} cm`),
              prompt: `A solid cone has base radius <strong>r = ${r} cm</strong> and vertical height <strong>h = ${h} cm</strong>. Find its <strong>total surface area</strong> (πr² + πrl) in terms of <strong>π</strong> (e.g. 24pi).`,
              expected: [`${coeff}pi`, String(roundTo(coeff * Math.PI, 2))],
              displayAnswer: `${coeff}π cm²`,
              formatHint: 'Give your answer in terms of π (e.g. 24pi).',
              hint: `Slant height l = √(${r}² + ${h}²) = ${l} cm. Total SA = π(${r}²) + π(${r})(${l}) = ${r * r}π + ${r * l}π.`,
              solution: `l = ${l} cm ⇒ Total SA = ${r * r}π + ${r * l}π = <strong>${coeff}π cm²</strong>.`
            };
          }
          const coeff = r * l;
          return {
            mode: 'free',
            visual: svgConeOrSphere('Cone', `r = ${r} cm, h = ${h} cm`),
            prompt: `A cone has base radius <strong>r = ${r} cm</strong> and vertical height <strong>h = ${h} cm</strong>. Find its <strong>curved surface area</strong> (πrl) in terms of <strong>π</strong> (e.g. 15pi).`,
            expected: [`${coeff}pi`, String(roundTo(coeff * Math.PI, 2))],
            displayAnswer: `${coeff}π cm²`,
            formatHint: 'Give your answer in terms of π (e.g. 15pi).',
            hint: `First find slant height l = √(${r}² + ${h}²) = ${l} cm. Then CSA = π × ${r} × ${l}.`,
            solution: `l = √(${r * r} + ${h * h}) = ${l} cm ⇒ CSA = π × ${r} × ${l} = <strong>${coeff}π cm²</strong>.`
          };
        }
        if (mode === 'vol') {
          const r = pickFresh(this, 'cone_r', [3, 4, 5, 6, 7, 8, 9]);
          const h = r % 3 === 0 ? randInt(4, 12) : pick([3, 6, 9, 12, 15]);
          const coeff = (r * r * h) / 3;
          return {
            mode: 'free',
            visual: svgConeOrSphere('Cone', `r = ${r} cm, h = ${h} cm`),
            prompt: `A cone has base radius <strong>r = ${r} cm</strong> and height <strong>h = ${h} cm</strong>. Find its volume in terms of <strong>π</strong> (e.g. 12pi).`,
            expected: [`${coeff}pi`, String(roundTo(coeff * Math.PI, 2))],
            displayAnswer: `${coeff}π cm³`,
            formatHint: 'Give your answer in terms of π (e.g. 12pi).',
            hint: `Calculate (1/3) × ${r}² × ${h} and attach π.`,
            solution: `(1/3) × π × ${r}² × ${h} = <strong>${coeff}π cm³</strong>.`
          };
        }
        if (mode === 'findH') {
          const r = pick([2, 3, 4, 5, 6]);
          const h = r % 3 === 0 ? randInt(4, 12) : pick([3, 6, 9, 12]);
          const volCoeff = (r * r * h) / 3;
          return {
            mode: 'free',
            visual: svgConeOrSphere('Cone', `r = ${r} cm, V = ${volCoeff}π cm³`),
            prompt: `A cone has base radius <strong>r = ${r} cm</strong> and volume <strong>${volCoeff}π cm³</strong>. Find its vertical height <strong>h</strong>.`,
            expected: [String(h)],
            displayAnswer: `${h} cm`,
            formatHint: 'Enter a whole number in cm.',
            hint: `Cancel π: (1/3) × ${r * r} × h = ${volCoeff}.`,
            solution: `h = (3 × ${volCoeff}) ÷ ${r * r} = <strong>${h} cm</strong>.`
          };
        }
        const r = pick([2, 3, 4, 5, 6]);
        const h = pick([3, 6, 9, 12]);
        const volCoeff = (r * r * h) / 3;
        return {
          mode: 'free',
          visual: svgConeOrSphere('Cone', `h = ${h} cm, V = ${volCoeff}π cm³`),
          prompt: `A cone has vertical height <strong>h = ${h} cm</strong> and volume <strong>${volCoeff}π cm³</strong>. Find its base radius <strong>r</strong>.`,
          expected: [String(r)],
          displayAnswer: `${r} cm`,
          formatHint: 'Enter a whole number in cm.',
          hint: `Cancel π: (1/3) × r² × ${h} = ${volCoeff}, so r² = ${r * r}.`,
          solution: `${h / 3}r² = ${volCoeff} ⇒ r² = ${r * r} ⇒ r = <strong>${r} cm</strong>.`
        };
      }
    },
    {
      id: 'shp-g8-sphere',
      domain: 'Shape',
      years: [10],
      gradeNum: 8,
      gradeLabel: 'Grade 8',
      unit: 'Grade 8 • 3D Solids & Circle Proofs',
      topic: 'Sphere & Hemisphere Surface Area and Volume',
      tier: 'higher',
      title: 'Sphere & Hemisphere SA, Volume & Reverse Radius',
      syllabus: 'Calculate exact surface area (4πr²), volume ((4/3)πr³), hemisphere volume/SA, and solve backwards for radius.',
      generate() {
        const mode = pickMode(this, ['sa', 'vol', 'hemiSA', 'hemiVol', 'rev_r']);
        if (mode === 'sa') {
          const r = randInt(2, 9);
          const coeff = 4 * r * r;
          return {
            mode: 'free',
            visual: svgConeOrSphere('Sphere', `r = ${r} cm`),
            prompt: `A sphere has radius <strong>r = ${r} cm</strong>. Find its <strong>surface area</strong> in terms of <strong>π</strong> (e.g. 36pi).`,
            expected: [`${coeff}pi`, String(roundTo(coeff * Math.PI, 2))],
            displayAnswer: `${coeff}π cm²`,
            formatHint: 'Give your answer in terms of π (e.g. 36pi).',
            hint: `Surface area = 4 × π × ${r}².`,
            solution: `4 × π × ${r}² = <strong>${coeff}π cm²</strong>.`
          };
        }
        if (mode === 'vol') {
          const r = pickFresh(this, 'sph_r', [3, 6, 9]);
          const coeff = (4 * r * r * r) / 3;
          return {
            mode: 'free',
            visual: svgConeOrSphere('Sphere', `r = ${r} cm`),
            prompt: `A sphere has radius <strong>r = ${r} cm</strong>. Find its <strong>volume</strong> in terms of <strong>π</strong> (e.g. 36pi).`,
            expected: [`${coeff}pi`, String(roundTo(coeff * Math.PI, 2))],
            displayAnswer: `${coeff}π cm³`,
            formatHint: 'Give your answer in terms of π (e.g. 36pi).',
            hint: `Volume = (4/3) × π × ${r}³.`,
            solution: `(4/3) × π × ${r}³ = <strong>${coeff}π cm³</strong>.`
          };
        }
        if (mode === 'hemiVol') {
          const r = pickFresh(this, 'hemi_r', [3, 6, 9]);
          const coeff = (2 * r * r * r) / 3;
          return {
            mode: 'free',
            visual: svgConeOrSphere('Sphere', `Hemisphere, r = ${r} cm`),
            prompt: `A <strong>hemisphere</strong> has radius <strong>r = ${r} cm</strong>. Find its <strong>volume</strong> in terms of <strong>π</strong> (e.g. 18pi).`,
            expected: [`${coeff}pi`, String(roundTo(coeff * Math.PI, 2))],
            displayAnswer: `${coeff}π cm³`,
            formatHint: 'Give your answer in terms of π (e.g. 18pi).',
            hint: `Hemisphere volume = (2/3) × π × ${r}³.`,
            solution: `(2/3) × π × ${r}³ = <strong>${coeff}π cm³</strong>.`
          };
        }
        if (mode === 'rev_r') {
          const r = randInt(2, 8), saCoeff = 4 * r * r;
          return {
            mode: 'free',
            visual: svgConeOrSphere('Sphere', `SA = ${saCoeff}π cm²`),
            prompt: `A sphere has an exact <strong>surface area of ${saCoeff}π cm²</strong>. Find its radius <strong>r</strong>.`,
            expected: [String(r)],
            displayAnswer: `${r} cm`,
            formatHint: 'Enter a whole number in cm.',
            hint: `4πr² = ${saCoeff}π ⇒ r² = ${saCoeff} ÷ 4 = ${r * r}.`,
            solution: `r² = ${r * r} ⇒ r = <strong>${r} cm</strong>.`
          };
        }
        const r = randInt(2, 8);
        const coeff = 3 * r * r;
        return {
          mode: 'free',
          visual: svgConeOrSphere('Sphere', `Hemisphere, r = ${r} cm`),
          prompt: `A <strong>solid hemisphere</strong> has radius <strong>r = ${r} cm</strong>. Find its <strong>total surface area</strong> (curved surface + flat circular base) in terms of <strong>π</strong>.`,
          expected: [`${coeff}pi`, String(roundTo(coeff * Math.PI, 2))],
          displayAnswer: `${coeff}π cm²`,
          formatHint: 'Give your answer in terms of π (e.g. 27pi).',
          hint: `Curved area = 2πr² and flat circle base = πr², giving 3πr².`,
          solution: `2π(${r}²) + π(${r}²) = 3π(${r}²) = <strong>${coeff}π cm²</strong>.`
        };
      }
    },
    {
      id: 'shp-g8-chord',
      domain: 'Shape',
      years: [10],
      gradeNum: 8,
      gradeLabel: 'Grade 8',
      unit: 'Grade 8 • 3D Solids & Circle Proofs',
      topic: 'Intersecting Chords Theorem',
      tier: 'higher',
      title: 'Intersecting Chords Theorem (Numeric, Bisected & Algebraic)',
      syllabus: 'Apply AE × EB = CE × ED for intersecting chords inside a circle (numeric, bisected x² = ab, and algebraic segments).',
      generate() {
        const mode = pickMode(this, ['num', 'equal_seg', 'alg']);
        if (mode === 'equal_seg') {
          const sq = [[4, 9, 6], [2, 8, 4], [3, 12, 6], [4, 16, 8], [9, 16, 12], [2, 18, 6]];
          const [a, b, x] = pickFresh(this, 'chord_eq', sq);
          return {
            mode: 'free',
            visual: svgIntersectingChords(a, b, 'x', 'x'),
            prompt: `A chord of length <strong>${a + b} cm</strong> is split by a second chord into segments <strong>${a} cm</strong> and <strong>${b} cm</strong>. The second chord is <strong>bisected</strong> into two equal segments of length <strong>x cm</strong>. Find <strong>x</strong>.`,
            expected: [String(x)],
            displayAnswer: `${x} cm`,
            formatHint: 'Enter a number in cm.',
            hint: `x × x = ${a} × ${b} ⇒ x² = ${a * b}.`,
            solution: `x = √(${a * b}) = <strong>${x} cm</strong>.`
          };
        }
        if (mode === 'alg') {
          const cases = [
            { a: 'x', b: 'x + 2', c: 4, d: 6, x: 4, hint: 'x(x + 2) = 4 × 6 = 24.' },
            { a: 'x', b: 'x + 3', c: 4, d: 10, x: 5, hint: 'x(x + 3) = 4 × 10 = 40.' },
            { a: 'x', b: 'x + 1', c: 6, d: 7, x: 6, hint: 'x(x + 1) = 6 × 7 = 42.' },
            { a: 'x', b: 'x + 4', c: 3, d: 7, x: 3, hint: 'x(x + 4) = 3 × 7 = 21.' }
          ];
          const item = pickFresh(this, 'chord_alg', cases);
          return {
            mode: 'free',
            visual: svgIntersectingChords(item.a, item.b, item.c, `${item.d}`),
            prompt: `Two chords intersect inside a circle with segments <strong>${item.a} cm</strong> and <strong>(${item.b}) cm</strong> on one chord, and <strong>${item.c} cm</strong> and <strong>${item.d} cm</strong> on the other. Find the positive value of <strong>x</strong>.`,
            expected: [String(item.x)],
            displayAnswer: `x = ${item.x}`,
            formatHint: 'Enter a positive whole number.',
            hint: item.hint,
            solution: `${item.hint} Since x > 0, x = <strong>${item.x}</strong>.`
          };
        }
        const pairs = [
          [3, 8, 4, 6], [4, 9, 6, 6], [2, 12, 3, 8], [3, 10, 5, 6],
          [4, 10, 5, 8], [2, 9, 3, 6], [6, 8, 4, 12], [5, 12, 6, 10]
        ];
        const [a, b, c, d] = pickFresh(this, 'chord_pairs', pairs);
        return {
          mode: 'free',
          visual: svgIntersectingChords(a, b, c, 'x'),
          prompt: `Two chords intersect inside a circle. Segments on the first chord are <strong>${a} cm</strong> and <strong>${b} cm</strong>. Segments on the second are <strong>${c} cm</strong> and <strong>x cm</strong>. Find <strong>x</strong>.`,
          expected: [String(d)],
          displayAnswer: `${d} cm`,
          formatHint: 'Enter a number in cm.',
          hint: `Use AE × EB = CE × ED: ${a} × ${b} = ${c} × x.`,
          solution: `${a} × ${b} = ${c}x ⇒ ${a * b} = ${c}x ⇒ x = <strong>${d} cm</strong>.`
        };
      }
    },

    // Grade 9 (Higher)
    {
      id: 'shp-g9-3dpyth',
      domain: 'Shape',
      years: [9, 10],
      gradeNum: 9,
      gradeLabel: 'Grade 9',
      unit: 'Grade 9 • 3D Geometry',
      topic: '3D Pythagoras: Cuboids & Pyramids',
      tier: 'higher',
      title: '3D Pythagoras (Space Diagonal, Reverse & Pyramid Height)',
      syllabus: 'Calculate cuboid 3D space diagonals √(l² + w² + h²), solve backwards for a missing edge, and find vertical heights of square-based pyramids.',
      generate() {
        const mode = pickMode(this, ['diag', 'rev_h', 'pyramid_h']);
        if (mode === 'pyramid_h') {
          const trips = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]];
          const [halfDiag, h, slant] = pickFresh(this, 'pyr_h', trips);
          const fullDiag = 2 * halfDiag;
          return {
            mode: 'free',
            prompt: `A square-based pyramid has a base diagonal of <strong>${fullDiag} cm</strong> and four equal slanted edges of <strong>${slant} cm</strong>. Find its exact <strong>vertical height</strong>.`,
            expected: [String(h)],
            displayAnswer: `${h} cm`,
            formatHint: 'Enter a whole number in cm.',
            hint: `Half the base diagonal is ${halfDiag} cm. Use h = √(${slant}² − ${halfDiag}²).`,
            solution: `h = √(${slant * slant} − ${halfDiag * halfDiag}) = √${h * h} = <strong>${h} cm</strong>.`
          };
        }
        const quads = [
          [2, 3, 6, 7],
          [1, 4, 8, 9],
          [2, 6, 9, 11],
          [3, 4, 12, 13],
          [4, 6, 12, 14],
          [2, 10, 11, 15],
          [4, 8, 19, 21]
        ];
        const [l, w, h, d] = pickFresh(this, '3d_pyth_q', quads);
        if (mode === 'rev_h') {
          return {
            mode: 'free',
            visual: svgCuboid3D(l, w, '?'),
            prompt: `A cuboid has base <strong>${l} cm × ${w} cm</strong> and an internal 3D space diagonal of <strong>${d} cm</strong>. Find its vertical height <strong>h</strong>.`,
            expected: [String(h)],
            displayAnswer: `${h} cm`,
            formatHint: 'Enter a whole number in cm.',
            hint: `l² + w² + h² = d² ⇒ ${l * l} + ${w * w} + h² = ${d * d}.`,
            solution: `h = √(${d * d} − ${l * l + w * w}) = √${h * h} = <strong>${h} cm</strong>.`
          };
        }
        return {
          mode: 'free',
          visual: svgCuboid3D(l, w, h),
          prompt: `A cuboid measures <strong>${l} cm × ${w} cm × ${h} cm</strong>. Find the exact length of its internal 3D space diagonal.`,
          expected: [String(d)],
          displayAnswer: `${d} cm`,
          formatHint: 'Enter a whole number in cm.',
          hint: `Calculate √(${l}² + ${w}² + ${h}²).`,
          solution: `√(${l * l} + ${w * w} + ${h * h}) = √${d * d} = <strong>${d} cm</strong>.`
        };
      }
    },
    {
      id: 'shp-g9-3dtrig',
      domain: 'Shape',
      years: [9, 10],
      gradeNum: 9,
      gradeLabel: 'Grade 9',
      unit: 'Grade 9 • 3D Geometry',
      topic: '3D Trigonometry (Angle with Base & Vertical)',
      tier: 'higher',
      title: '3D Trigonometry (Space Diagonal Angles)',
      syllabus: 'Find the angle between a cuboid space diagonal and either the horizontal base or a vertical edge.',
      generate() {
        const bases = [
          [3, 4, 5],
          [6, 8, 10],
          [5, 12, 13],
          [8, 15, 17],
          [9, 12, 15]
        ];
        const [l, w, baseDiag] = pickFresh(this, '3d_trig_base', bases);
        const h = randInt(4, 14);
        const toBase = pickMode(this, ['base', 'base', 'vertical']) === 'base';
        const ans = toBase
          ? roundTo((Math.atan(h / baseDiag) * 180) / Math.PI, 1)
          : roundTo((Math.atan(baseDiag / h) * 180) / Math.PI, 1);

        return {
          mode: 'free',
          strictDp: 1,
          visual: svgCuboid3D(l, w, h),
          prompt: toBase
            ? `A cuboid has base <strong>${l} cm × ${w} cm</strong> and height <strong>${h} cm</strong>. Find the angle between the internal space diagonal and the <strong>horizontal base</strong> to <strong>1 decimal place</strong>.`
            : `A cuboid has base <strong>${l} cm × ${w} cm</strong> and height <strong>${h} cm</strong>. Find the angle between the internal space diagonal and a <strong>vertical edge</strong> to <strong>1 decimal place</strong>.`,
          expected: [ans.toFixed(1), String(ans)],
          displayAnswer: `${ans.toFixed(1)}°`,
          formatHint: 'Give your answer in degrees to 1 d.p.',
          hint: toBase
            ? `Base diagonal = √(${l}² + ${w}²) = ${baseDiag} cm. Use tan(θ) = ${h} / ${baseDiag}.`
            : `Base diagonal = √(${l}² + ${w}²) = ${baseDiag} cm. Opposite the vertical-edge angle is the base diagonal: tan(θ) = ${baseDiag} / ${h}.`,
          solution: toBase
            ? `Base diag = ${baseDiag} cm ⇒ tan<sup>−1</sup>(${h}/${baseDiag}) = <strong>${ans.toFixed(1)}°</strong>.`
            : `Base diag = ${baseDiag} cm ⇒ tan<sup>−1</sup>(${baseDiag}/${h}) = <strong>${ans.toFixed(1)}°</strong>.`
        };
      }
    }
  ];

  // Register directly into window.IGCSE_QUESTS for app_2.js AND expose UNIFIED_SHAPE_BANK
  global.IGCSE_QUESTS = Array.isArray(global.IGCSE_QUESTS) ? global.IGCSE_QUESTS : [];
  global.IGCSE_QUESTS.push(...UNIFIED_SHAPE_BANK);
  global.UNIFIED_SHAPE_BANK = UNIFIED_SHAPE_BANK;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { UNIFIED_SHAPE_BANK };
  }
})(typeof window !== 'undefined' ? window : globalThis);