/**
 * UNIFIED MATHEMATICS QUESTION BANK — ALGEBRA, SEQUENCES & GRAPHS (YEAR 4 – IGCSE GRADE 9)
 * =========================================================================================
 * Complete Audited High-Variety Edition (53 Objectives • Year 4 through IGCSE Grade 9)
 * Combines Year 4–9 Algebra, Patterns, Coordinates, Equations & Sequences with all 25
 * IGCSE Grade 1–9 Algebra objectives, SVG helpers, and algebraic/numeric answer evaluation.
 * Compatible with app_2.js (window.IGCSE_QUESTS) & cross-year `years: [...]` filtering.
 */

(function (global) {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. SELF-CONTAINED MATH, ANTI-REPEAT SHUFFLE, SVG & PARSER HELPERS
  // ---------------------------------------------------------------------------
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const commaNum = (n) => {
    const parts = String(n).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  };
  const roundTo = (n, dp) => Number(n.toFixed(dp));

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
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

  function fmtSign(n) {
    return n >= 0 ? `+ ${n}` : `− ${Math.abs(n)}`;
  }

  function fmtConst(n) {
    if (n === 0) return '';
    return n > 0 ? ` + ${n}` : ` − ${Math.abs(n)}`;
  }

  function fmtLinearTerm(coef, variable = 'x', isFirst = false) {
    const absC = Math.abs(coef);
    const body = absC === 1 ? variable : `${absC}${variable}`;
    if (isFirst) return coef < 0 ? `−${body}` : body;
    return coef < 0 ? `− ${body}` : `+ ${body}`;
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
  // 2. INLINE SVG VISUAL HELPERS
  // ---------------------------------------------------------------------------
  function svgFirstQuadrantPoint(x, y, label = 'A') {
    const ox = 36, oy = 148, step = 18;
    let grid = '';
    for (let i = 0; i <= 7; i++) {
      const gx = ox + i * step;
      const gy = oy - i * step;
      grid += `<line x1="${gx}" y1="${oy - 7 * step}" x2="${gx}" y2="${oy}" stroke="#e2e8f0" stroke-width="1"/>`;
      grid += `<line x1="${ox}" y1="${gy}" x2="${ox + 7 * step}" y2="${gy}" stroke="#e2e8f0" stroke-width="1"/>`;
      if (i > 0) {
        grid += `<text x="${gx}" y="${oy + 13}" font-size="9.5" fill="#475569" text-anchor="middle">${i}</text>`;
        grid += `<text x="${ox - 10}" y="${gy + 3}" font-size="9.5" fill="#475569" text-anchor="end">${i}</text>`;
      }
    }
    const px = ox + x * step;
    const py = oy - y * step;
    return `<svg viewBox="0 0 190 170" class="mx-auto h-40 w-full max-w-[220px] rounded-xl bg-white p-1.5 ring-1 ring-slate-200">
      ${grid}
      <line x1="${ox}" y1="${oy}" x2="${ox + 7 * step + 8}" y2="${oy}" stroke="#334155" stroke-width="1.8"/>
      <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - 7 * step - 8}" stroke="#334155" stroke-width="1.8"/>
      <text x="${ox - 8}" y="${oy + 12}" font-size="9.5" fill="#475569">0</text>
      <circle cx="${px}" cy="${py}" r="4.5" fill="#e11d48"/>
      <text x="${px + 7}" y="${py - 5}" font-size="11" font-weight="800" fill="#0f172a">${label}</text>
    </svg>`;
  }

  function svgCartesianLine(x1, y1, x2, y2) {
    const minY = Math.min(0, y1, y2) - 1;
    const maxY = Math.max(2, y1, y2) + 1;
    const maxX = Math.max(6, x1, x2) + 1;
    const ox = 34;
    const plotW = 200;
    const plotH = 128;
    const sx = plotW / maxX;
    const sy = plotH / (maxY - minY);
    const toX = (x) => ox + x * sx;
    const toY = (y) => 18 + (maxY - y) * sy;
    const px1 = toX(x1), py1 = toY(y1);
    const px2 = toX(x2), py2 = toY(y2);
    const yAxisZero = toY(0);
    return `<svg viewBox="0 0 260 165" class="mx-auto h-40 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <line x1="${ox}" y1="12" x2="${ox}" y2="152" stroke="#64748b" stroke-width="1.8"/>
      <line x1="20" y1="${yAxisZero.toFixed(1)}" x2="245" y2="${yAxisZero.toFixed(1)}" stroke="#64748b" stroke-width="1.8"/>
      <line x1="${px1.toFixed(1)}" y1="${py1.toFixed(1)}" x2="${px2.toFixed(1)}" y2="${py2.toFixed(1)}" stroke="#4f46e5" stroke-width="2.8"/>
      <line x1="${px1.toFixed(1)}" y1="${py1.toFixed(1)}" x2="${px2.toFixed(1)}" y2="${py1.toFixed(1)}" stroke="#0d9488" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="${px2.toFixed(1)}" y1="${py1.toFixed(1)}" x2="${px2.toFixed(1)}" y2="${py2.toFixed(1)}" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4 3"/>
      <circle cx="${px1.toFixed(1)}" cy="${py1.toFixed(1)}" r="4" fill="#0f172a"/>
      <circle cx="${px2.toFixed(1)}" cy="${py2.toFixed(1)}" r="4" fill="#0f172a"/>
      <text x="${(px1 - 6).toFixed(1)}" y="${(py1 < py2 ? py1 - 6 : py1 + 14).toFixed(1)}" font-size="10.5" font-weight="800" fill="#0f172a">(${x1},${y1})</text>
      <text x="${Math.min(216, px2 + 5).toFixed(1)}" y="${(py2 < py1 ? py2 - 4 : py2 + 13).toFixed(1)}" font-size="10.5" font-weight="800" fill="#0f172a">(${x2},${y2})</text>
    </svg>`;
  }

  function svgParabola(label) {
    return `<svg viewBox="0 0 240 150" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <line x1="20" y1="115" x2="220" y2="115" stroke="#94a3b8" stroke-width="1.5"/>
      <line x1="120" y1="15" x2="120" y2="135" stroke="#94a3b8" stroke-width="1.5"/>
      <path d="M 55 25 Q 120 145 185 25" fill="none" stroke="#4f46e5" stroke-width="2.5"/>
      <circle cx="120" cy="85" r="4.5" fill="#e11d48"/>
      <text x="120" y="145" font-size="11" font-weight="800" fill="#0f172a" text-anchor="middle">${label}</text>
    </svg>`;
  }

  function svgLinearGraph(m, c) {
    const ox = 120, oy = 80, s = 12;
    const x1 = -7, x2 = 7;
    const y1 = Math.max(-6, Math.min(6, m * x1 + c));
    const y2 = Math.max(-6, Math.min(6, m * x2 + c));
    return `<svg viewBox="0 0 240 160" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <line x1="15" y1="${oy}" x2="225" y2="${oy}" stroke="#94a3b8" stroke-width="1.5"/>
      <line x1="${ox}" y1="10" x2="${ox}" y2="150" stroke="#94a3b8" stroke-width="1.5"/>
      <line x1="${ox + x1 * s}" y1="${oy - y1 * s}" x2="${ox + x2 * s}" y2="${oy - y2 * s}" stroke="#0d9488" stroke-width="2.5"/>
    </svg>`;
  }

  if (typeof global.svgParabola !== 'function') global.svgParabola = svgParabola;
  if (typeof global.svgLinearGraph !== 'function') global.svgLinearGraph = svgLinearGraph;

  // ---------------------------------------------------------------------------
  // 3. UNIVERSAL ALGEBRAIC & NUMERICAL ANSWER EVALUATOR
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
      .replace(/(?:%|°|cm[²³23]?|mm[²³23]?|m\/s|km\/h|km|m|g|kg|miles|minutes|pairs|people|pupils)$/i, '');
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

  function evaluateAlgebraAnswer(userRaw, expectedRaw, tol = 1e-4) {
    const expList = Array.isArray(expectedRaw) ? expectedRaw : [expectedRaw];
    const uStr = String(userRaw ?? '').trim().toLowerCase()
      .replace(/\s+/g, '')
      .replace(/−|–|—/g, '-')
      .replace(/\*/g, '');
    if (!uStr) return false;

    for (const exp of expList) {
      const eStr = String(exp ?? '').trim().toLowerCase()
        .replace(/\s+/g, '')
        .replace(/−|–|—/g, '-')
        .replace(/\*/g, '');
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
  // 4. UNIFIED ALGEBRA QUESTION BANK (53 OBJECTIVES: YEAR 4 – IGCSE GRADE 9)
  // ---------------------------------------------------------------------------
  const UNIFIED_ALGEBRA_BANK = [
    // ==================== YEAR 4 ====================
    {
      id: 'y4-alg-missing-numbers',
      domain: 'Algebra',
      year: 4,
      years: [4, 5],
      gradeNum: 1,
      gradeLabel: 'Year 4',
      unit: 'Year 4 • Pre-Algebra & Number Sentences',
      topic: 'Missing-Number Sentences & Balancing Equations',
      tier: 'foundation',
      title: 'Missing-Number Sentences & Balancing Equations',
      syllabus: 'Solve missing-number addition, subtraction, multiplication, and balanced equals-sign puzzles using inverse operations.',
      generate() {
        const mode = pickMode(this, ['missing_add', 'missing_mul', 'balance_scale']);
        if (mode === 'missing_add') {
          const box = randInt(14, 48), a = randInt(15, 45);
          const total = box + a;
          return {
            mode: 'free',
            prompt: `Find the missing number <strong>□</strong>: <strong>□ + ${a} = ${total}</strong>`,
            expected: [String(box)],
            displayAnswer: String(box),
            formatHint: 'Enter a whole number.',
            hint: `Use the inverse of adding ${a}: subtract ${a} from ${total}.`,
            solution: `□ = ${total} − ${a} = <strong>${box}</strong>.`
          };
        }
        if (mode === 'missing_mul') {
          const f = randInt(4, 12), box = randInt(3, 12);
          const prod = f * box;
          return {
            mode: 'free',
            prompt: `Find the missing number <strong>□</strong>: <strong>${f} × □ = ${prod}</strong>`,
            expected: [String(box)],
            displayAnswer: String(box),
            formatHint: 'Enter a whole number.',
            hint: `Use the inverse of multiplying by ${f}: divide ${prod} by ${f}.`,
            solution: `□ = ${prod} ÷ ${f} = <strong>${box}</strong>.`
          };
        }
        const a = randInt(12, 35), b = randInt(11, 28), c = randInt(8, a + b - 6);
        const box = a + b - c;
        return {
          mode: 'free',
          prompt: `Make both sides balance. Find <strong>□</strong>: <strong>${a} + ${b} = ${c} + □</strong>`,
          expected: [String(box)],
          displayAnswer: String(box),
          formatHint: 'Enter a whole number.',
          hint: `First work out the left side (${a} + ${b} = ${a + b}), then subtract ${c}.`,
          solution: `${a} + ${b} = ${a + b}; ${a + b} − ${c} = <strong>${box}</strong>.`
        };
      }
    },
    {
      id: 'y4-alg-patterns-rules',
      domain: 'Algebra',
      year: 4,
      years: [4, 5],
      gradeNum: 1,
      gradeLabel: 'Year 4',
      unit: 'Year 4 • Pre-Algebra & Number Sentences',
      topic: 'Number Patterns & 1-Step Function Machines',
      tier: 'foundation',
      title: 'Number Patterns & 1-Step Function Machines',
      syllabus: 'Identify constant step rules in sequences and find inputs/outputs of 1-step function machines.',
      generate() {
        const mode = pickMode(this, ['next_term', 'machine_out', 'machine_in']);
        if (mode === 'next_term') {
          const step = pickFresh(this, 'y4_step', [4, 6, 7, 8, 9, 11, 12, 25]);
          const start = randInt(3, 22);
          const seq = [0, 1, 2, 3].map((i) => start + i * step);
          const ans = start + 4 * step;
          return {
            mode: 'free',
            prompt: `Find the <strong>next number</strong> in the pattern: <strong>${seq.join(', ')}, ___</strong>`,
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `Each term increases by ${step}. Add ${step} to ${seq[3]}.`,
            solution: `${seq[3]} + ${step} = <strong>${ans}</strong>.`
          };
        }
        const ruleOp = pick(['×', '+']);
        const k = ruleOp === '×' ? randInt(3, 9) : randInt(7, 25);
        const inp = randInt(4, 12);
        const out = ruleOp === '×' ? inp * k : inp + k;
        if (mode === 'machine_out') {
          return {
            mode: 'free',
            prompt: `A 1-step function machine has the rule <strong>${ruleOp} ${k}</strong>. If the input is <strong>${inp}</strong>, what is the output?`,
            expected: [String(out)],
            displayAnswer: String(out),
            formatHint: 'Enter a whole number.',
            hint: `Apply "${ruleOp} ${k}" to ${inp}.`,
            solution: `${inp} ${ruleOp} ${k} = <strong>${out}</strong>.`
          };
        }
        return {
          mode: 'free',
          prompt: `A 1-step function machine has the rule <strong>${ruleOp} ${k}</strong>. If the output is <strong>${out}</strong>, what was the <strong>input</strong>?`,
          expected: [String(inp)],
          displayAnswer: String(inp),
          formatHint: 'Enter a whole number.',
          hint: `Work backwards using the inverse (${ruleOp === '×' ? '÷' : '−'} ${k}).`,
          solution: `${out} ${ruleOp === '×' ? '÷' : '−'} ${k} = <strong>${inp}</strong>.`
        };
      }
    },
    {
      id: 'y4-alg-coordinates-q1',
      domain: 'Algebra',
      year: 4,
      years: [4, 5],
      gradeNum: 1,
      gradeLabel: 'Year 4',
      unit: 'Year 4 • Coordinates in the First Quadrant',
      topic: 'First-Quadrant Coordinates & Translations',
      tier: 'foundation',
      title: 'First-Quadrant Coordinates & Translations',
      syllabus: 'Read coordinates (x, y) in the first quadrant and find new coordinates after translations.',
      generate() {
        const mode = pickMode(this, ['read_pt', 'translate_q1']);
        if (mode === 'read_pt') {
          const x = randInt(1, 6);
          let y = randInt(1, 6);
          while (y === x) y = randInt(1, 6);
          const ans = `(${x}, ${y})`;
          const mc = makeMC(ans, [`(${y}, ${x})`, `(${x + 1}, ${y})`, `(${x}, ${Math.max(0, y - 1)})`]);
          return {
            mode: 'mc',
            visual: svgFirstQuadrantPoint(x, y, 'P'),
            prompt: 'What are the coordinates of point <strong>P</strong> on the grid?',
            ...mc,
            displayAnswer: ans,
            hint: 'Read along the horizontal x-axis first, then up the vertical y-axis.',
            solution: `Point P is ${x} across and ${y} up ⇒ <strong>${ans}</strong>.`
          };
        }
        const x = randInt(1, 5), y = randInt(1, 5);
        const right = randInt(1, 4);
        let up = randInt(1, 4);
        while (up === right) up = randInt(1, 4);
        const nx = x + right, ny = y + up;
        const ans = `(${nx}, ${ny})`;
        const candidates = [
          `(${x + up}, ${y + right})`,
          `(${ny}, ${nx})`,
          `(${Math.max(0, x - right)}, ${ny})`,
          `(${nx + 1}, ${ny})`
        ].filter((d, i, arr) => d !== ans && arr.indexOf(d) === i);
        const mc = makeMC(ans, candidates.slice(0, 3));
        return {
          mode: 'mc',
          prompt: `Point A is at <strong>(${x}, ${y})</strong>. It is translated <strong>${right} right</strong> and <strong>${up} up</strong>. What are its new coordinates?`,
          ...mc,
          displayAnswer: ans,
          hint: `Add ${right} to the x-coordinate and add ${up} to the y-coordinate.`,
          solution: `(${x} + ${right}, ${y} + ${up}) = <strong>${ans}</strong>.`
        };
      }
    },

    // ==================== YEAR 5 ====================
    {
      id: 'y5-alg-sequences-rules',
      domain: 'Algebra',
      year: 5,
      years: [5, 6],
      gradeNum: 1,
      gradeLabel: 'Year 5',
      unit: 'Year 5 • Patterns & Early Algebra',
      topic: 'Linear Sequences, Missing Terms & Counting Back',
      tier: 'foundation',
      title: 'Linear Sequences, Missing Terms & Descending Patterns',
      syllabus: 'Find missing terms in ascending and descending linear sequences, including steps passing through zero.',
      generate() {
        const mode = pickMode(this, ['missing_mid', 'descending_neg', 'rule_word']);
        if (mode === 'missing_mid') {
          const step = randInt(4, 12), start = randInt(5, 25);
          const t1 = start, t2 = start + step, t3 = start + 2 * step, t4 = start + 3 * step;
          return {
            mode: 'free',
            prompt: `Find the missing term in this linear sequence: <strong>${t1}, ${t2}, ___, ${t4}</strong>`,
            expected: [String(t3)],
            displayAnswer: String(t3),
            formatHint: 'Enter a whole number.',
            hint: `The step between terms is +${step}. Add ${step} to ${t2}.`,
            solution: `${t2} + ${step} = <strong>${t3}</strong>.`
          };
        }
        if (mode === 'descending_neg') {
          const step = randInt(3, 8);
          const start = step + randInt(1, step - 1);
          const seq = [start, start - step, start - 2 * step];
          const ans = start - 3 * step;
          return {
            mode: 'free',
            prompt: `Continue this sequence: <strong>${seq.join(', ')}, ___</strong>`,
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter an integer (include − if negative).',
            hint: `Each term decreases by ${step}. Subtract ${step} from ${seq[2]}.`,
            solution: `${seq[2]} − ${step} = <strong>${ans}</strong>.`
          };
        }
        const n = randInt(5, 9), step = randInt(3, 7), start = randInt(2, 10);
        const t = [0, 1, 2, 3].map((i) => start + i * step);
        const ans = start + (n - 1) * step;
        return {
          mode: 'free',
          prompt: `A sequence starts <strong>${t.join(', ')}, ...</strong> What is the <strong>${n}th term</strong>?`,
          expected: [String(ans)],
          displayAnswer: String(ans),
          formatHint: 'Enter a whole number.',
          hint: `The sequence goes up by ${step} each time. Count on ${n - 4} more steps from ${t[3]}.`,
          solution: `${t[3]} + (${n - 4} × ${step}) = <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'y5-alg-simple-expressions',
      domain: 'Algebra',
      year: 5,
      years: [5, 6],
      gradeNum: 1,
      gradeLabel: 'Year 5',
      unit: 'Year 5 • Patterns & Early Algebra',
      topic: 'Writing Expressions & Simple Substitution',
      tier: 'foundation',
      title: 'Writing Simple Expressions & Single-Variable Substitution',
      syllabus: 'Write algebraic expressions for word statements and substitute positive whole numbers into 1- and 2-step expressions.',
      generate() {
        const mode = pickMode(this, ['word_to_alg', 'sub_one', 'perimeter_formula']);
        if (mode === 'word_to_alg') {
          const k = randInt(3, 9);
          const variant = pick(['more', 'less', 'times']);
          if (variant === 'more') {
            const ans = `n + ${k}`;
            const mc = makeMC(ans, [`${k}n`, `n − ${k}`, `n ÷ ${k}`]);
            return {
              mode: 'mc',
              prompt: `Which expression means <strong>"${k} more than n"</strong>?`,
              ...mc,
              displayAnswer: ans,
              hint: '"More than" means addition.',
              solution: `${k} more than n is written as <strong>${ans}</strong>.`
            };
          }
          if (variant === 'less') {
            const ans = `n − ${k}`;
            const mc = makeMC(ans, [`${k} − n`, `n + ${k}`, `${k}n`]);
            return {
              mode: 'mc',
              prompt: `Which expression means <strong>"${k} less than n"</strong>?`,
              ...mc,
              displayAnswer: ans,
              hint: `Start with n and subtract ${k}.`,
              solution: `${k} less than n is written as <strong>${ans}</strong>.`
            };
          }
          const ans = `${k}n`;
          const mc = makeMC(ans, [`n + ${k}`, `n − ${k}`, `n/${k}`]);
          return {
            mode: 'mc',
            prompt: `Which expression means <strong>"n multiplied by ${k}"</strong>?`,
            ...mc,
            displayAnswer: ans,
            hint: 'In algebra, multiplication is written without the × sign, with the number first.',
            solution: `n × ${k} is written as <strong>${ans}</strong>.`
          };
        }
        if (mode === 'perimeter_formula') {
          const sides = pickFresh(this, 'y5_poly_s', [
            { name: 'regular pentagon', n: 5 },
            { name: 'regular hexagon', n: 6 },
            { name: 'regular octagon', n: 8 },
            { name: 'square', n: 4 }
          ]);
          const s = randInt(4, 14);
          const ans = sides.n * s;
          return {
            mode: 'free',
            prompt: `The perimeter of a ${sides.name} is given by <strong>P = ${sides.n}s</strong>. Find <strong>P</strong> when <strong>s = ${s} cm</strong>.`,
            expected: [String(ans)],
            displayAnswer: `${ans} cm`,
            formatHint: 'Enter a whole number in cm.',
            hint: `Multiply ${sides.n} by ${s}.`,
            solution: `P = ${sides.n} × ${s} = <strong>${ans} cm</strong>.`
          };
        }
        const m = randInt(2, 6), c = randInt(2, 12), n = randInt(3, 10);
        const isSub = Math.random() < 0.5 && m * n > c;
        const ans = isSub ? m * n - c : m * n + c;
        return {
          mode: 'free',
          prompt: `Find the value of <strong>${m}n ${isSub ? '−' : '+'} ${c}</strong> when <strong>n = ${n}</strong>.`,
          expected: [String(ans)],
          displayAnswer: String(ans),
          formatHint: 'Enter a whole number.',
          hint: `First calculate ${m} × ${n} = ${m * n}, then ${isSub ? 'subtract' : 'add'} ${c}.`,
          solution: `${m}(${n}) ${isSub ? '−' : '+'} ${c} = ${m * n} ${isSub ? '−' : '+'} ${c} = <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'y5-alg-bar-model-equations',
      domain: 'Algebra',
      year: 5,
      years: [5, 6],
      gradeNum: 2,
      gradeLabel: 'Year 5',
      unit: 'Year 5 • Patterns & Early Algebra',
      topic: 'Bar-Model & Word-Problem Equations',
      tier: 'foundation',
      title: 'Bar-Model & Think-of-a-Number Equations',
      syllabus: 'Solve 1- and 2-step equations arising from bar models and "think of a number" problems.',
      generate() {
        const mode = pickMode(this, ['think_num', 'bar_sum', 'equal_bars']);
        if (mode === 'think_num') {
          const x = randInt(4, 15), m = randInt(2, 5), c = randInt(3, 12);
          const res = m * x + c;
          return {
            mode: 'free',
            prompt: `Maya thinks of a number, multiplies it by <strong>${m}</strong>, and adds <strong>${c}</strong>. Her answer is <strong>${res}</strong>. What number did she start with?`,
            expected: [String(x)],
            displayAnswer: String(x),
            formatHint: 'Enter a whole number.',
            hint: `Work backwards: subtract ${c} from ${res}, then divide by ${m}.`,
            solution: `(${res} − ${c}) ÷ ${m} = ${res - c} ÷ ${m} = <strong>${x}</strong>.`
          };
        }
        if (mode === 'bar_sum') {
          const x = randInt(5, 16), k = randInt(3, 5), extra = randInt(4, 14);
          const total = k * x + extra;
          return {
            mode: 'free',
            prompt: `A bar of total length <strong>${total}</strong> is split into <strong>${k} equal parts of length x</strong> plus a remainder of <strong>${extra}</strong>. Find <strong>x</strong>.`,
            expected: [String(x)],
            displayAnswer: `x = ${x}`,
            formatHint: 'Enter a whole number.',
            hint: `Equation: ${k}x + ${extra} = ${total}. Subtract ${extra}, then divide by ${k}.`,
            solution: `${k}x = ${total - extra} ⇒ x = <strong>${x}</strong>.`
          };
        }
        const a = randInt(4, 12), mult = pick([3, 4, 5]);
        const diff = (mult - 1) * a;
        return {
          mode: 'free',
          prompt: `If <strong>${mult}a = a + ${diff}</strong>, what is the value of <strong>a</strong>?`,
          expected: [String(a)],
          displayAnswer: `a = ${a}`,
          formatHint: 'Enter a whole number.',
          hint: `Remove one "a" from both sides: ${mult - 1}a = ${diff}.`,
          solution: `${mult - 1}a = ${diff} ⇒ a = ${diff} ÷ ${mult - 1} = <strong>${a}</strong>.`
        };
      }
    },

    // ==================== YEAR 6 ====================
    {
      id: 'y6-alg-function-machines',
      domain: 'Algebra',
      year: 6,
      years: [6, 7],
      gradeNum: 2,
      gradeLabel: 'Year 6',
      unit: 'Year 6 • Algebra Foundations',
      topic: '2-Step Function Machines & Algebraic Expressions',
      tier: 'foundation',
      title: '2-Step Function Machines & Algebraic Expressions',
      syllabus: 'Find outputs, inverse inputs, and algebraic rules for 2-step function machines.',
      generate() {
        const m = randInt(2, 6);
        let c = randInt(3, 15);
        while (c === m) c = randInt(3, 15);
        const x = randInt(4, 12);
        const y = m * x + c;
        const mode = pickMode(this, ['forward', 'reverse', 'symbolic']);
        const reverse = mode === 'reverse';
        const symbolic = mode === 'symbolic';

        const machineSvg = `
          <svg viewBox="0 0 360 102" class="h-auto w-full max-w-[360px]">
            <text x="38" y="16" fill="#0369a1" font-size="10.5" font-weight="900" text-anchor="middle">INPUT</text>
            <rect x="8" y="24" width="60" height="52" rx="12" fill="#0369a1" stroke="#0284c7" stroke-width="2"/>
            <text x="38" y="56" fill="#ffffff" font-size="18" font-weight="900" text-anchor="middle">${symbolic ? 'n' : reverse ? '?' : x}</text>
            <line x1="68" y1="50" x2="94" y2="50" stroke="#64748b" stroke-width="2.5"/>
            <polygon points="90,44 98,50 90,56" fill="#64748b"/>
            <text x="135" y="16" fill="#0f766e" font-size="10" font-weight="900" text-anchor="middle">STEP 1</text>
            <rect x="98" y="22" width="74" height="56" rx="12" fill="#0f766e" stroke="#14b8a6" stroke-width="2"/>
            <text x="135" y="56" fill="#ffffff" font-size="18" font-weight="900" text-anchor="middle">× ${m}</text>
            <line x1="172" y1="50" x2="198" y2="50" stroke="#64748b" stroke-width="2.5"/>
            <polygon points="194,44 202,50 194,56" fill="#64748b"/>
            <text x="239" y="16" fill="#b45309" font-size="10" font-weight="900" text-anchor="middle">STEP 2</text>
            <rect x="202" y="22" width="74" height="56" rx="12" fill="#b45309" stroke="#f59e0b" stroke-width="2"/>
            <text x="239" y="56" fill="#ffffff" font-size="18" font-weight="900" text-anchor="middle">+ ${c}</text>
            <line x1="276" y1="50" x2="300" y2="50" stroke="#64748b" stroke-width="2.5"/>
            <polygon points="296,44 304,50 296,56" fill="#64748b"/>
            <text x="328" y="16" fill="#1d4ed8" font-size="10.5" font-weight="900" text-anchor="middle">OUTPUT</text>
            <rect x="304" y="24" width="48" height="52" rx="12" fill="#1e3a8a" stroke="#3b82f6" stroke-width="2"/>
            <text x="328" y="56" fill="#fde047" font-size="18" font-weight="900" text-anchor="middle">${reverse ? y : '?'}</text>
          </svg>
        `;

        if (mode === 'forward') {
          return {
            mode: 'free',
            visual: machineSvg,
            prompt: `The input to the 2-step function machine is <b>${x}</b>. What is the output?`,
            expected: [String(y)],
            displayAnswer: String(y),
            formatHint: 'Enter a whole number.',
            hint: `Start with ${x}, multiply by ${m}, then add ${c}.`,
            solution: `${x} × ${m} = ${x * m} → ${x * m} + ${c} = <b>${y}</b>.`
          };
        }
        if (mode === 'reverse') {
          return {
            mode: 'free',
            visual: machineSvg,
            prompt: `The output of the 2-step function machine is <b>${y}</b>. Work backwards using inverse operations to find the <b>input</b>.`,
            expected: [String(x)],
            displayAnswer: String(x),
            formatHint: 'Enter a whole number.',
            hint: `Subtract ${c} first, then divide by ${m}.`,
            solution: `${y} − ${c} = ${y - c} → ${y - c} ÷ ${m} = <b>${x}</b>.`
          };
        }
        const ans = `${m}n + ${c}`;
        const mc = makeMC(ans, [`${c}n + ${m}`, `${m}(n + ${c})`, `n + ${m + c}`]);
        return {
          mode: 'mc',
          visual: machineSvg,
          prompt: `When the input to the machine is <b>n</b>, which algebraic expression represents the <b>output</b>?`,
          ...mc,
          displayAnswer: ans,
          hint: `First multiply n by ${m} (${m}n), then add ${c}.`,
          solution: `n × ${m} + ${c} = <b>${ans}</b>.`
        };
      }
    },
    {
      id: 'y6-alg-substitution',
      domain: 'Algebra',
      year: 6,
      years: [6, 7],
      gradeNum: 2,
      gradeLabel: 'Year 6',
      unit: 'Year 6 • Algebra Foundations',
      topic: 'Substitution & Simple Formulae',
      tier: 'foundation',
      title: 'Substitution into Two-Variable Expressions & Formulae',
      syllabus: 'Substitute positive values into two-variable expressions and real-world linear formulae.',
      generate() {
        const mode = pickMode(this, ['two_var_add', 'two_var_sub', 'taxi_formula']);
        const a = randInt(3, 9);
        const b = randInt(2, 7);
        if (mode === 'two_var_add') {
          const c1 = randInt(2, 5), c2 = randInt(2, 4);
          const ans = c1 * a + c2 * b;
          return {
            mode: 'free',
            prompt: `If <b>a = ${a}</b> and <b>b = ${b}</b>, find the value of <b>${c1}a + ${c2}b</b>.`,
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `Work out (${c1} × ${a}) + (${c2} × ${b}).`,
            solution: `(${c1} × ${a}) + (${c2} × ${b}) = ${c1 * a} + ${c2 * b} = <b>${ans}</b>.`
          };
        }
        if (mode === 'two_var_sub') {
          const c1 = randInt(4, 7), c2 = randInt(2, 3);
          const ans = c1 * a - c2 * b;
          return {
            mode: 'free',
            prompt: `When <b>a = ${a}</b> and <b>b = ${b}</b>, calculate <b>${c1}a − ${c2}b</b>.`,
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter an integer.',
            hint: `${c1} × ${a} = ${c1 * a} and ${c2} × ${b} = ${c2 * b}.`,
            solution: `${c1 * a} − ${c2 * b} = <b>${ans}</b>.`
          };
        }
        const fixed = pick([3, 4, 5]), rate = pick([2, 3]), miles = randInt(4, 11);
        const cost = fixed + rate * miles;
        return {
          mode: 'free',
          prompt: `The cost <b>C</b> (in £) of a taxi ride of <b>m</b> miles is given by <b>C = ${fixed} + ${rate}m</b>. How much does a <b>${miles}-mile</b> ride cost?`,
          expected: [String(cost)],
          displayAnswer: `£${cost}`,
          formatHint: 'Enter a whole number (in £).',
          hint: `Calculate ${rate} × ${miles}, then add ${fixed}.`,
          solution: `C = ${fixed} + (${rate} × ${miles}) = <b>£${cost}</b>.`
        };
      }
    },
    {
      id: 'y6-alg-equations',
      domain: 'Algebra',
      year: 6,
      years: [6, 7],
      gradeNum: 2,
      gradeLabel: 'Year 6',
      unit: 'Year 6 • Algebra Foundations',
      topic: '2-Step Equations & Unknowns on Both Sides',
      tier: 'foundation',
      title: '2-Step Equations (Including Brackets & Both Sides)',
      syllabus: 'Solve 2-step equations, bracket equations, and simple equations with unknowns on both sides.',
      generate() {
        const mode = pickMode(this, ['two_step', 'bracket', 'both_sides']);
        if (mode === 'two_step') {
          const x = randInt(3, 14), m = randInt(2, 6), c = randInt(4, 18);
          const rhs = m * x + c;
          return {
            mode: 'free',
            prompt: `Solve for <b>x</b>: <b>${m}x + ${c} = ${rhs}</b>`,
            expected: [String(x)],
            displayAnswer: `x = ${x}`,
            formatHint: 'Enter the value of x.',
            hint: `Subtract ${c} from both sides, then divide by ${m}.`,
            solution: `${m}x = ${rhs - c} → x = <b>${x}</b>.`
          };
        }
        if (mode === 'bracket') {
          const x = randInt(3, 11), c = randInt(2, 8), m = randInt(2, 5);
          const rhs = m * (x + c);
          return {
            mode: 'free',
            prompt: `Solve for <b>x</b>: <b>${m}(x + ${c}) = ${rhs}</b>`,
            expected: [String(x)],
            displayAnswer: `x = ${x}`,
            formatHint: 'Enter the value of x.',
            hint: `Divide ${rhs} by ${m} first to get x + ${c} = ${x + c}.`,
            solution: `x + ${c} = ${x + c} → x = <b>${x}</b>.`
          };
        }
        const x = randInt(3, 9), b = randInt(2, 4), diff = randInt(2, 3);
        const a = b + diff, c1 = randInt(2, 14), c2 = c1 + diff * x;
        return {
          mode: 'free',
          prompt: `Solve for <b>y</b>: <b>${a}y + ${c1} = ${b}y + ${c2}</b>`,
          expected: [String(x)],
          displayAnswer: `y = ${x}`,
          formatHint: 'Enter the value of y.',
          hint: `Subtract ${b}y from both sides: ${diff}y + ${c1} = ${c2}.`,
          solution: `${diff}y = ${c2 - c1} → y = <b>${x}</b>.`
        };
      }
    },
    {
      id: 'y6-alg-pairs-of-values',
      domain: 'Algebra',
      year: 6,
      years: [6, 7],
      gradeNum: 2,
      gradeLabel: 'Year 6',
      unit: 'Year 6 • Algebra Foundations',
      topic: 'Pairs of Values & Two-Unknown Puzzles',
      tier: 'foundation',
      title: 'Pairs of Values & Two-Unknown Puzzles',
      syllabus: 'Find pairs of numbers that satisfy an equation with two unknowns and enumerate integer solutions.',
      generate() {
        const mode = pickMode(this, ['given_p', 'count_pairs', 'symbols']);
        if (mode === 'given_p') {
          const p = randInt(2, 6), q = randInt(2, 7), c1 = randInt(2, 4), c2 = randInt(2, 4);
          const total = c1 * p + c2 * q;
          return {
            mode: 'free',
            prompt: `<b>${c1}p + ${c2}q = ${total}</b>. When <b>p = ${p}</b>, what is the value of <b>q</b>?`,
            expected: [String(q)],
            displayAnswer: `q = ${q}`,
            formatHint: 'Enter the value of q.',
            hint: `Subtract ${c1 * p} from ${total}, then divide by ${c2}.`,
            solution: `${c2}q = ${total - c1 * p} → q = <b>${q}</b>.`
          };
        }
        if (mode === 'count_pairs') {
          const k = randInt(4, 7);
          const total = 2 * k + 1;
          return {
            mode: 'free',
            prompt: `<b>x</b> and <b>y</b> are positive whole numbers (> 0) such that <b>2x + y = ${total}</b>. How many different pairs (x, y) satisfy this equation?`,
            expected: [String(k)],
            displayAnswer: `${k} pairs`,
            formatHint: 'Enter a whole number.',
            hint: `Test x = 1, 2, ... up to the largest x where y ≥ 1.`,
            solution: `x can be 1, 2, ..., ${k} → <b>${k} pairs</b>.`
          };
        }
        const star = randInt(4, 9), tri = randInt(3, 8);
        return {
          mode: 'free',
          prompt: `If <b>★ + ▲ = ${star + tri}</b> and <b>★ + ★ + ▲ = ${2 * star + tri}</b>, what is the value of <b>★</b>?`,
          expected: [String(star)],
          displayAnswer: `★ = ${star}`,
          formatHint: 'Enter a whole number.',
          hint: `Replace (★ + ▲) in the second equation with ${star + tri}.`,
          solution: `★ = ${2 * star + tri} − ${star + tri} = <b>${star}</b>.`
        };
      }
    },
    {
      id: 'y6-alg-linear-sequences',
      domain: 'Algebra',
      year: 6,
      years: [6, 7],
      gradeNum: 2,
      gradeLabel: 'Year 6',
      unit: 'Year 6 • Algebra Foundations',
      topic: 'Linear Number Sequences (Finding Later Terms)',
      tier: 'foundation',
      title: 'Linear Number Sequences (Finding Later Terms)',
      syllabus: 'Generate and describe linear number sequences and calculate the 10th or 12th term.',
      generate() {
        const step = randInt(3, 9), start = randInt(2, 15);
        const terms = [0, 1, 2, 3, 4].map((i) => start + i * step);
        const targetN = pick([10, 12]);
        const ans = start + (targetN - 1) * step;
        return {
          mode: 'free',
          prompt: `Here is a linear sequence: <b>${terms.join(', ')}, ...</b> What is the <b>${targetN}th term</b>?`,
          expected: [String(ans)],
          displayAnswer: String(ans),
          formatHint: 'Enter a whole number.',
          hint: `The rule is +${step}. From the 5th term (${terms[4]}), add ${targetN - 5} more jumps of ${step}.`,
          solution: `${terms[4]} + (${targetN - 5} × ${step}) = <b>${ans}</b>.`
        };
      }
    },

    // ==================== YEAR 7 ====================
    {
      id: 'y7-alg-coordinates',
      domain: 'Algebra',
      year: 7,
      years: [6, 7, 8],
      gradeNum: 2,
      gradeLabel: 'Year 7',
      unit: 'Year 7 • Coordinates, Sequences & Equations',
      topic: 'Coordinates & Translations in 4 Quadrants',
      tier: 'core',
      title: 'Coordinates & Translations in 4 Quadrants',
      syllabus: 'Plot and translate points across all four quadrants using positive and negative shifts.',
      generate() {
        const x = randInt(-6, 6) || -3;
        const y = randInt(-6, 6) || 4;
        const dx = randInt(-4, 4) || 2;
        const dy = randInt(-4, 4) || -3;
        const nx = x + dx, ny = y + dy;
        const ans = `(${nx}, ${ny})`;
        const candidates = [
          `(${ny}, ${nx})`,
          `(${x - dx}, ${y - dy})`,
          `(${nx}, ${-ny})`,
          `(${-nx}, ${ny})`
        ].filter((d, i, arr) => d !== ans && arr.indexOf(d) === i);
        const mc = makeMC(ans, candidates.slice(0, 3));
        return {
          mode: 'mc',
          prompt: `Point A is at <b>(${x}, ${y})</b>. It moves <b>${Math.abs(dx)} units ${dx >= 0 ? 'right' : 'left'}</b> and <b>${Math.abs(dy)} units ${dy >= 0 ? 'up' : 'down'}</b>. What are its new coordinates?`,
          ...mc,
          displayAnswer: ans,
          hint: 'Add the horizontal shift to x and vertical shift to y.',
          solution: `(${x} + (${dx}), ${y} + (${dy})) = <b>${ans}</b>.`
        };
      }
    },
    {
      id: 'y7-alg-sequences-nth',
      domain: 'Algebra',
      year: 7,
      years: [7, 8],
      gradeNum: 3,
      gradeLabel: 'Year 7',
      unit: 'Year 7 • Coordinates, Sequences & Equations',
      topic: 'Linear Sequences & nth Term Rules',
      tier: 'core',
      title: 'Linear Sequences & nth Term Rules (Year 7)',
      syllabus: 'Find the nth term rule dn + c of ascending arithmetic sequences.',
      generate() {
        const d = randInt(2, 7), c = pick([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7]);
        const seq = [1, 2, 3, 4].map((n) => d * n + c).join(', ');
        const ans = c > 0 ? `${d}n + ${c}` : `${d}n − ${Math.abs(c)}`;
        const mc = makeMC(ans, [
          `${d}n ${fmtSign(d + c)}`,
          `n + ${d}`,
          `${d + 1}n ${c > 0 ? '+ ' + c : '− ' + Math.abs(c)}`
        ]);
        return {
          mode: 'mc',
          prompt: `Find the <b>nth term rule</b> for the sequence: <b>${seq}, ...</b>`,
          ...mc,
          displayAnswer: ans,
          hint: `Common difference is +${d}, so start with ${d}n and adjust to match the 1st term.`,
          solution: `Difference = +${d}, 0th term = ${c} → <b>${ans}</b>.`
        };
      }
    },
    {
      id: 'y7-alg-expand-simplify',
      domain: 'Algebra',
      year: 7,
      years: [7, 8],
      gradeNum: 3,
      gradeLabel: 'Year 7',
      unit: 'Year 7 • Coordinates, Sequences & Equations',
      topic: 'Collecting Like Terms & Expanding Single Brackets',
      tier: 'core',
      title: 'Expanding Single Brackets & Collecting Like Terms',
      syllabus: 'Expand single brackets and collect resulting like terms.',
      generate() {
        const m = randInt(3, 6), k = randInt(2, 7), extra = randInt(2, 5);
        const ans = `${m + extra}x + ${m * k}`;
        const mc = makeMC(ans, [
          `${m + extra}x + ${k}`,
          `${m * extra}x + ${m * k}`,
          `${m + extra}x + ${m + k}`
        ]);
        return {
          mode: 'mc',
          prompt: `Expand and simplify: <b>${m}(x + ${k}) + ${extra}x</b>`,
          ...mc,
          displayAnswer: ans,
          hint: `Multiply ${m} by both x and ${k}, then collect x terms.`,
          solution: `${m}x + ${m * k} + ${extra}x = <b>${ans}</b>.`
        };
      }
    },
    {
      id: 'y7-alg-solve-linear',
      domain: 'Algebra',
      year: 7,
      years: [7, 8],
      gradeNum: 3,
      gradeLabel: 'Year 7',
      unit: 'Year 7 • Coordinates, Sequences & Equations',
      topic: 'Solving Equations with Brackets & Fractions',
      tier: 'core',
      title: 'Solving Linear Equations with Brackets & Fractions',
      syllabus: 'Solve linear equations involving brackets and fractional terms.',
      generate() {
        const mode = pickMode(this, ['bracket', 'fraction']);
        if (mode === 'bracket') {
          const a = randInt(2, 5), b = randInt(1, 6), x = randInt(2, 9);
          const rhs = a * (x + b);
          return {
            mode: 'free',
            prompt: `Solve for <b>x</b>: <b>${a}(x + ${b}) = ${rhs}</b>`,
            expected: [String(x)],
            displayAnswer: `x = ${x}`,
            formatHint: 'Enter the value of x.',
            hint: `Divide both sides by ${a}, then subtract ${b}.`,
            solution: `x + ${b} = ${x + b} → x = <b>${x}</b>.`
          };
        }
        const d = randInt(2, 6), k = randInt(1, 8), rhs = randInt(4, 12);
        const x = (rhs - k) * d;
        return {
          mode: 'free',
          prompt: `Solve for <b>x</b>: <b>x/${d} + ${k} = ${rhs}</b>`,
          expected: [String(x)],
          displayAnswer: `x = ${x}`,
          formatHint: 'Enter the value of x.',
          hint: `Subtract ${k} first, then multiply by ${d}.`,
          solution: `x/${d} = ${rhs - k} → x = <b>${x}</b>.`
        };
      }
    },

    // ==================== YEAR 8 ====================
    {
      id: 'y8-alg-nth-term-justify',
      domain: 'Algebra',
      year: 8,
      years: [8, 9],
      gradeNum: 3,
      gradeLabel: 'Year 8',
      unit: 'Year 8 • Algebraic Manipulation & Graphs',
      topic: 'Justifying Terms in Linear Sequences',
      tier: 'core',
      title: 'Justifying Whether a Value Belongs to a Sequence',
      syllabus: 'Test whether a given number is a term in a linear sequence by solving dn + c = T for integer n.',
      generate() {
        const d = randInt(3, 8), c = randInt(-4, 7), k = randInt(12, 22);
        const testVal = k * d + c + 1;
        const rule = `${d}n ${c >= 0 ? '+ ' + c : '− ' + Math.abs(c)}`;
        const ans = `No, solving ${rule} = ${testVal} gives a non-integer n`;
        const mc = makeMC(ans, [
          `Yes, because ${testVal} is larger than the 4th term`,
          `Yes, it is the ${k}th term in the sequence`,
          `No, because all terms in the sequence must be even`
        ]);
        return {
          mode: 'mc',
          prompt: `A sequence has nth term <b>${rule}</b>. Is <b>${testVal}</b> a term in this sequence?`,
          ...mc,
          displayAnswer: ans,
          hint: `Solve ${rule} = ${testVal} and check whether n is a whole number.`,
          solution: `n = ${roundTo((testVal - c) / d, 2)}, which is not an integer → <b>${ans}</b>.`
        };
      }
    },
    {
      id: 'y8-alg-simplify-terms',
      domain: 'Algebra',
      year: 8,
      years: [8, 9],
      gradeNum: 4,
      gradeLabel: 'Year 8',
      unit: 'Year 8 • Algebraic Manipulation & Graphs',
      topic: 'Multiplying, Dividing & Expanding Algebraic Terms',
      tier: 'core',
      title: 'Multiplying, Dividing & Expanding Negative Brackets',
      syllabus: 'Multiply and divide algebraic terms using index laws and expand negative brackets.',
      generate() {
        const mode = pickMode(this, ['mul', 'div', 'neg_bracket']);
        if (mode === 'mul') {
          const a = randInt(3, 6), b = randInt(2, 5);
          const ans = `${a * b}x³y`;
          const mc = makeMC(ans, [`${a + b}x³y`, `${a * b}x²y`, `${a * b}x³y²`]);
          return {
            mode: 'mc',
            prompt: `Simplify: <b>${a}x² × ${b}xy</b>`,
            ...mc,
            displayAnswer: ans,
            hint: 'Multiply coefficients and add powers of like bases.',
            solution: `(${a} × ${b})x²⁺¹y = <b>${ans}</b>.`
          };
        }
        if (mode === 'div') {
          const q = randInt(3, 7), d = randInt(2, 5);
          const ans = `${q}x³`;
          const mc = makeMC(ans, [`${q * d}x³`, `${q}x⁷`, `${q}x²`]);
          return {
            mode: 'mc',
            prompt: `Simplify: <b>${q * d}x⁵ ÷ ${d}x²</b>`,
            ...mc,
            displayAnswer: ans,
            hint: 'Divide coefficients and subtract indices.',
            solution: `(${q * d} ÷ ${d})x⁵⁻² = <b>${ans}</b>.`
          };
        }
        const a = randInt(2, 4), b = randInt(2, 3), c = randInt(2, 5);
        const lead = a * b + randInt(2, 6);
        const ans = `${lead - a * b}x + ${a * c}`;
        const mc = makeMC(ans, [
          `${lead - a * b}x − ${a * c}`,
          `${lead - a * b}x − ${c}`,
          `${lead + a * b}x + ${a * c}`
        ]);
        return {
          mode: 'mc',
          prompt: `Expand and simplify: <b>${lead}x − ${a}(${b}x − ${c})</b>`,
          ...mc,
          displayAnswer: ans,
          hint: `Multiplying −${a} by −${c} gives +${a * c}.`,
          solution: `${lead}x − ${a * b}x + ${a * c} = <b>${ans}</b>.`
        };
      }
    },
    {
      id: 'y8-alg-factorising-hcf',
      domain: 'Algebra',
      year: 8,
      years: [8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Year 8',
      unit: 'Year 8 • Algebraic Manipulation & Graphs',
      topic: 'Factorising Expressions by HCF',
      tier: 'core',
      title: 'Factorising Expressions by Highest Common Factor',
      syllabus: 'Factorise algebraic expressions completely by extracting the numeric and variable HCF.',
      generate() {
        const hcf = randInt(3, 7), a = randInt(2, 5);
        const b = pick([1, 3, 5, 7].filter((x) => gcd(x, a) === 1));
        const ans = `${hcf}x(${a}x + ${b})`;
        const mc = makeMC(ans, [
          `${hcf}(${a}x² + ${b}x)`,
          `x(${hcf * a}x + ${hcf * b})`,
          `${hcf}x(${a}x + ${hcf * b})`
        ]);
        return {
          mode: 'mc',
          prompt: `Factorise completely: <b>${hcf * a}x² + ${hcf * b}x</b>`,
          ...mc,
          displayAnswer: ans,
          hint: `Factor out the HCF of both numbers (${hcf}) and variables (x).`,
          solution: `HCF = ${hcf}x → <b>${ans}</b>.`
        };
      }
    },
    {
      id: 'y8-alg-double-brackets',
      domain: 'Algebra',
      year: 8,
      years: [8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Year 8',
      unit: 'Year 8 • Algebraic Manipulation & Graphs',
      topic: 'Expanding Double Brackets',
      tier: 'core',
      title: 'Expanding Double Brackets & Squared Binomials',
      syllabus: 'Expand and simplify double brackets (x ± a)(x ± b) and squared binomials (x + a)².',
      generate() {
        const mode = pickMode(this, ['mixed', 'both_minus', 'square_bin']);
        if (mode === 'both_minus') {
          const a = randInt(2, 6);
          let b = randInt(2, 7);
          while (b === a) b = randInt(2, 7);
          const ans = `x² − ${a + b}x + ${a * b}`;
          const diff = Math.abs(a - b);
          const diffTerm = diff === 1 ? 'x' : `${diff}x`;
          const mc = makeMC(ans, [
            `x² − ${a + b}x − ${a * b}`,
            `x² + ${a + b}x + ${a * b}`,
            `x² − ${diffTerm} + ${a * b}`
          ]);
          return {
            mode: 'mc',
            prompt: `Expand and simplify: <b>(x − ${a})(x − ${b})</b>`,
            ...mc,
            displayAnswer: ans,
            hint: `(−${a}) × (−${b}) = +${a * b}.`,
            solution: `x² − ${b}x − ${a}x + ${a * b} = <b>${ans}</b>.`
          };
        }
        if (mode === 'square_bin') {
          const a = randInt(3, 8);
          const ans = `x² + ${2 * a}x + ${a * a}`;
          const mc = makeMC(ans, [`x² + ${a * a}`, `x² + ${a}x + ${a * a}`, `x² + ${2 * a}x + ${2 * a}`]);
          return {
            mode: 'mc',
            prompt: `Expand and simplify: <b>(x + ${a})²</b>`,
            ...mc,
            displayAnswer: ans,
            hint: `Rewrite as (x + ${a})(x + ${a}) so you include the middle 2ax term.`,
            solution: `x² + ${a}x + ${a}x + ${a * a} = <b>${ans}</b>.`
          };
        }
        const a = randInt(3, 8), b = randInt(1, a - 1);
        const mid = a - b, last = a * b;
        const midPos = mid === 1 ? ' + x' : ` + ${mid}x`;
        const midNeg = mid === 1 ? ' − x' : ` − ${mid}x`;
        const ans = `x²${midPos} − ${last}`;
        const mc = makeMC(ans, [`x² + ${a + b}x − ${last}`, `x²${midPos} + ${last}`, `x²${midNeg} − ${last}`]);
        return {
          mode: 'mc',
          prompt: `Expand and simplify: <b>(x + ${a})(x − ${b})</b>`,
          ...mc,
          displayAnswer: ans,
          hint: `Outer (−${b}x) + Inner (+${a}x) =${midPos}.`,
          solution: `x² − ${b}x + ${a}x − ${last} = <b>${ans}</b>.`
        };
      }
    },
    {
      id: 'y8-alg-nested-equations',
      domain: 'Algebra',
      year: 8,
      years: [8, 9],
      gradeNum: 4,
      gradeLabel: 'Year 8',
      unit: 'Year 8 • Algebraic Manipulation & Graphs',
      topic: 'Complex Equations (Nested Brackets & Negative Roots)',
      tier: 'core',
      title: 'Equations with Nested Brackets & Negative Solutions',
      syllabus: 'Solve linear equations with unknowns on both sides producing negative roots and nested brackets.',
      generate() {
        const mode = pickMode(this, ['neg_root', 'nested']);
        if (mode === 'neg_root') {
          const x = randInt(-6, -1), a = randInt(6, 10), c = randInt(2, 4), b = randInt(2, 9);
          const d = (a - c) * x + b;
          return {
            mode: 'free',
            prompt: `Solve for <b>x</b>: <b>${a}x + ${b} = ${c}x ${fmtSign(d)}</b>`,
            expected: [String(x)],
            displayAnswer: `x = ${x}`,
            formatHint: 'Enter a negative integer.',
            hint: `Subtract ${c}x from both sides: ${a - c}x + ${b} = ${d}.`,
            solution: `${a - c}x = ${d - b} → x = <b>${x}</b>.`
          };
        }
        const x = randInt(2, 7);
        const rhs = 2 * (3 * (x + 1) - 4);
        return {
          mode: 'free',
          prompt: `Solve for <b>x</b>: <b>2[3(x + 1) − 4] = ${rhs}</b>`,
          expected: [String(x)],
          displayAnswer: `x = ${x}`,
          formatHint: 'Enter the value of x.',
          hint: `Simplify inside the square bracket first: 3x + 3 − 4 = 3x − 1.`,
          solution: `2(3x − 1) = ${rhs} → 6x − 2 = ${rhs} → x = <b>${x}</b>.`
        };
      }
    },
    {
      id: 'y8-alg-gradient-rate',
      domain: 'Algebra',
      year: 8,
      years: [8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Year 8',
      unit: 'Year 8 • Algebraic Manipulation & Graphs',
      topic: 'Gradient as Rate of Change',
      tier: 'core',
      title: 'Gradient of a Line Between Two Coordinates',
      syllabus: 'Calculate positive and negative gradients from two points using m = (y₂ − y₁) / (x₂ − x₁).',
      generate() {
        const m = pickFresh(this, 'y8_grad_m', [-3, -2, 2, 3, 4]);
        const x1 = randInt(1, 3), dx = randInt(2, 3);
        const y1 = m < 0 ? randInt(8, 12) : randInt(1, 4);
        const x2 = x1 + dx, y2 = y1 + m * dx;
        return {
          mode: 'free',
          visual: svgCartesianLine(x1, y1, x2, y2),
          prompt: `Find the <b>gradient</b> (m = Δy / Δx) of the line passing through <b>(${x1}, ${y1})</b> and <b>(${x2}, ${y2})</b>.`,
          expected: [String(m)],
          displayAnswer: String(m),
          formatHint: 'Enter an integer (include − if negative).',
          hint: `Use m = (y₂ − y₁) ÷ (x₂ − x₁).`,
          solution: `m = (${y2} − ${y1}) ÷ (${x2} − ${x1}) = ${y2 - y1} ÷ ${dx} = <b>${m}</b>.`
        };
      }
    },

    // ==================== YEAR 9 ====================
    {
      id: 'y9-alg-recurrence-fibonacci',
      domain: 'Algebra',
      year: 9,
      years: [9, 10],
      gradeNum: 5,
      gradeLabel: 'Year 9',
      unit: 'Year 9 • Sequences, Lines & Quadratics',
      topic: 'Recurrence Relations & Fibonacci Sequences',
      tier: 'core',
      title: 'Recurrence Relations & Iterative Sequences',
      syllabus: 'Generate terms of sequences defined by linear recurrence relations uₙ₊₁ = auₙ + b and Fibonacci-type rules.',
      generate() {
        const mode = pickMode(this, ['linear_rec', 'fib_type']);
        if (mode === 'fib_type') {
          const u1 = randInt(2, 6), u2 = randInt(3, 8);
          const u3 = u1 + u2, u4 = u2 + u3, u5 = u3 + u4;
          return {
            mode: 'free',
            prompt: `A Fibonacci-style sequence starts <b>${u1}, ${u2}, ...</b> where each term is the sum of the two previous terms. Find the <b>5th term</b>.`,
            expected: [String(u5)],
            displayAnswer: String(u5),
            formatHint: 'Enter a whole number.',
            hint: `u₃ = ${u1} + ${u2} = ${u3}, u₄ = ${u2} + ${u3} = ${u4}.`,
            solution: `u₃ = ${u3}, u₄ = ${u4}, u₅ = ${u3} + ${u4} = <b>${u5}</b>.`
          };
        }
        const u1 = randInt(2, 6), a = pick([2, 3]), b = pick([-3, -2, -1, 1, 2, 3, 4]);
        const u2 = a * u1 + b, u3 = a * u2 + b, u4 = a * u3 + b;
        return {
          mode: 'free',
          prompt: `A sequence is defined by <b>u₁ = ${u1}</b> and <b>uₙ₊₁ = ${a}uₙ ${fmtSign(b)}</b>. Find the <b>4th term (u₄)</b>.`,
          expected: [String(u4)],
          displayAnswer: String(u4),
          formatHint: 'Enter an integer.',
          hint: `u₂ = ${a}(${u1}) ${fmtSign(b)} = ${u2}. Repeat twice more.`,
          solution: `u₂ = ${u2}, u₃ = ${u3}, u₄ = <b>${u4}</b>.`
        };
      }
    },
    {
      id: 'y9-alg-arithmetic-series',
      domain: 'Algebra',
      year: 9,
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Year 9',
      unit: 'Year 9 • Sequences, Lines & Quadratics',
      topic: "Gauss's Method & Sum of Arithmetic Series",
      tier: 'core',
      title: "Gauss's Method & Arithmetic Series Sums",
      syllabus: 'Calculate the sum of the first n terms of an arithmetic series using Sₙ = (n/2)[2a + (n − 1)d].',
      generate() {
        const a = randInt(2, 8), d = randInt(2, 6), n = pickFresh(this, 'y9_sn', [10, 12, 14, 16, 20]);
        const sum = (n / 2) * (2 * a + (n - 1) * d);
        return {
          mode: 'free',
          prompt: `An arithmetic series has first term <b>a = ${a}</b> and common difference <b>d = ${d}</b>. Find the sum of the first <b>${n} terms (Sₙ)</b>.`,
          expected: [String(sum)],
          displayAnswer: String(sum),
          formatHint: 'Enter a whole number.',
          hint: `Use Sₙ = (n/2)[2a + (n − 1)d].`,
          solution: `S_${n} = ${n / 2}(${2 * a} + ${(n - 1) * d}) = <b>${sum}</b>.`
        };
      }
    },
    {
      id: 'y9-alg-quadratic-seq-ext',
      domain: 'Algebra',
      year: 9,
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Year 9',
      unit: 'Year 9 • Sequences, Lines & Quadratics',
      topic: 'Quadratic Sequences (nth Term)',
      tier: 'higher',
      title: 'Quadratic Sequences (Finding an² + c)',
      syllabus: 'Find the nth term of quadratic sequences using constant second differences.',
      generate() {
        const a = pick([1, 2, 3]), c = pick([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
        const seq = [1, 2, 3, 4].map((n) => a * n * n + c).join(', ');
        const aLead = a === 1 ? '' : String(a);
        const ans = `${aLead}n² ${c > 0 ? '+' : '−'} ${Math.abs(c)}`;
        const mc = makeMC(ans, [
          `${2 * a}n² ${c > 0 ? '+' : '−'} ${Math.abs(c)}`,
          `${aLead}n² ${c > 0 ? '−' : '+'} ${Math.abs(c)}`,
          `${a + 1}n² ${c > 0 ? '+' : '−'} ${Math.abs(c)}`
        ]);
        return {
          mode: 'mc',
          prompt: `Find the <b>nth term</b> of the quadratic sequence: <b>${seq}, ...</b>`,
          ...mc,
          displayAnswer: ans,
          hint: `The second difference is ${2 * a}, so halve it to get ${aLead}n².`,
          solution: `Second difference = ${2 * a} ⇒ ${aLead}n²; subtracting ${aLead}n² leaves ${c} → <b>${ans}</b>.`
        };
      }
    },
    {
      id: 'y9-alg-parallel-perpendicular',
      domain: 'Algebra',
      year: 9,
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Year 9',
      unit: 'Year 9 • Sequences, Lines & Quadratics',
      topic: 'Parallel & Perpendicular Lines (Mixed)',
      tier: 'core',
      title: 'Parallel & Perpendicular Straight Line Equations',
      syllabus: 'Find equations of lines parallel or perpendicular to a given straight line through a specified point.',
      generate() {
        const mode = pickMode(this, ['perp', 'par']);
        if (mode === 'par') {
          const m = pick([-3, -2, 2, 3, 4, 5]);
          const px = randInt(1, 4), py = randInt(3, 14);
          const c2 = py - m * px;
          const origC = c2 === 2 ? -3 : 2;
          const ans = `y = ${m}x${fmtConst(c2)}`;
          const candidates = [
            `y = ${m}x${fmtConst(py + m * px)}`,
            `y = ${-m}x${fmtConst(c2)}`,
            `y = ${m}x${fmtConst(origC)}`,
            `y = ${m + 1}x${fmtConst(c2)}`
          ].filter((d, i, arr) => d !== ans && arr.indexOf(d) === i);
          const mc = makeMC(ans, candidates.slice(0, 3));
          return {
            mode: 'mc',
            visual: svgLinearGraph(m, origC),
            prompt: `Find the equation of the line <b>parallel</b> to <b>y = ${m}x ${fmtSign(origC)}</b> passing through <b>(${px}, ${py})</b>.`,
            ...mc,
            displayAnswer: ans,
            hint: `Parallel lines share the same gradient m = ${m}. Substitute (${px}, ${py}) to find c.`,
            solution: `${py} = ${m}(${px}) + c ⇒ c = ${c2} → <b>${ans}</b>.`
          };
        }
        const m1 = pick([-4, -3, -2, 2, 3, 4]);
        const absM = Math.abs(m1);
        const px = absM * pick([-1, 1, 2]);
        const c2 = randInt(-4, 7);
        const py = (-1 / m1) * px + c2;
        const m2Str = m1 > 0 ? `-1/${absM}` : `1/${absM}`;
        const ans = `y = ${m2Str}x${fmtConst(c2)}`;
        const mc = makeMC(ans, [
          `y = ${m1}x${fmtConst(c2)}`,
          `y = ${-m1}x${fmtConst(c2)}`,
          `y = ${m2Str}x${c2 >= 0 ? ` − ${c2 || 2}` : ` + ${Math.abs(c2)}`}`
        ]);
        return {
          mode: 'mc',
          visual: svgLinearGraph(m1, 2),
          prompt: `Find the equation of the line <b>perpendicular</b> to <b>y = ${m1}x + 2</b> passing through <b>(${px}, ${py})</b>.`,
          ...mc,
          displayAnswer: ans,
          hint: `The perpendicular gradient is the negative reciprocal: ${m2Str}.`,
          solution: `m₂ = ${m2Str}; ${py} = (${m2Str})(${px}) + c ⇒ c = ${c2} → <b>${ans}</b>.`
        };
      }
    },
    {
      id: 'y9-alg-simultaneous-equations',
      domain: 'Algebra',
      year: 9,
      years: [9, 10],
      gradeNum: 5,
      gradeLabel: 'Year 9',
      unit: 'Year 9 • Sequences, Lines & Quadratics',
      topic: 'Linear Simultaneous Equations (Year 9)',
      tier: 'core',
      title: 'Linear Simultaneous Equations (Elimination)',
      syllabus: 'Solve pairs of linear simultaneous equations algebraically by elimination.',
      generate() {
        const x = randInt(1, 6), y = randInt(-3, 5);
        const a1 = randInt(2, 5), b1 = randInt(2, 5);
        let a2 = randInt(2, 5), b2 = randInt(2, 5);
        while (a1 * b2 === a2 * b1) a2 = randInt(2, 6);
        const c1 = a1 * x + b1 * y;
        const c2 = a2 * x - b2 * y;
        const askX = Math.random() < 0.5;
        const ans = askX ? x : y;
        const target = askX ? 'x' : 'y';
        return {
          mode: 'free',
          prompt: `Solve the simultaneous equations to find <b>${target}</b>:<br/><b>${a1}x + ${b1}y = ${c1}</b><br/><b>${a2}x − ${b2}y = ${c2}</b>`,
          expected: [String(ans)],
          displayAnswer: `${target} = ${ans}`,
          formatHint: `Enter the value of ${target}.`,
          hint: `Match coefficients of ${askX ? 'y' : 'x'} and eliminate.`,
          solution: `Intersection is (${x}, ${y}), so <b>${target} = ${ans}</b>.`
        };
      }
    },
    {
      id: 'y9-alg-triple-brackets',
      domain: 'Algebra',
      year: 9,
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Year 9',
      unit: 'Year 9 • Sequences, Lines & Quadratics',
      topic: 'Expanding Triple Brackets',
      tier: 'higher',
      title: 'Expanding Triple Brackets (x + a)(x + b)(x + c)',
      syllabus: 'Expand and simplify the product of three linear binomials.',
      generate() {
        const combos = [[1, 2, 4], [1, 3, 4], [2, 2, 3], [2, 3, 4], [1, 2, 5], [2, 3, 5], [1, 3, 5]];
        const [a, b, c] = pickFresh(this, 'y9_tb', combos);
        const c2 = a + b + c, c1 = a * b + b * c + a * c, c0 = a * b * c;
        const ans = `x³ + ${c2}x² + ${c1}x + ${c0}`;
        const candidates = [
          `x³ + ${c0}x² + ${c1}x + ${c2}`,
          `x³ + ${c2}x² + ${c0}`,
          `x³ + ${c1}x² + ${c2}x + ${c0}`,
          `x³ + ${c2}x² + ${c1 + 2}x + ${c0}`
        ].filter((d, i, arr) => d !== ans && arr.indexOf(d) === i);
        const mc = makeMC(ans, candidates.slice(0, 3));
        return {
          mode: 'mc',
          prompt: `Expand and simplify: <b>(x + ${a})(x + ${b})(x + ${c})</b>`,
          ...mc,
          displayAnswer: ans,
          hint: `Expand two brackets first, then multiply the resulting quadratic by (x + ${c}).`,
          solution: `(x² + ${a + b}x + ${a * b})(x + ${c}) = <b>${ans}</b>.`
        };
      }
    },
    {
      id: 'y9-alg-exponential-equations-ext',
      domain: 'Algebra',
      year: 9,
      years: [9, 10],
      gradeNum: 7,
      gradeLabel: 'Year 9',
      unit: 'Year 9 • Sequences, Lines & Quadratics',
      topic: 'Solving Exponential Equations by Common Base',
      tier: 'higher',
      title: 'Solving Exponential Equations by Common Base',
      syllabus: 'Rewrite powers with a common base to solve linear exponential equations.',
      generate() {
        const [base, big, pow] = pickFresh(this, 'y9_exp', [[2, 4, 2], [2, 8, 3], [3, 9, 2], [3, 27, 3], [5, 25, 2]]);
        const c = randInt(1, 5), k = randInt(2, 4);
        const ans = pow * k - c;
        return {
          mode: 'free',
          prompt: `Solve for <b>x</b>: <b>${base}<sup>x + ${c}</sup> = ${big}<sup>${k}</sup></b>`,
          expected: [String(ans)],
          displayAnswer: `x = ${ans}`,
          formatHint: 'Enter an integer.',
          hint: `Rewrite ${big} as ${base}^${pow}, so ${big}^${k} = ${base}^${pow * k}.`,
          solution: `x + ${c} = ${pow * k} → x = <b>${ans}</b>.`
        };
      }
    },

    // ==================== IGCSE GRADES 1–9 (ALL 25 OBJECTIVES) ====================
    // Grade 1–2
    {
      id: 'alg-g2-like',
      domain: 'Algebra',
      years: [6, 7, 8, 9, 10],
      gradeNum: 2,
      gradeLabel: 'Grade 1–2',
      unit: 'Grade 1–2 • Algebra Foundations',
      topic: 'Collecting Like Terms',
      tier: 'foundation',
      title: 'Collecting Like Terms',
      syllabus: 'Simplify algebraic expressions by combining positive and negative like terms.',
      generate() {
        const a = randInt(3, 9);
        let c = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5]);
        while (a + c === 0 || a - c === 0) c = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5]);
        const b = pick([-7, -5, -4, -3, -2, 2, 3, 4, 5, 7]);
        let d = pick([-6, -4, -3, -2, 2, 3, 4, 6]);
        while (b + d === 0 || b - d === 0) d = pick([-6, -4, -3, -2, 2, 3, 4, 6]);

        const fmtTerm = (coef, v, isFirst) => {
          const absC = Math.abs(coef);
          const body = absC === 1 ? v : `${absC}${v}`;
          if (isFirst) return coef < 0 ? `-${body}` : body;
          return coef < 0 ? `- ${body}` : `+ ${body}`;
        };

        const expr = `${fmtTerm(a, 'x', true)} ${fmtTerm(b, 'y', false)} ${fmtTerm(c, 'x', false)} ${fmtTerm(d, 'y', false)}`;
        const rx = a + c, ry = b + d;
        const ans = `${fmtTerm(rx, 'x', true)} ${fmtTerm(ry, 'y', false)}`;
        const dist1 = `${fmtTerm(a - c, 'x', true)} ${fmtTerm(ry, 'y', false)}`;
        const dist2 = `${fmtTerm(rx, 'x', true)} ${fmtTerm(b - d, 'y', false)}`;
        const dist3 = `${fmtTerm(rx + ry === 0 ? rx + 2 : rx + ry, 'xy', true)}`;
        const mc = makeMC(ans, [dist1, dist2, dist3]);

        return {
          mode: 'mc',
          prompt: `Simplify by collecting like terms: <strong>${expr}</strong>`,
          ...mc,
          displayAnswer: ans,
          hint: 'Collect x terms together and y terms together, keeping the + or − sign in front of each term.',
          solution: `x terms: ${a}x ${fmtSign(c)}x = ${rx}x. y terms: ${b}y ${fmtSign(d)}y = ${ry}y. Simplified: <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'alg-g2-sub',
      domain: 'Algebra',
      years: [6, 7, 8, 9, 10],
      gradeNum: 2,
      gradeLabel: 'Grade 1–2',
      unit: 'Grade 1–2 • Algebra Foundations',
      topic: 'Substitution into Expressions',
      tier: 'foundation',
      title: 'Substitution into Expressions',
      syllabus: 'Substitute positive and negative integers into one- and two-variable expressions.',
      generate() {
        const type = pickMode(this, [0, 1]);
        if (type === 0) {
          const a = randInt(2, 6);
          const b = pick([-9, -7, -5, -3, 4, 6, 8, 10]);
          const x = randInt(-6, -1);
          const ans = a * x + b;
          return {
            mode: 'free',
            prompt: `Find the value of <strong>${a}x ${fmtSign(b)}</strong> when <strong>x = ${x}</strong>.`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter an integer (include − if negative).',
            hint: `Calculate ${a} × (${x}) = ${a * x}, then ${b >= 0 ? 'add ' + b : 'subtract ' + Math.abs(b)}.`,
            solution: `${a}(${x}) ${fmtSign(b)} = ${a * x} ${fmtSign(b)} = <strong>${ans}</strong>.`
          };
        } else {
          const a = randInt(2, 5), b = pick([-4, -3, -2, 2, 3, 4]);
          const x = pick([-4, -3, -2, 2, 3, 4, 5]);
          const y = pick([-5, -3, -2, 2, 3, 4]);
          const ans = a * x + b * y;
          const bStr = b > 0 ? `+ ${b}y` : `− ${Math.abs(b)}y`;
          return {
            mode: 'free',
            prompt: `Find the value of <strong>${a}x ${bStr}</strong> when <strong>x = ${x}</strong> and <strong>y = ${y}</strong>.`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter an integer (include − if negative).',
            hint: `${a}(${x}) = ${a * x} and ${b}(${y}) = ${b * y}.`,
            solution: `${a}(${x}) ${fmtSign(b * y)} = ${a * x} ${fmtSign(b * y)} = <strong>${ans}</strong>.`
          };
        }
      }
    },
    {
      id: 'alg-g2-onestep',
      domain: 'Algebra',
      years: [5, 6, 7, 8, 9, 10],
      gradeNum: 2,
      gradeLabel: 'Grade 1–2',
      unit: 'Grade 1–2 • Algebra Foundations',
      topic: 'One-Step Linear Equations',
      tier: 'foundation',
      title: 'One-Step Linear Equations',
      syllabus: 'Solve one-step equations involving addition, subtraction, multiplication, and division.',
      generate() {
        const op = pickMode(this, [0, 1, 2, 3]);
        if (op === 0) {
          const x = randInt(2, 18), a = randInt(3, 15);
          const b = x + a;
          return {
            mode: 'free',
            prompt: `Solve for x: <strong>x + ${a} = ${b}</strong>`,
            expected: [String(x)], displayAnswer: String(x),
            formatHint: 'Enter the value of x.',
            hint: `${b} − ${a}.`,
            solution: `x = ${b} − ${a} = <strong>${x}</strong>.`
          };
        } else if (op === 1) {
          const a = randInt(3, 14), b = randInt(2, 16);
          const x = a + b;
          return {
            mode: 'free',
            prompt: `Solve for x: <strong>x − ${a} = ${b}</strong>`,
            expected: [String(x)], displayAnswer: String(x),
            formatHint: 'Enter the value of x.',
            hint: `${b} + ${a}.`,
            solution: `x = ${b} + ${a} = <strong>${x}</strong>.`
          };
        } else if (op === 2) {
          const k = randInt(2, 9), x = randInt(2, 12);
          return {
            mode: 'free',
            prompt: `Solve for x: <strong>${k}x = ${k * x}</strong>`,
            expected: [String(x)], displayAnswer: String(x),
            formatHint: 'Enter the value of x.',
            hint: `${k * x} ÷ ${k}.`,
            solution: `x = ${k * x} ÷ ${k} = <strong>${x}</strong>.`
          };
        } else {
          const k = randInt(2, 8), b = randInt(2, 10);
          const x = k * b;
          return {
            mode: 'free',
            prompt: `Solve for x: <strong>x ÷ ${k} = ${b}</strong>`,
            expected: [String(x)], displayAnswer: String(x),
            formatHint: 'Enter the value of x.',
            hint: `${b} × ${k}.`,
            solution: `x = ${b} × ${k} = <strong>${x}</strong>.`
          };
        }
      }
    },

    // Grade 3
    {
      id: 'alg-g3-expand',
      domain: 'Algebra',
      years: [7, 8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Grade 3',
      unit: 'Grade 3 • Brackets, Equations & Sequences',
      topic: 'Expanding Single Brackets',
      tier: 'foundation',
      title: 'Expanding Single Brackets',
      syllabus: 'Expand single brackets with constants or variables outside, including indices.',
      generate() {
        const type = pickMode(this, ['const', 'varOnly', 'coeffVar', 'cubic']);
        const sign = pick(['+', '−']);
        const sOp = sign === '+' ? '+' : '-';
        const oppOp = sign === '+' ? '-' : '+';

        if (type === 'varOnly') {
          const a = randInt(2, 6), b = randInt(2, 9);
          const ans = `${a}x² ${sOp} ${b}x`;
          const mc = makeMC(ans, [`${a}x ${sOp} ${b}x`, `${a}x² ${sOp} ${b}`, `${a}x² ${oppOp} ${b}x`]);
          return {
            mode: 'mc',
            prompt: `Expand: <strong>x(${a}x ${sign} ${b})</strong>`,
            ...mc,
            displayAnswer: ans,
            hint: `Multiply each term by x. Remember x × x = x².`,
            solution: `x × ${a}x ${sign} x × ${b} = <strong>${ans}</strong>.`
          };
        }
        if (type === 'coeffVar') {
          const k = randInt(2, 5), a = randInt(2, 5), b = randInt(2, 7);
          const ans = `${k * a}x² ${sOp} ${k * b}x`;
          const mc = makeMC(ans, [`${k * a}x ${sOp} ${k * b}x`, `${k * a}x² ${sOp} ${b}x`, `${k + a}x² ${sOp} ${k * b}x`]);
          return {
            mode: 'mc',
            prompt: `Expand: <strong>${k}x(${a}x ${sign} ${b})</strong>`,
            ...mc,
            displayAnswer: ans,
            hint: `Multiply coefficients and add indices: ${k}x × ${a}x = ${k * a}x².`,
            solution: `${k}x × ${a}x ${sign} ${k}x × ${b} = <strong>${ans}</strong>.`
          };
        }
        if (type === 'cubic') {
          const k = randInt(2, 4), a = randInt(2, 5), b = randInt(1, 6);
          const ans = `${k * a}x³ ${sOp} ${k * b}x`;
          const mc = makeMC(ans, [`${k * a}x² ${sOp} ${k * b}x`, `${k * a}x³ ${sOp} ${b}x`, `${k + a}x³ ${sOp} ${k * b}x`]);
          return {
            mode: 'mc',
            prompt: `Expand: <strong>${k}x(${a}x<sup>2</sup> ${sign} ${b})</strong>`,
            ...mc,
            displayAnswer: ans,
            hint: `Remember x × x² = x³.`,
            solution: `${k}x × ${a}x² ${sign} ${k}x × ${b} = <strong>${ans}</strong>.`
          };
        }
        const k = randInt(2, 6), a = k === 2 ? pick([3, 4, 5]) : randInt(2, 5), b = randInt(1, 7);
        const ans = `${k * a}x ${sOp} ${k * b}`;
        const mc = makeMC(ans, [`${k * a}x ${sOp} ${b}`, `${k + a}x ${sOp} ${k * b}`, `${k * a}x ${oppOp} ${k * b}`]);
        return {
          mode: 'mc',
          prompt: `Expand: <strong>${k}(${a}x ${sign} ${b})</strong>`,
          ...mc,
          displayAnswer: ans,
          hint: `Multiply both terms inside the bracket by ${k}.`,
          solution: `${k} × ${a}x ${sign} ${k} × ${b} = <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'alg-g3-solve',
      domain: 'Algebra',
      years: [7, 8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Grade 3',
      unit: 'Grade 3 • Brackets, Equations & Sequences',
      topic: 'Two-Step Linear Equations',
      tier: 'foundation',
      title: 'Two-Step Linear Equations',
      syllabus: 'Solve varied two-step linear equations including fractions, brackets, and negative x terms.',
      generate() {
        const type = pickMode(this, ['ax+b', 'ax-b', 'divAdd', 'fracNum', 'bracket', 'subAx']);
        if (type === 'ax+b') {
          const a = randInt(2, 6), x = randInt(2, 9), b = randInt(3, 12);
          const rhs = a * x + b;
          return {
            mode: 'free',
            prompt: `Solve for x: <strong>${a}x + ${b} = ${rhs}</strong>`,
            expected: [String(x)], displayAnswer: String(x),
            formatHint: 'Enter the value of x.',
            hint: `Subtract ${b} from both sides, then divide by ${a}.`,
            solution: `${a}x = ${rhs - b} ⇒ x = <strong>${x}</strong>.`
          };
        }
        if (type === 'ax-b') {
          const a = randInt(2, 6), x = randInt(2, 9), b = randInt(3, 12);
          const rhs = a * x - b;
          return {
            mode: 'free',
            prompt: `Solve for x: <strong>${a}x − ${b} = ${rhs}</strong>`,
            expected: [String(x)], displayAnswer: String(x),
            formatHint: 'Enter the value of x.',
            hint: `Add ${b} to both sides, then divide by ${a}.`,
            solution: `${a}x = ${rhs + b} ⇒ x = <strong>${x}</strong>.`
          };
        }
        if (type === 'divAdd') {
          const a = randInt(2, 5), q = randInt(2, 8), b = randInt(2, 9);
          const x = a * q;
          const isSub = Math.random() < 0.5;
          const rhs = isSub ? (q - b) : (q + b);
          return {
            mode: 'free',
            prompt: `Solve for x: <strong>x/${a} ${isSub ? '−' : '+'} ${b} = ${rhs}</strong>`,
            expected: [String(x)], displayAnswer: String(x),
            formatHint: 'Enter the value of x.',
            hint: `${isSub ? 'Add' : 'Subtract'} ${b} ${isSub ? 'to' : 'from'} both sides to get x/${a} = ${q}, then multiply by ${a}.`,
            solution: `x/${a} = ${q} ⇒ x = ${q} × ${a} = <strong>${x}</strong>.`
          };
        }
        if (type === 'fracNum') {
          const a = randInt(2, 5), rhs = randInt(3, 9), b = randInt(2, 8);
          const isSub = Math.random() < 0.5;
          const x = isSub ? (a * rhs + b) : (a * rhs - b);
          return {
            mode: 'free',
            prompt: `Solve for x: <strong>(x ${isSub ? '−' : '+'} ${b}) / ${a} = ${rhs}</strong>`,
            expected: [String(x)], displayAnswer: String(x),
            formatHint: 'Enter the value of x.',
            hint: `Multiply both sides by ${a} to get x ${isSub ? '−' : '+'} ${b} = ${a * rhs}.`,
            solution: `x ${isSub ? '−' : '+'} ${b} = ${a * rhs} ⇒ x = <strong>${x}</strong>.`
          };
        }
        if (type === 'bracket') {
          const a = randInt(2, 6), x = randInt(2, 9), b = randInt(2, 7);
          const isSub = Math.random() < 0.5 && x > b;
          const rhs = isSub ? a * (x - b) : a * (x + b);
          return {
            mode: 'free',
            prompt: `Solve for x: <strong>${a}(x ${isSub ? '−' : '+'} ${b}) = ${rhs}</strong>`,
            expected: [String(x)], displayAnswer: String(x),
            formatHint: 'Enter the value of x.',
            hint: `Divide by ${a}: x ${isSub ? '−' : '+'} ${b} = ${rhs / a}.`,
            solution: `x ${isSub ? '−' : '+'} ${b} = ${rhs / a} ⇒ x = <strong>${x}</strong>.`
          };
        }
        const a = randInt(2, 5), x = randInt(2, 7), b = randInt(2, 12);
        const c = b + a * x;
        return {
          mode: 'free',
          prompt: `Solve for x: <strong>${c} − ${a}x = ${b}</strong>`,
          expected: [String(x)], displayAnswer: String(x),
          formatHint: 'Enter the value of x.',
          hint: `Subtract ${b} from ${c}: ${a}x = ${c - b}.`,
          solution: `${a}x = ${c} − ${b} = ${c - b} ⇒ x = <strong>${x}</strong>.`
        };
      }
    },
    {
      id: 'alg-g3-nth',
      domain: 'Algebra',
      years: [7, 8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Grade 3',
      unit: 'Grade 3 • Brackets, Equations & Sequences',
      topic: 'nth Term of Linear Sequences',
      tier: 'foundation',
      title: 'nth Term of Linear Sequences',
      syllabus: 'Generate the nth term rule for increasing and decreasing arithmetic sequences.',
      generate() {
        const decreasing = pickMode(this, [true, false]);
        if (decreasing) {
          const d = randInt(2, 6);
          const first = randInt(16, 32);
          const c = first + d;
          const seq = [1, 2, 3, 4].map((n) => c - d * n).join(', ');
          const ans = `${c} - ${d}n`;
          const mc = makeMC(ans, [`${first} - ${d}n`, `${d}n + ${c}`, `${c} + ${d}n`]);
          return {
            mode: 'mc',
            prompt: `Find the <strong>nth term</strong> of the decreasing sequence: <strong>${seq}, ...</strong>`,
            ...mc,
            displayAnswer: ans,
            hint: `Common difference is −${d}. Find the 0th term by adding ${d} to ${first}.`,
            solution: `Difference = −${d}, 0th term = ${first} + ${d} = ${c}, so nth term = <strong>${ans}</strong>.`
          };
        }
        const d = randInt(3, 7);
        const c = pick([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
        const seq = [1, 2, 3, 4].map((n) => d * n + c).join(', ');
        const ans = c > 0 ? `${d}n + ${c}` : `${d}n - ${Math.abs(c)}`;
        const opp = c > 0 ? `${d}n - ${c}` : `${d}n + ${Math.abs(c)}`;
        const mc = makeMC(ans, [opp, `${d}n + ${d + c}`, `${d + 1}n ${c > 0 ? '+' : '-'} ${Math.abs(c)}`]);
        return {
          mode: 'mc',
          prompt: `Find the <strong>nth term</strong> of the linear sequence: <strong>${seq}, ...</strong>`,
          ...mc,
          displayAnswer: ans,
          hint: `Common difference is +${d}, so it starts with ${d}n. Subtract ${d} from the 1st term to get the 0th term.`,
          solution: `Difference = +${d}, 0th term = ${c}, so nth term = <strong>${ans}</strong>.`
        };
      }
    },

    // Grade 4
    {
      id: 'alg-g4-ineq',
      domain: 'Algebra',
      years: [8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Grade 4',
      unit: 'Grade 4 • Inequalities, Formulae & Lines',
      topic: 'Solving Linear Inequalities',
      tier: 'foundation',
      title: 'Solving Linear Inequalities',
      syllabus: 'Solve linear inequalities including subtraction and reversing the sign when dividing by a negative.',
      generate() {
        const type = pickMode(this, [0, 1, 2]);
        if (type === 0) {
          const a = randInt(2, 6);
          const xVal = pick([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
          const b = randInt(5, 18);
          const c = b - a * xVal;
          const ops = [
            { sym: '<', flipped: '>' },
            { sym: '>', flipped: '<' },
            { sym: '≤', flipped: '≥' },
            { sym: '≥', flipped: '≤' }
          ];
          const op = pick(ops);
          const ans = `x ${op.flipped} ${xVal}`;
          const mc = makeMC(ans, [
            `x ${op.sym} ${xVal}`,
            `x ${op.flipped} ${-xVal}`,
            `x ${op.sym} ${xVal + 1}`
          ]);
          return {
            mode: 'mc',
            prompt: `Solve the inequality: <strong>${b} − ${a}x ${op.sym} ${c}</strong>`,
            ...mc,
            displayAnswer: ans,
            hint: `Subtract ${b} from both sides, then divide by −${a} and flip the inequality sign.`,
            solution: `−${a}x ${op.sym} ${c - b} ⇒ dividing by −${a} flips the sign: <strong>${ans}</strong>.`
          };
        }
        if (type === 1) {
          const a = randInt(2, 7), xVal = randInt(2, 9), b = randInt(3, 12);
          const c = a * xVal - b;
          const sym = pick(['<', '>', '≤', '≥']);
          const ans = `x ${sym} ${xVal}`;
          const mc = makeMC(ans, [
            `x ${sym} ${xVal - 1}`,
            `x ${sym === '<' ? '>' : '<'} ${xVal}`,
            `x ${sym} ${xVal + 2}`
          ]);
          return {
            mode: 'mc',
            prompt: `Solve the inequality: <strong>${a}x − ${b} ${sym} ${c}</strong>`,
            ...mc,
            displayAnswer: ans,
            hint: `Add ${b} to both sides, then divide by ${a}.`,
            solution: `${a}x ${sym} ${c + b} ⇒ <strong>${ans}</strong>.`
          };
        }
        const a = randInt(2, 6);
        const xVal = pick([-4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7]);
        const b = randInt(4, 15);
        const c = a * xVal + b;
        const sym = pick(['<', '>', '≤', '≥']);
        const ans = `x ${sym} ${xVal}`;
        const mc = makeMC(ans, [
          `x ${sym} ${xVal + 2}`,
          `x ${sym === '<' ? '>' : '<'} ${xVal}`,
          `x ${sym} ${-xVal}`
        ]);
        return {
          mode: 'mc',
          prompt: `Solve the inequality: <strong>${a}x + ${b} ${sym} ${c}</strong>`,
          ...mc,
          displayAnswer: ans,
          hint: `Subtract ${b} from both sides, then divide by ${a}.`,
          solution: `${a}x ${sym} ${c - b} ⇒ <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'alg-g4-subject',
      domain: 'Algebra',
      years: [8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Grade 4',
      unit: 'Grade 4 • Inequalities, Formulae & Lines',
      topic: 'Changing the Subject of a Formula',
      tier: 'foundation',
      title: 'Changing the Subject of a Formula',
      syllabus: 'Rearrange formulas involving fractions, brackets, squares, roots, and negative terms.',
      generate() {
        const type = pickMode(this, [0, 1, 2, 3, 4, 5]);
        if (type === 0) {
          const a = randInt(2, 11), b = randInt(2, 8);
          const isSub = Math.random() < 0.5;
          const ans = isSub ? `x = ${b}y + ${a}` : `x = ${b}y − ${a}`;
          const mc = makeMC(ans, [
            isSub ? `x = ${b}y − ${a}` : `x = ${b}y + ${a}`,
            `x = (y ${isSub ? '+' : '−'} ${a}) / ${b}`,
            `x = ${b}(y ${isSub ? '+' : '−'} ${a})`
          ]);
          return {
            mode: 'mc',
            prompt: `Make <strong>x</strong> the subject of <strong>y = (x ${isSub ? '−' : '+'} ${a}) / ${b}</strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `Multiply both sides by ${b} first, then ${isSub ? 'add' : 'subtract'} ${a}.`,
            solution: `${b}y = x ${isSub ? '−' : '+'} ${a} ⇒ <strong>${ans}</strong>.`
          };
        }
        if (type === 1) {
          const c = randInt(2, 11), k = pick([1, 2, 3]);
          const isPlus = Math.random() < 0.5;
          const lhs = pick(['A', 'P', 'W', 'V']);
          const coef = pick(['b', 'm', 'n', 'k']);
          const xExpr = k === 1 ? 'x' : `${k}x`;
          const ans = k === 1
            ? `x = ${lhs}/${coef} ${isPlus ? '−' : '+'} ${c}`
            : `x = (${lhs}/${coef} ${isPlus ? '−' : '+'} ${c}) / ${k}`;
          const mc = makeMC(ans, [
            k === 1 ? `x = ${lhs}/${coef} ${isPlus ? '+' : '−'} ${c}` : `x = (${lhs}/${coef} ${isPlus ? '+' : '−'} ${c}) / ${k}`,
            `x = (${lhs} ${isPlus ? '−' : '+'} ${c})/${coef}`,
            `x = ${lhs}${coef} ${isPlus ? '−' : '+'} ${c}`
          ]);
          return {
            mode: 'mc',
            prompt: `Make <strong>x</strong> the subject of <strong>${lhs} = ${coef}(${xExpr} ${isPlus ? '+' : '−'} ${c})</strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `Divide both sides by ${coef} first, then isolate x.`,
            solution: `${lhs}/${coef} = ${xExpr} ${isPlus ? '+' : '−'} ${c} ⇒ <strong>${ans}</strong>.`
          };
        }
        if (type === 2) {
          const a = randInt(2, 7), b = randInt(2, 11);
          const isSub = Math.random() < 0.5;
          const ans = `x = √((y ${isSub ? '+' : '−'} ${b}) / ${a})`;
          const mc = makeMC(ans, [
            `x = √(y / ${a}) ${isSub ? '+' : '−'} ${b}`,
            `x = (y ${isSub ? '+' : '−'} ${b}) / ${a}`,
            `x = √((y ${isSub ? '−' : '+'} ${b}) / ${a})`
          ]);
          return {
            mode: 'mc',
            prompt: `Make <strong>x</strong> the subject of <strong>y = ${a}x<sup>2</sup> ${isSub ? '−' : '+'} ${b}</strong> (x > 0).`,
            ...mc,
            displayAnswer: ans,
            hint: `${isSub ? 'Add' : 'Subtract'} ${b}, divide by ${a}, then take the square root.`,
            solution: `${a}x² = y ${isSub ? '+' : '−'} ${b} ⇒ <strong>${ans}</strong>.`
          };
        }
        if (type === 3) {
          const a = randInt(4, 15), b = randInt(2, 7);
          const ans = `x = (${a} − y) / ${b}`;
          const mc = makeMC(ans, [`x = (y − ${a}) / ${b}`, `x = (y + ${a}) / ${b}`, `x = ${a} − y/${b}`]);
          return {
            mode: 'mc',
            prompt: `Make <strong>x</strong> the subject of <strong>y = ${a} − ${b}x</strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `Add ${b}x to both sides, subtract y, then divide by ${b}.`,
            solution: `${b}x = ${a} − y ⇒ <strong>${ans}</strong>.`
          };
        }
        if (type === 4) {
          const a = randInt(2, 8), b = randInt(2, 9);
          const isSub = Math.random() < 0.5;
          const ans = `x = (T / ${a})² ${isSub ? '+' : '−'} ${b}`;
          const mc = makeMC(ans, [
            `x = (T / ${a})² ${isSub ? '−' : '+'} ${b}`,
            `x = T² / ${a} ${isSub ? '+' : '−'} ${b}`,
            `x = (T ${isSub ? '+' : '−'} ${b})² / ${a}`
          ]);
          return {
            mode: 'mc',
            prompt: `Make <strong>x</strong> the subject of <strong>T = ${a}√(x ${isSub ? '−' : '+'} ${b})</strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `Divide by ${a}, square both sides, then ${isSub ? 'add' : 'subtract'} ${b}.`,
            solution: `(T/${a})² = x ${isSub ? '−' : '+'} ${b} ⇒ <strong>${ans}</strong>.`
          };
        }
        const a = randInt(2, 7), b = randInt(2, 9);
        const ans = `x = (y² − ${b}) / ${a}`;
        const mc = makeMC(ans, [`x = (y² + ${b}) / ${a}`, `x = (y − ${b})² / ${a}`, `x = √(y − ${b}) / ${a}`]);
        return {
          mode: 'mc',
          prompt: `Make <strong>x</strong> the subject of <strong>y = √(${a}x + ${b})</strong>.`,
          ...mc,
          displayAnswer: ans,
          hint: `Square both sides first, then subtract ${b} and divide by ${a}.`,
          solution: `y² = ${a}x + ${b} ⇒ <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'alg-g4-grad',
      domain: 'Algebra',
      years: [8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Grade 4',
      unit: 'Grade 4 • Inequalities, Formulae & Lines',
      topic: 'Straight Lines (y = mx + c)',
      tier: 'foundation',
      title: 'Straight Lines (y = mx + c)',
      syllabus: 'Find the y-intercept and find the equation of a straight line from two coordinates or a gradient and point.',
      generate() {
        const type = pickMode(this, [0, 1, 2]);
        if (type === 0) {
          const m = pick([-3, -2, -1, 2, 3, 4]);
          const c = randInt(-6, 8);
          const x1 = pick([-2, -1, 1, 2]);
          const x2 = x1 + randInt(2, 4);
          const y1 = m * x1 + c, y2 = m * x2 + c;
          const mStr = m === 1 ? 'x' : m === -1 ? '−x' : `${m}x`;
          const cStr = fmtConst(c);
          const ans = `y = ${mStr}${cStr}`;
          const candidates = [
            `y = ${mStr}${c >= 0 ? ` − ${c || 2}` : ` + ${Math.abs(c)}`}`,
            `y = ${-m === 1 ? 'x' : -m === -1 ? '−x' : `${-m}x`}${cStr}`,
            `y = ${mStr}${fmtConst(y1)}`
          ].filter((d, i, arr) => d !== ans && arr.indexOf(d) === i);
          const mc = makeMC(ans, candidates);
          return {
            mode: 'mc',
            prompt: `Find the equation of the straight line passing through <strong>(${x1}, ${y1})</strong> and <strong>(${x2}, ${y2})</strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `First find m = (y₂ − y₁) / (x₂ − x₁), then substitute a point into y = mx + c to find c.`,
            solution: `m = (${y2} − ${y1}) / (${x2} − ${x1}) = ${m}. Using (${x1}, ${y1}): ${y1} = ${m}(${x1}) + c ⇒ c = ${c}. Equation: <strong>${ans}</strong>.`
          };
        }
        if (type === 1) {
          const m = pick([-3, -2, 2, 3, 4]);
          const c = randInt(-7, 9);
          const x1 = randInt(1, 5), y1 = m * x1 + c;
          return {
            mode: 'free',
            prompt: `A straight line has gradient <strong>${m}</strong> and passes through <strong>(${x1}, ${y1})</strong>. Find its <strong>y-intercept</strong>.`,
            expected: [String(c), `(0,${c})`], displayAnswer: `${c} (or (0, ${c}))`,
            formatHint: 'Enter an integer.',
            hint: `Substitute x = ${x1}, y = ${y1}, m = ${m} into y = mx + c.`,
            solution: `${y1} = ${m}(${x1}) + c ⇒ c = ${y1} − ${m * x1} = <strong>${c}</strong>.`
          };
        }
        const a = pick([2, 3, 4]), c = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7]), b = randInt(2, 6);
        const d = a * c;
        return {
          mode: 'free',
          prompt: `Find the <strong>y-intercept</strong> of the line <strong>${a}y + ${b}x = ${d}</strong>.`,
          expected: [String(c), `(0,${c})`], displayAnswer: String(c),
          formatHint: 'Enter an integer.',
          hint: `At the y-intercept, x = 0, so ${a}y = ${d}.`,
          solution: `${a}y = ${d} ⇒ y = <strong>${c}</strong>.`
        };
      }
    },

    // Grade 5
    {
      id: 'alg-g5-quad',
      domain: 'Algebra',
      years: [9, 10],
      gradeNum: 5,
      gradeLabel: 'Grade 5',
      unit: 'Grade 5 • Quadratics & Simultaneous Equations',
      topic: 'Factorising Quadratics (x² + bx + c)',
      tier: 'foundation',
      title: 'Factorising Quadratics (x² + bx + c)',
      syllabus: 'Factorise monic quadratic expressions including positive, negative, and mixed-sign factors.',
      generate() {
        const type = pickMode(this, ['bothNeg', 'mixed', 'bothPos']);
        let p = randInt(2, 8), q = randInt(2, 8);
        while (p === q) q = randInt(2, 8);
        if (type === 'mixed') {
          q = -q;
        } else if (type === 'bothNeg') {
          p = -p; q = -q;
        }
        const b = p + q, c = p * q;
        const bStr = b === 0 ? '' : (b > 0 ? ` + ${b === 1 ? '' : b}x` : ` − ${Math.abs(b) === 1 ? '' : Math.abs(b)}x`);
        const cStr = c > 0 ? ` + ${c}` : ` − ${Math.abs(c)}`;
        const fmtF = (n) => (n >= 0 ? `(x + ${n})` : `(x − ${Math.abs(n)})`);
        const ans = `${fmtF(p)}${fmtF(q)}`;
        const mc = makeMC(ans, [
          `${fmtF(-p)}${fmtF(-q)}`,
          `${fmtF(p)}${fmtF(-q)}`,
          `${fmtF(-p)}${fmtF(q)}`
        ]);
        return {
          mode: 'mc',
          prompt: `Factorise <strong>x<sup>2</sup>${bStr}${cStr}</strong>.`,
          ...mc,
          displayAnswer: ans,
          hint: `Find two numbers that multiply to ${c} and add to ${b}.`,
          solution: `${p} × (${q}) = ${c} and ${p} + (${q}) = ${b}, giving <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'alg-g5-dots',
      domain: 'Algebra',
      years: [9, 10],
      gradeNum: 5,
      gradeLabel: 'Grade 5',
      unit: 'Grade 5 • Quadratics & Simultaneous Equations',
      topic: 'Difference of Two Squares',
      tier: 'foundation',
      title: 'Difference of Two Squares',
      syllabus: 'Factorise expressions of the form a²x² − b² including non-unit x² coefficients.',
      generate() {
        const a = pickFresh(this, 'g5_dots_a', [2, 3, 4, 5, 6, 7]);
        let b = pick([2, 3, 4, 5, 7, 8, 9]);
        while (gcd(a, b) !== 1) b = pick([2, 3, 4, 5, 7, 8, 9]);
        const ans = `(${a}x − ${b})(${a}x + ${b})`;
        const mc = makeMC(ans, [
          `(${a}x − ${b})²`,
          `(${a * a}x − ${b})(${a * a}x + ${b})`,
          `(${a}x − ${b * b})(${a}x + ${b * b})`
        ]);
        return {
          mode: 'mc',
          prompt: `Factorise <strong>${a * a}x<sup>2</sup> − ${b * b}</strong>.`,
          ...mc,
          displayAnswer: ans,
          hint: `Use a² − b² = (a − b)(a + b) with a = ${a}x and b = ${b}.`,
          solution: `(${a}x)<sup>2</sup> − ${b}<sup>2</sup> = <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'alg-g5-simul',
      domain: 'Algebra',
      years: [9, 10],
      gradeNum: 5,
      gradeLabel: 'Grade 5',
      unit: 'Grade 5 • Quadratics & Simultaneous Equations',
      topic: 'Linear Simultaneous Equations',
      tier: 'foundation',
      title: 'Linear Simultaneous Equations',
      syllabus: 'Solve pairs of linear simultaneous equations with coefficients on both x and y.',
      generate() {
        const x = randInt(1, 6), y = randInt(-3, 5);
        const a1 = randInt(2, 5), b1 = randInt(2, 5);
        let a2 = randInt(2, 5), b2 = randInt(2, 5);
        while (a1 * b2 === a2 * b1) a2 = randInt(2, 6);
        const subSecond = pickMode(this, [true, false]);
        const c1 = a1 * x + b1 * y;
        const c2 = subSecond ? (a2 * x - b2 * y) : (a2 * x + b2 * y);
        const askX = Math.random() < 0.5;
        const ans = askX ? x : y;
        const target = askX ? 'x' : 'y';

        return {
          mode: 'free',
          prompt: `Solve the simultaneous equations to find <strong>${target}</strong>:<br/><strong>${a1}x + ${b1}y = ${c1}</strong><br/><strong>${a2}x ${subSecond ? '−' : '+'} ${b2}y = ${c2}</strong>`,
          expected: [String(ans)], displayAnswer: `${target} = ${ans}`,
          formatHint: `Enter the value of ${target}.`,
          hint: `Multiply one or both equations to match the coefficients of ${askX ? 'y' : 'x'}, then eliminate.`,
          solution: `Solving gives x = ${x} and y = ${y}, so <strong>${target} = ${ans}</strong>.`
        };
      }
    },

    // Grade 6 (Higher)
    {
      id: 'alg-g6-perp',
      domain: 'Algebra',
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Grade 6',
      unit: 'Grade 6 • Coordinate Geometry, Quadratics & Rearranging',
      topic: 'Perpendicular Line Equation Through a Point',
      tier: 'higher',
      title: 'Perpendicular Line Equation Through a Point',
      syllabus: 'Find the equation y = mx + c of a line perpendicular to a given line passing through a point (x, y).',
      generate() {
        const useIntM1 = pickMode(this, [true, true, false]);
        if (useIntM1) {
          const m1 = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
          const c1 = pick([-4, -3, -2, -1, 1, 2, 3, 4, 5]);
          const absM = Math.abs(m1);
          const mult = pick([-2, -1, 1, 2]);
          const px = absM * mult;
          let c2 = randInt(-5, 9);
          while (c2 === c1) c2 = randInt(-5, 9);
          const py = (-1 / m1) * px + c2;
          const m2Str = m1 > 0 ? `-1/${absM}` : `1/${absM}`;
          const fmtC = (val) => val === 0 ? '' : (val > 0 ? ` + ${val}` : ` - ${Math.abs(val)}`);
          const ans = `y = ${m2Str}x${fmtC(c2)}`;
          const mc = makeMC(ans, [
            `y = ${m2Str}x${fmtC(c1)}`,
            `y = ${m1}x${fmtC(py - m1 * px)}`,
            `y = ${-m1}x${fmtC(c2)}`
          ]);
          return {
            mode: 'mc',
            visual: svgLinearGraph(m1, c1),
            prompt: `Find the equation of the line <strong>perpendicular</strong> to <strong>y = ${m1}x ${fmtSign(c1)}</strong> that passes through <strong>(${px}, ${py})</strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `Perpendicular gradient is ${m2Str}. Substitute (${px}, ${py}) into y = ${m2Str}x + c.`,
            solution: `Gradient = ${m2Str}; ${py} = (${m2Str})(${px}) + c ⇒ c = ${c2}, giving <strong>${ans}</strong>.`
          };
        } else {
          const k = pick([2, 3, 4]);
          const negOrig = Math.random() < 0.5;
          const m1Str = negOrig ? `-1/${k}` : `1/${k}`;
          const m2 = negOrig ? k : -k;
          const c1 = randInt(-3, 5);
          const px = randInt(-3, 4);
          const c2 = randInt(-6, 8);
          const py = m2 * px + c2;
          const fmtC = (val) => val === 0 ? '' : (val > 0 ? ` + ${val}` : ` - ${Math.abs(val)}`);
          const ans = `y = ${m2}x${fmtC(c2)}`;
          const mc = makeMC(ans, [
            `y = ${-m2}x${fmtC(c2)}`,
            `y = ${m2}x${fmtC(c2 + 2)}`,
            `y = ${m1Str}x${fmtC(c2)}`
          ]);
          return {
            mode: 'mc',
            visual: svgLinearGraph(negOrig ? -1 / k : 1 / k, c1),
            prompt: `Find the equation of the line <strong>perpendicular</strong> to <strong>y = ${m1Str}x ${fmtSign(c1)}</strong> that passes through <strong>(${px}, ${py})</strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `The negative reciprocal of ${m1Str} is ${m2}. Substitute (${px}, ${py}) into y = ${m2}x + c.`,
            solution: `Gradient = ${m2}; ${py} = ${m2}(${px}) + c ⇒ c = ${c2}, giving <strong>${ans}</strong>.`
          };
        }
      }
    },
    {
      id: 'alg-g6-par',
      domain: 'Algebra',
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Grade 6',
      unit: 'Grade 6 • Coordinate Geometry, Quadratics & Rearranging',
      topic: 'Parallel Line Equations',
      tier: 'higher',
      title: 'Parallel Line Equations',
      syllabus: 'Find the equation of a line parallel to a given line through a point.',
      generate() {
        const m = randInt(2, 6), x = randInt(1, 4);
        let y = randInt(5, 14);
        while (y === m * x) y = randInt(5, 15);
        const c = y - m * x;
        const ans = `y = ${m}x ${fmtSign(c)}`;
        const mc = makeMC(ans, [
          `y = ${m}x ${fmtSign(y + m * x)}`,
          `y = ${-m}x ${fmtSign(c)}`,
          `y = ${m + 1}x ${fmtSign(c)}`
        ]);
        return {
          mode: 'mc',
          prompt: `Find the equation of the line parallel to <strong>y = ${m}x + 1</strong> passing through <strong>(${x}, ${y})</strong>.`,
          ...mc,
          displayAnswer: ans,
          hint: `Parallel lines have gradient m = ${m}. Substitute (${x}, ${y}) to find c.`,
          solution: `${y} = ${m}(${x}) + c ⇒ c = ${c}, giving <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'alg-g6-quadroot',
      domain: 'Algebra',
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Grade 6',
      unit: 'Grade 6 • Coordinate Geometry, Quadratics & Rearranging',
      topic: 'Solving Quadratics by Factorising',
      tier: 'higher',
      title: 'Solving Quadratics by Factorising',
      syllabus: 'Solve quadratic equations x² + bx + c = 0 (positive and negative roots) by factorising.',
      generate() {
        let r1 = randInt(-6, 7), r2 = randInt(-6, 8);
        while (r1 === 0 || r2 === 0 || r1 === r2) {
          r1 = randInt(-6, 7);
          r2 = randInt(-6, 8);
        }
        const b = -(r1 + r2), c = r1 * r2;
        const askLarger = Math.random() < 0.5;
        const ans = String(askLarger ? Math.max(r1, r2) : Math.min(r1, r2));
        const bStr = b === 0 ? '' : (b > 0 ? ` + ${b === 1 ? '' : b}x` : ` − ${Math.abs(b) === 1 ? '' : Math.abs(b)}x`);
        const cStr = c > 0 ? ` + ${c}` : ` − ${Math.abs(c)}`;
        return {
          mode: 'free',
          prompt: `Solve <strong>x<sup>2</sup>${bStr}${cStr} = 0</strong>. Enter the <strong>${askLarger ? 'larger' : 'smaller'}</strong> value of x.`,
          expected: [ans], displayAnswer: ans,
          formatHint: 'Enter an integer (include − if negative).',
          hint: `Factorise into (x ${fmtSign(-r1)})(x ${fmtSign(-r2)}) = 0.`,
          solution: `Roots are x = ${r1} and x = ${r2}; the ${askLarger ? 'larger' : 'smaller'} root is <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'alg-g6-rearrange',
      domain: 'Algebra',
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Grade 6',
      unit: 'Grade 6 • Coordinate Geometry, Quadratics & Rearranging',
      topic: 'Rearranging Formulas (Subject Appears Twice)',
      tier: 'higher',
      title: 'Rearranging Formulas (Subject Appears Twice)',
      syllabus: 'Make a variable the subject when it appears twice by expanding, collecting terms, and factorising.',
      generate() {
        const mode = pickMode(this, ['linear', 'bracket', 'fracSimple', 'fracBoth']);
        const vSets = [
          { s: 'x', o: 'y', a: 'a', b: 'b', c: 'c', d: 'd' },
          { s: 't', o: 'w', a: 'p', b: 'q', c: 'm', d: 'n' },
          { s: 'r', o: 'k', a: 'a', b: 'b', c: 'f', d: 'g' }
        ];
        const v = pick(vSets);
        const n1 = randInt(2, 7), n2 = randInt(2, 7);

        if (mode === 'linear') {
          const ans = `${v.s} = (${v.o} - ${n1}) / (${v.a} + ${v.b})`;
          const mc = makeMC(ans, [
            `${v.s} = (${v.o} + ${n1}) / (${v.a} + ${v.b})`,
            `${v.s} = (${v.o} - ${n1}) / (${v.a} - ${v.b})`,
            `${v.s} = ${v.o} / (${v.a} + ${v.b} + ${n1})`
          ]);
          return {
            mode: 'mc',
            prompt: `Make <strong>${v.s}</strong> the subject of <strong>${v.o} = ${v.a}${v.s} + ${n1} + ${v.b}${v.s}</strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `Subtract ${n1}, factorise ${v.s}(${v.a} + ${v.b}), then divide.`,
            solution: `${v.o} − ${n1} = ${v.s}(${v.a} + ${v.b}) ⇒ <strong>${ans}</strong>.`
          };
        } else if (mode === 'bracket') {
          const ans = `${v.s} = (${n2} - ${n1}${v.a}) / (${v.a} - ${v.b})`;
          const mc = makeMC(ans, [
            `${v.s} = (${n2} + ${n1}${v.a}) / (${v.a} - ${v.b})`,
            `${v.s} = (${n2} - ${n1}${v.a}) / (${v.a} + ${v.b})`,
            `${v.s} = (${n1}${v.a} - ${n2}) / (${v.a} - ${v.b})`
          ]);
          return {
            mode: 'mc',
            prompt: `Make <strong>${v.s}</strong> the subject of <strong>${v.a}(${v.s} + ${n1}) = ${v.b}${v.s} + ${n2}</strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `Expand the bracket, move ${v.s} terms to the left, factorise, and divide.`,
            solution: `${v.s}(${v.a} − ${v.b}) = ${n2} − ${n1}${v.a} ⇒ <strong>${ans}</strong>.`
          };
        } else if (mode === 'fracSimple') {
          const ans = `${v.s} = ${n1}${v.o} / (${v.a} - ${v.o})`;
          const mc = makeMC(ans, [
            `${v.s} = ${n1}${v.o} / (${v.a} + ${v.o})`,
            `${v.s} = ${n1}${v.o} / (${v.o} - ${v.a})`,
            `${v.s} = (${v.a} - ${v.o}) / ${n1}${v.o}`
          ]);
          return {
            mode: 'mc',
            prompt: `Make <strong>${v.s}</strong> the subject of <strong>${v.o} = ${v.a}${v.s} / (${v.s} + ${n1})</strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `Multiply both sides by (${v.s} + ${n1}), expand, collect ${v.s} terms, and factorise.`,
            solution: `${v.o}${v.s} + ${n1}${v.o} = ${v.a}${v.s} ⇒ ${n1}${v.o} = ${v.s}(${v.a} − ${v.o}) ⇒ <strong>${ans}</strong>.`
          };
        } else {
          const ans = `${v.s} = (${n1} + ${n2}${v.o}) / (${v.o} - ${v.a})`;
          const mc = makeMC(ans, [
            `${v.s} = (${n1} - ${n2}${v.o}) / (${v.o} - ${v.a})`,
            `${v.s} = (${n1} + ${n2}${v.o}) / (${v.o} + ${v.a})`,
            `${v.s} = (${n1} + ${n2}${v.o}) / (${v.a} - ${v.o})`
          ]);
          return {
            mode: 'mc',
            prompt: `Make <strong>${v.s}</strong> the subject of <strong>${v.o} = (${v.a}${v.s} + ${n1}) / (${v.s} − ${n2})</strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `Multiply by (${v.s} − ${n2}), expand ${v.o}${v.s} − ${n2}${v.o} = ${v.a}${v.s} + ${n1}, and collect ${v.s} terms.`,
            solution: `${v.s}(${v.o} − ${v.a}) = ${n1} + ${n2}${v.o} ⇒ <strong>${ans}</strong>.`
          };
        }
      }
    },

    // Grade 7 (Higher)
    {
      id: 'alg-g7-compfunc',
      domain: 'Algebra',
      years: [10],
      gradeNum: 7,
      gradeLabel: 'Grade 7',
      unit: 'Grade 7 • Functions & Completing the Square',
      topic: 'Composite Functions fg(x) & Algebraic Forms',
      tier: 'higher',
      title: 'Composite Functions fg(x) & Algebraic Forms',
      syllabus: 'Evaluate numerical composites fg(a), gf(a), and find algebraic expressions for fg(x).',
      generate() {
        const mode = pickMode(this, ['fgNum', 'gfNum', 'fgAlg']);
        if (mode === 'fgNum') {
          const a = randInt(2, 5), b = randInt(1, 7), val = randInt(2, 5);
          const ans = a * (val * val) + b;
          return {
            mode: 'free',
            prompt: `Given <strong>f(x) = ${a}x + ${b}</strong> and <strong>g(x) = x<sup>2</sup></strong>, evaluate <strong>fg(${val})</strong>.`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `g(${val}) = ${val * val}. Now substitute ${val * val} into f(x).`,
            solution: `g(${val}) = ${val * val} ⇒ f(${val * val}) = ${a}(${val * val}) + ${b} = <strong>${ans}</strong>.`
          };
        } else if (mode === 'gfNum') {
          const a = randInt(2, 4), b = randInt(1, 5), val = randInt(2, 4);
          const inner = a * val + b;
          const ans = inner * inner;
          return {
            mode: 'free',
            prompt: `Given <strong>f(x) = ${a}x + ${b}</strong> and <strong>g(x) = x<sup>2</sup></strong>, evaluate <strong>gf(${val})</strong>.`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `f(${val}) = ${a}(${val}) + ${b} = ${inner}. Now square ${inner}.`,
            solution: `f(${val}) = ${inner} ⇒ g(${inner}) = ${inner}² = <strong>${ans}</strong>.`
          };
        } else {
          const a = randInt(2, 5), b = randInt(1, 6), c = randInt(2, 5);
          const k = a * c + b;
          const ans = `${a}x + ${k}`;
          const mc = makeMC(ans, [`${a}x + ${b + c}`, `${a * c}x + ${b}`, `${a}x + ${a + b + c}`]);
          return {
            mode: 'mc',
            prompt: `Given <strong>f(x) = ${a}x + ${b}</strong> and <strong>g(x) = x + ${c}</strong>, find and simplify <strong>fg(x)</strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `fg(x) = f(x + ${c}) = ${a}(x + ${c}) + ${b} = ${a}x + ${a * c} + ${b}.`,
            solution: `${a}(x + ${c}) + ${b} = <strong>${ans}</strong>.`
          };
        }
      }
    },
    {
      id: 'alg-g7-invfunc',
      domain: 'Algebra',
      years: [10],
      gradeNum: 7,
      gradeLabel: 'Grade 7',
      unit: 'Grade 7 • Functions & Completing the Square',
      topic: 'Inverse Functions f⁻¹(x) (Values & Formula)',
      tier: 'higher',
      title: 'Inverse Functions f⁻¹(x) (Values & Formula)',
      syllabus: 'Evaluate inverse function values f⁻¹(k) and find algebraic expressions for f⁻¹(x).',
      generate() {
        const mode = pickMode(this, ['val', 'formula']);
        if (mode === 'val') {
          const a = randInt(2, 5), b = randInt(1, 8), xAns = randInt(2, 8);
          const outVal = a * xAns + b;
          return {
            mode: 'free',
            prompt: `Given <strong>f(x) = ${a}x + ${b}</strong>, find <strong>f<sup>−1</sup>(${outVal})</strong>.`,
            expected: [String(xAns)], displayAnswer: String(xAns),
            formatHint: 'Enter a whole number.',
            hint: `Subtract ${b} from ${outVal}, then divide by ${a}.`,
            solution: `f<sup>−1</sup>(${outVal}) = (${outVal} − ${b}) ÷ ${a} = <strong>${xAns}</strong>.`
          };
        } else {
          const a = randInt(2, 6), b = randInt(1, 9);
          const ans = `(x - ${b}) / ${a}`;
          const mc = makeMC(ans, [`(x + ${b}) / ${a}`, `${a}x - ${b}`, `x / ${a} - ${b}`]);
          return {
            mode: 'mc',
            prompt: `Given <strong>f(x) = ${a}x + ${b}</strong>, find the inverse function <strong>f<sup>−1</sup>(x)</strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `Set y = ${a}x + ${b}, subtract ${b}, divide by ${a}, then swap y back to x.`,
            solution: `f<sup>−1</sup>(x) = <strong>${ans}</strong>.`
          };
        }
      }
    },
    {
      id: 'alg-g7-compsq',
      domain: 'Algebra',
      years: [10],
      gradeNum: 7,
      gradeLabel: 'Grade 7',
      unit: 'Grade 7 • Functions & Completing the Square',
      topic: 'Completing the Square & Turning Points',
      tier: 'higher',
      title: 'Completing the Square & Turning Points',
      syllabus: 'Identify turning points from completed square form (both signs) and complete the square on x² + bx + c.',
      generate() {
        const mode = pickMode(this, ['turningPt', 'complete']);
        if (mode === 'turningPt') {
          const h = pick([-7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7]);
          let k = pick([-8, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 8]);
          while (Math.abs(k) === Math.abs(h)) k = pick([-8, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8]);
          const inBrack = h > 0 ? `x − ${h}` : `x + ${Math.abs(h)}`;
          const kStr = k > 0 ? `+ ${k}` : `− ${Math.abs(k)}`;
          const ans = `(${h}, ${k})`;
          const mc = makeMC(ans, [`(${-h}, ${k})`, `(${h}, ${-k})`, `(${k}, ${h})`]);
          return {
            mode: 'mc',
            visual: svgParabola('Turning Point = (h, k)'),
            prompt: `State the coordinates of the turning point of <strong>y = (${inBrack})<sup>2</sup> ${kStr}</strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `The bracket equals 0 when x = ${h}, giving y = ${k}.`,
            solution: `Turning point is <strong>${ans}</strong>.`
          };
        } else {
          const p = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
          const b = 2 * p;
          const q = pick([-9, -7, -5, -3, -2, 2, 3, 5, 7, 9]);
          const c = p * p + q;
          const pStr = p > 0 ? `x + ${p}` : `x − ${Math.abs(p)}`;
          const qStr = q > 0 ? `+ ${q}` : `− ${Math.abs(q)}`;
          const ans = `(${pStr})² ${qStr}`;
          const mc = makeMC(ans, [
            `(${pStr})² ${q > 0 ? '−' : '+'} ${Math.abs(q)}`,
            `(${p > 0 ? 'x − ' + p : 'x + ' + Math.abs(p)})² ${qStr}`,
            `(${pStr})² + ${c}`
          ]);
          return {
            mode: 'mc',
            prompt: `Write <strong>x<sup>2</sup> ${fmtSign(b)}x ${fmtSign(c)}</strong> in completed square form.`,
            ...mc,
            displayAnswer: ans,
            hint: `Halve the x-coefficient (${p}), square it (${p * p}), and adjust: ${c} − ${p * p} = ${q}.`,
            solution: `(x ${fmtSign(p)})² − ${p * p} ${fmtSign(c)} = <strong>${ans}</strong>.`
          };
        }
      }
    },

    // Grade 8 (Higher)
    {
      id: 'alg-g8-deriv',
      domain: 'Algebra',
      years: [10],
      gradeNum: 8,
      gradeLabel: 'Grade 8',
      unit: 'Grade 8 • Calculus & Quadratic Inequalities',
      topic: 'Differentiation (dy/dx Gradients & Stationary Points)',
      tier: 'higher',
      title: 'Differentiation (dy/dx Gradients & Stationary Points)',
      syllabus: 'Differentiate polynomials, negative and fractional powers, evaluate gradients, and find x-coordinates from gradients.',
      generate() {
        const mode = pickMode(this, ['cubic', 'negPow', 'sqrtPow', 'findX', 'quadNegX', 'multiTerm']);
        if (mode === 'cubic') {
          const a = randInt(1, 4), b = randInt(2, 6), c = randInt(1, 8), x = randInt(1, 3);
          const grad = 3 * a * x * x - 2 * b * x + c;
          const aStr = a === 1 ? '' : a;
          return {
            mode: 'free',
            prompt: `For the curve <strong>y = ${aStr}x<sup>3</sup> − ${b}x<sup>2</sup> + ${c}x − 5</strong>, find <strong>dy/dx</strong> when <strong>x = ${x}</strong>.`,
            expected: [String(grad)], displayAnswer: String(grad),
            formatHint: 'Enter an integer.',
            hint: `dy/dx = ${3 * a}x² − ${2 * b}x + ${c}. Substitute x = ${x}.`,
            solution: `dy/dx = ${3 * a}(${x})² − ${2 * b}(${x}) + ${c} = <strong>${grad}</strong>.`
          };
        } else if (mode === 'negPow') {
          const x = pick([1, 2, 3]);
          const mult = randInt(1, 6);
          const k = mult * x * x;
          const m = randInt(2, 8);
          const grad = -mult + m;
          return {
            mode: 'free',
            prompt: `A curve has equation <strong>y = ${k}/x + ${m}x</strong>. Find the gradient <strong>dy/dx</strong> at <strong>x = ${x}</strong>.`,
            expected: [String(grad)], displayAnswer: String(grad),
            formatHint: 'Enter a number (include − if negative).',
            hint: `dy/dx = −${k}x⁻² + ${m} = −${k}/x² + ${m}.`,
            solution: `dy/dx = −${k}/${x * x} + ${m} = −${mult} + ${m} = <strong>${grad}</strong>.`
          };
        } else if (mode === 'sqrtPow') {
          const rootX = pick([1, 2, 3, 4, 5]);
          const x = rootX * rootX;
          const k = 2 * rootX * randInt(1, 4);
          const m = pick([0, 2, 3, 4, 5]);
          const grad = (0.5 * k) / rootX + m;
          const extra = m === 0 ? '+ 3' : `+ ${m}x`;
          return {
            mode: 'free',
            prompt: `Given <strong>y = ${k}√x ${extra}</strong>, find <strong>dy/dx</strong> when <strong>x = ${x}</strong>.`,
            expected: [String(grad)], displayAnswer: String(grad),
            formatHint: 'Enter a number.',
            hint: `dy/dx = ${k / 2}/√x${m === 0 ? '' : ' + ' + m}.`,
            solution: `dy/dx = ${k / 2} ÷ ${rootX}${m === 0 ? '' : ' + ' + m} = <strong>${grad}</strong>.`
          };
        } else if (mode === 'findX') {
          const a = randInt(2, 5), xAns = randInt(2, 7), b = randInt(1, 9);
          const targetGrad = 2 * a * xAns + b;
          return {
            mode: 'free',
            prompt: `The curve <strong>y = ${a}x<sup>2</sup> + ${b}x − 1</strong> has gradient <strong>${targetGrad}</strong> at point P. Find the <strong>x-coordinate</strong> of P.`,
            expected: [String(xAns)], displayAnswer: String(xAns),
            formatHint: 'Enter the value of x.',
            hint: `dy/dx = ${2 * a}x + ${b} = ${targetGrad}.`,
            solution: `${2 * a}x + ${b} = ${targetGrad} ⇒ ${2 * a}x = ${targetGrad - b} ⇒ x = <strong>${xAns}</strong>.`
          };
        } else if (mode === 'quadNegX') {
          const a = randInt(2, 5), b = randInt(3, 9), x = -randInt(1, 4);
          const grad = 2 * a * x + b;
          return {
            mode: 'free',
            prompt: `Find the gradient of <strong>y = ${a}x<sup>2</sup> + ${b}x + 2</strong> at <strong>x = ${x}</strong>.`,
            expected: [String(grad)], displayAnswer: String(grad),
            formatHint: 'Enter an integer (include − if negative).',
            hint: `dy/dx = ${2 * a}x + ${b}.`,
            solution: `dy/dx = ${2 * a}(${x}) + ${b} = <strong>${grad}</strong>.`
          };
        } else {
          const a = randInt(2, 6), b = randInt(2, 9);
          const ans = `${3 * a}x² - ${b}`;
          const mc = makeMC(ans, [`${3 * a}x² + ${b}`, `${a}x² - ${b}`, `${3 * a}x³ - ${b}x`]);
          return {
            mode: 'mc',
            prompt: `Find the derivative <strong>dy/dx</strong> of <strong>y = ${a}x<sup>3</sup> − ${b}x + 9</strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `Multiply each power by its coefficient and reduce the power by 1; constants differentiate to 0.`,
            solution: `dy/dx = 3(${a})x² − ${b} = <strong>${ans}</strong>.`
          };
        }
      }
    },
    {
      id: 'alg-g8-statpt',
      domain: 'Algebra',
      years: [10],
      gradeNum: 8,
      gradeLabel: 'Grade 8',
      unit: 'Grade 8 • Calculus & Quadratic Inequalities',
      topic: 'Stationary Points (dy/dx = 0)',
      tier: 'higher',
      title: 'Stationary Points (dy/dx = 0)',
      syllabus: 'Find x- or y-coordinates of stationary points on positive and negative quadratics by solving dy/dx = 0.',
      generate() {
        const a = pick([-3, -2, -1, 1, 2, 3, 4]);
        const xStat = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7]);
        const b = -2 * a * xStat;
        const c = randInt(-9, 12);
        const aStr = a === 1 ? '' : (a === -1 ? '−' : a);
        const askY = pickMode(this, [false, false, true]);
        const yStat = a * xStat * xStat + b * xStat + c;
        const target = askY ? 'y-coordinate' : 'x-coordinate';
        const ans = askY ? yStat : xStat;
        return {
          mode: 'free',
          visual: svgParabola('Stationary Point: dy/dx = 0'),
          prompt: `Find the <strong>${target}</strong> of the stationary point on <strong>y = ${aStr}x<sup>2</sup> ${fmtSign(b)}x ${fmtSign(c)}</strong>.`,
          expected: [String(ans)], displayAnswer: String(ans),
          formatHint: `Enter the ${target} (include − if negative).`,
          hint: `Set dy/dx = ${2 * a}x ${fmtSign(b)} = 0 to find x = ${xStat}${askY ? ', then substitute back into y' : ''}.`,
          solution: `${2 * a}x ${fmtSign(b)} = 0 ⇒ x = ${xStat}${askY ? ` ⇒ y = ${yStat}` : ''}, so ${target} = <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'alg-g8-quadineq',
      domain: 'Algebra',
      years: [10],
      gradeNum: 8,
      gradeLabel: 'Grade 8',
      unit: 'Grade 8 • Calculus & Quadratic Inequalities',
      topic: 'Quadratic Inequalities (ax² + bx + c)',
      tier: 'higher',
      title: 'Quadratic Inequalities (ax² + bx + c)',
      syllabus: 'Solve quadratic inequalities in the form ax² + bx + c ≤ 0 or ≥ 0.',
      generate() {
        const useLeadCoeff = pickMode(this, [false, true]);
        const isLess = Math.random() < 0.5;
        const op = isLess ? '≤' : '≥';

        if (!useLeadCoeff) {
          let r1 = randInt(-5, 2), r2 = randInt(r1 + 2, 6);
          if (r1 === 0) r1 = -2;
          if (r2 === 0) r2 = 3;
          const b = -(r1 + r2), c = r1 * r2;
          const bStr = b === 0 ? '' : (b > 0 ? ` + ${b === 1 ? '' : b}x` : ` − ${Math.abs(b) === 1 ? '' : Math.abs(b)}x`);
          const cStr = c > 0 ? ` + ${c}` : ` − ${Math.abs(c)}`;
          const ans = isLess ? `${r1} ≤ x ≤ ${r2}` : `x ≤ ${r1} or x ≥ ${r2}`;
          const wrong1 = isLess ? `x ≤ ${r1} or x ≥ ${r2}` : `${r1} ≤ x ≤ ${r2}`;
          const wrong2 = isLess ? `${-r2} ≤ x ≤ ${-r1}` : `x ≤ ${-r2} or x ≥ ${-r1}`;
          const wrong3 = `x ${op} ${r2}`;
          const mc = makeMC(ans, [wrong1, wrong2, wrong3]);
          return {
            mode: 'mc',
            prompt: `Solve the quadratic inequality: <strong>x<sup>2</sup>${bStr}${cStr} ${op} 0</strong>`,
            ...mc,
            displayAnswer: ans,
            hint: `Find the roots (x = ${r1} and x = ${r2}) and sketch the U-shaped parabola.`,
            solution: `Critical values are x = ${r1} and x = ${r2}, giving <strong>${ans}</strong>.`
          };
        } else {
          const p = pick([1, 3, 5, 7]);
          let q = randInt(1, 6);
          while (p / 2 === q) q = randInt(1, 6);
          const b = -(2 * q + p), c = p * q;
          const lo = Math.min(p / 2, q);
          const hi = Math.max(p / 2, q);
          const ans = isLess ? `${lo} ≤ x ≤ ${hi}` : `x ≤ ${lo} or x ≥ ${hi}`;
          const wrong1 = isLess ? `x ≤ ${lo} or x ≥ ${hi}` : `${lo} ≤ x ≤ ${hi}`;
          const wrong2 = isLess ? `${Math.min(p, q)} ≤ x ≤ ${Math.max(p, q)}` : `x ≤ ${Math.min(p, q)} or x ≥ ${Math.max(p, q)}`;
          const wrong3 = isLess ? `-${hi} ≤ x ≤ -${lo}` : `x ≤ -${hi} or x ≥ -${lo}`;
          const mc = makeMC(ans, [wrong1, wrong2, wrong3]);
          return {
            mode: 'mc',
            prompt: `Solve the quadratic inequality: <strong>2x<sup>2</sup> − ${Math.abs(b)}x + ${c} ${op} 0</strong>`,
            ...mc,
            displayAnswer: ans,
            hint: `Factorise as (2x − ${p})(x − ${q}) = 0 to get roots x = ${lo} and x = ${hi}.`,
            solution: `Roots are x = ${lo} and x = ${hi}, giving <strong>${ans}</strong>.`
          };
        }
      }
    },

    // Grade 9 (Higher)
    {
      id: 'alg-g9-arithsum',
      domain: 'Algebra',
      years: [9, 10],
      gradeNum: 9,
      gradeLabel: 'Grade 9',
      unit: 'Grade 9 • Arithmetic Series & Kinematics',
      topic: 'Sum of an Arithmetic Series (Sₙ)',
      tier: 'higher',
      title: 'Sum of an Arithmetic Series (Sₙ)',
      syllabus: 'Calculate the sum of the first n terms of an arithmetic series.',
      generate() {
        const a = randInt(2, 6), d = randInt(2, 5), n = pickFresh(this, 'g9_sn', [8, 10, 12]);
        const sum = (n / 2) * (2 * a + (n - 1) * d);
        return {
          mode: 'free',
          prompt: `An arithmetic series has first term <strong>a = ${a}</strong> and common difference <strong>d = ${d}</strong>. Find the sum of the first <strong>${n} terms</strong>.`,
          expected: [String(sum)], displayAnswer: String(sum),
          formatHint: 'Enter a whole number.',
          hint: `S_${n} = ${n / 2} × [${2 * a} + ${n - 1} × ${d}].`,
          solution: `S<sub>${n}</sub> = ${n / 2}(${2 * a} + ${(n - 1) * d}) = <strong>${sum}</strong>.`
        };
      }
    },
    {
      id: 'alg-g9-kinvel',
      domain: 'Algebra',
      years: [10],
      gradeNum: 9,
      gradeLabel: 'Grade 9',
      unit: 'Grade 9 • Arithmetic Series & Kinematics',
      topic: 'Kinematics Calculus (v = ds/dt)',
      tier: 'higher',
      title: 'Kinematics Calculus (v = ds/dt)',
      syllabus: 'Differentiate displacement with respect to time to find velocity.',
      generate() {
        const a = randInt(2, 4), b = randInt(3, 8), t = randInt(2, 5);
        const v = 2 * a * t + b;
        return {
          mode: 'free',
          prompt: `Displacement is <strong>s = ${a}t<sup>2</sup> + ${b}t</strong>. Velocity is <strong>v = ds/dt</strong>. Find velocity at <strong>t = ${t}</strong>.`,
          expected: [String(v)], displayAnswer: String(v),
          formatHint: 'Enter a number.',
          hint: `v = ${2 * a}t + ${b}.`,
          solution: `v = ${2 * a}(${t}) + ${b} = <strong>${v}</strong>.`
        };
      }
    },
    {
      id: 'alg-g9-nthtermap',
      domain: 'Algebra',
      years: [9, 10],
      gradeNum: 9,
      gradeLabel: 'Grade 9',
      unit: 'Grade 9 • Arithmetic Series & Kinematics',
      topic: 'Arithmetic Progression nth Term (uₙ)',
      tier: 'higher',
      title: 'Arithmetic Progression nth Term (uₙ)',
      syllabus: 'Use uₙ = a + (n − 1)d to find large terms of an arithmetic progression.',
      generate() {
        const isDecreasing = pickMode(this, [false, false, true]);
        if (!isDecreasing) {
          const a = randInt(4, 19), d = pick([3, 4, 5, 6, 7, 8]), n = randInt(28, 65);
          const term = a + (n - 1) * d;
          return {
            mode: 'free',
            prompt: `An arithmetic progression starts <strong>${a}, ${a + d}, ${a + 2 * d}, ...</strong> Find the <strong>${n}th term</strong>.`,
            expected: [String(term)], displayAnswer: String(term),
            formatHint: 'Enter a whole number.',
            hint: `a = ${a}, d = ${d}, n = ${n}. Calculate ${a} + ${n - 1} × ${d}.`,
            solution: `u<sub>${n}</sub> = ${a} + (${n} − 1) × ${d} = ${a} + ${(n - 1) * d} = <strong>${term}</strong>.`
          };
        } else {
          const a = randInt(120, 220), d = -pick([3, 4, 5, 6]), n = randInt(25, 45);
          const term = a + (n - 1) * d;
          return {
            mode: 'free',
            prompt: `An arithmetic progression starts <strong>${a}, ${a + d}, ${a + 2 * d}, ...</strong> Find the <strong>${n}th term</strong>.`,
            expected: [String(term)], displayAnswer: String(term),
            formatHint: 'Enter a number (include − if negative).',
            hint: `a = ${a}, d = ${d}, n = ${n}. Calculate ${a} + (${n - 1}) × (${d}).`,
            solution: `u<sub>${n}</sub> = ${a} + (${n - 1})(${d}) = ${a} − ${(n - 1) * Math.abs(d)} = <strong>${term}</strong>.`
          };
        }
      }
    }
  ];

  // Register into window.IGCSE_QUESTS for app_2.js AND expose UNIFIED_ALGEBRA_BANK
  global.IGCSE_QUESTS = Array.isArray(global.IGCSE_QUESTS) ? global.IGCSE_QUESTS : [];
  global.IGCSE_QUESTS.push(...UNIFIED_ALGEBRA_BANK);
  global.UNIFIED_ALGEBRA_BANK = UNIFIED_ALGEBRA_BANK;
  global.evaluateAlgebraAnswer = evaluateAlgebraAnswer;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { UNIFIED_ALGEBRA_BANK, evaluateAlgebraAnswer };
  }
})(typeof window !== 'undefined' ? window : globalThis);