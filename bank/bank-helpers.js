// =========================================================================
// bank/bank-helpers.js — Shared Math Utilities, Shuffled-Bag Engine,
// Forgiving Student Answer Parser & SVG Diagram Generators (Year 5 – IGCSE)
// =========================================================================
window.IGCSE_QUESTS = window.IGCSE_QUESTS || [];
window.MASTER_QUESTION_BANK = window.MASTER_QUESTION_BANK || {};

if (!window.__MQ_BANK_HELPERS_LOADED__) {
  window.__MQ_BANK_HELPERS_LOADED__ = true;

  // -----------------------------------------------------------------------
  // 1. RANDOMIZATION & SHUFFLED-BAG ANTI-REPEAT ENGINE
  // -----------------------------------------------------------------------
  window.randInt = function (min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  window.pick = function (arr) {
    if (!Array.isArray(arr) || arr.length === 0) return undefined;
    return arr[Math.floor(Math.random() * arr.length)];
  };

  window.shuffleArray = function (arr) {
    const copy = Array.isArray(arr) ? [...arr] : [];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  // Alias used by older/IGCSE banks
  window.shuffle = window.shuffleArray;

  window.roundTo = function (num, dp = 2) {
    const factor = Math.pow(10, dp);
    return Math.round((Number(num) + Number.EPSILON) * factor) / factor;
  };

  /**
   * Dual-mode anti-repeat helper:
   *  1) Inside a generator: pickFresh(questObj, bagKey, itemsArray)
   *     Draws without replacement from a shuffled bag until exhausted, avoiding immediate repeats.
   *  2) Wrapping a generator in index.html: pickFresh(questIdString, generateFn)
   *     Re-rolls up to 6 times if the generated prompt matches the previous prompt for that ID.
   */
  const _promptHistory = {};
  window.pickFresh = function (arg1, arg2, arg3) {
    // Mode 2: Called from index.html bootloader as pickFresh(id, rawGenerate)
    if (typeof arg1 === 'string' && typeof arg2 === 'function') {
      const id = arg1;
      const genFn = arg2;
      let q = genFn();
      for (let i = 0; i < 6 && q && q.prompt === _promptHistory[id]; i++) {
        q = genFn();
      }
      if (q && q.prompt) _promptHistory[id] = q.prompt;
      return q;
    }

    // Mode 1: Called inside question generators as pickFresh(this, 'bagKey', items)
    const questObj = arg1;
    const bagKey = arg2;
    const items = arg3;
    if (!questObj || !Array.isArray(items) || items.length <= 1) {
      return window.pick(items);
    }
    questObj._bags = questObj._bags || {};
    let bag = questObj._bags[bagKey];
    const lastKey = `_last_${bagKey}`;
    if (!Array.isArray(bag) || bag.length === 0) {
      bag = window.shuffleArray(items);
      if (bag.length > 1 && bag[bag.length - 1] === questObj[lastKey]) {
        [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
      }
      questObj._bags[bagKey] = bag;
    }
    const chosen = bag.pop();
    questObj[lastKey] = chosen;
    return chosen;
  };

  window.pickMode = function (questObj, modes) {
    return window.pickFresh(questObj, 'mode', modes);
  };

  // -----------------------------------------------------------------------
  // 2. NUMBER THEORY & FRACTION HELPERS
  // -----------------------------------------------------------------------
  window.gcd = function (a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  };

  window.lcm = function (a, b) {
    if (!a || !b) return 0;
    return Math.abs(a * b) / window.gcd(a, b);
  };

  window.simplifyFrac = function (n, d) {
    if (d === 0) return 'NaN';
    if (d < 0) {
      n = -n;
      d = -d;
    }
    const g = window.gcd(n, d);
    const sn = n / g;
    const sd = d / g;
    return sd === 1 ? String(sn) : `${sn}/${sd}`;
  };

  window.toMixedNumber = function (n, d) {
    if (d < 0) { n = -n; d = -d; }
    const g = window.gcd(n, d);
    n /= g;
    d /= g;
    const whole = Math.trunc(n / d);
    const rem = Math.abs(n % d);
    if (rem === 0) return String(whole);
    if (whole === 0) return `${n}/${d}`;
    return `${whole} ${rem}/${d}`;
  };

  // -----------------------------------------------------------------------
  // 3. MULTIPLE-CHOICE OPTION BUILDER
  // -----------------------------------------------------------------------
  window.buildMcOptions = function (correct, distractors) {
    const unique = [];
    const seen = new Set([String(correct)]);
    for (const d of (distractors || [])) {
      const key = String(d);
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(d);
      }
    }
    const pool = window.shuffleArray([correct, ...unique.slice(0, 3)]);
    return { options: pool, answerIndex: pool.indexOf(correct) };
  };

  // -----------------------------------------------------------------------
  // 4. FORGIVING MATHEMATICAL PARSER & STUDENT ANSWER EVALUATOR
  // -----------------------------------------------------------------------
  window.parseMathValue = function (raw) {
    let s = String(raw ?? '')
      .trim()
      .toLowerCase()
      .replace(/^[a-z]\s*=\s*/i, '')          // strip "x = ", "y = ", "m = "
      .replace(/^(?:hk\$|us\$|[$£€¥])\s*/i, '') // strip currency prefixes (HK$, $, £, €)
      .replace(/−/g, '-')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/π/g, 'pi')
      .replace(/\^/g, '**')
      .replace(/(?:%|°|deg(?:rees)?|cm[²³23]?|mm[²³23]?|m[²³23]?|km\/h|m\/s|km|m|cm|mm|g|kg|hkd|usd|gbp|eur|sides|wins|days|stickers|hours?|hrs?|mins?|minutes?|secs?|seconds?|litres?|l|ml)$/i, '')
      .trim();

    if (!s) return NaN;

    // Handle mixed numbers like "2 3/4" or "-1 1/2"
    const mixedMatch = s.match(/^([+-]?\d+)\s+(\d+)\/(\d+)$/);
    if (mixedMatch) {
      const whole = Number(mixedMatch[1]);
      const num = Number(mixedMatch[2]);
      const den = Number(mixedMatch[3]);
      if (den === 0) return NaN;
      return whole < 0 ? whole - num / den : whole + num / den;
    }

    // Remove remaining internal spaces and thousands commas (only when formatted as 1,000)
    s = s.replace(/(\d),(?=\d{3}(?:\D|$))/g, '$1').replace(/\s+/g, '');

    // Simple fraction "a/b"
    if (/^[+-]?\d+\/[+-]?\d+$/.test(s)) {
      const [n, d] = s.split('/').map(Number);
      return d !== 0 ? n / d : NaN;
    }

    // Implicit multiplication with pi or parentheses: e.g. 8pi -> 8*pi, 2(3+4) -> 2*(3+4)
    s = s
      .replace(/(\d)(pi)/g, '$1*$2')
      .replace(/(pi)(\d)/g, '$1*$2')
      .replace(/(\d)\(/g, '$1*(')
      .replace(/\)(\d)/g, ')*$1')
      .replace(/\bpi\b/g, String(Math.PI));

    // Allow safe arithmetic tokens only (digits, + - * / ** . ( ))
    if (/[^0-9+\-*/().]/.test(s)) return NaN;

    try {
      const val = Function(`"use strict"; return (${s});`)();
      return typeof val === 'number' && Number.isFinite(val) ? val : NaN;
    } catch {
      return NaN;
    }
  };

  function normalizeAlgebraicString(str) {
    return String(str ?? '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/−/g, '-')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/²/g, '^2')
      .replace(/³/g, '^3');
  }

  function countDecimalPlaces(str) {
    const clean = String(str ?? '').trim().replace(/[^0-9.-]/g, '');
    const idx = clean.indexOf('.');
    return idx === -1 ? 0 : clean.length - idx - 1;
  }

  function countSigFigs(str) {
    const clean = String(str ?? '').trim().replace(/^[+-]/, '').replace(/[^0-9.]/g, '');
    if (!clean || Number(clean) === 0) return 0;
    if (clean.includes('.')) {
      const noDot = clean.replace('.', '').replace(/^0+/, '');
      return noDot.length;
    }
    return clean.replace(/^0+/, '').replace(/0+$/, '').length;
  }

  window.evaluateStudentAnswer = function (userRaw, expectedRaw, opts = {}) {
    const tol = opts.tolerance ?? 1e-4;
    const rawUser = String(userRaw ?? '').trim();
    if (!rawUser) return { status: 'wrong', reason: '' };

    // Support array of acceptable expected answers (from IGCSE/Y9 banks)
    const expectedList = Array.isArray(expectedRaw) ? expectedRaw : [expectedRaw];

    const uNorm = normalizeAlgebraicString(rawUser);

    for (const expItem of expectedList) {
      const eNorm = normalizeAlgebraicString(expItem);
      if (uNorm === eNorm) return { status: 'correct' };

      // Ratio normalization (e.g. "3 : 4" vs "3:4")
      if (eNorm.includes(':') && uNorm.includes(':')) {
        const uParts = uNorm.split(':').map(Number);
        const eParts = eNorm.split(':').map(Number);
        if (uParts.length === eParts.length && uParts.every((v, i) => Number.isFinite(v) && Math.abs(v - eParts[i]) <= tol)) {
          return { status: 'correct' };
        }
      }

      // Coordinate pair normalization (e.g. "(2, -3)" vs "2,-3")
      if (eNorm.includes(',') && uNorm.includes(',')) {
        const uCoords = uNorm.replace(/[()]/g, '').split(',').map(parseMathValue);
        const eCoords = eNorm.replace(/[()]/g, '').split(',').map(parseMathValue);
        if (
          uCoords.length === eCoords.length &&
          uCoords.every((v, i) => Number.isFinite(v) && Number.isFinite(eCoords[i]) && Math.abs(v - eCoords[i]) <= tol)
        ) {
          return { status: 'correct' };
        }
      }

      const uVal = window.parseMathValue(rawUser);
      const eVal = window.parseMathValue(expItem);

      if (Number.isFinite(uVal) && Number.isFinite(eVal)) {
        // Strict fraction check (e.g. student typed 0.375 instead of 3/8)
        if (opts.strictFraction && !uNorm.includes('/') && eNorm.includes('/')) {
          if (Math.abs(uVal - eVal) <= 1e-4) {
            return {
              status: 'near_miss',
              reason: 'Your numerical value is right, but write it as a simplified fraction (e.g. 3/8).'
            };
          }
        }

        // Strict fraction simplification check (e.g. 4/8 instead of 1/2)
        if (opts.strictFraction && /^[+-]?\d+\/[+-]?\d+$/.test(uNorm) && /^[+-]?\d+\/[+-]?\d+$/.test(eNorm)) {
          const [un, ud] = uNorm.split('/').map(Number);
          if (Math.abs(uVal - eVal) <= 1e-6 && window.gcd(un, ud) > 1) {
            return {
              status: 'near_miss',
              reason: 'Equivalent fraction! Simplify it to its lowest terms.'
            };
          }
        }

        // Strict decimal place rounding check
        if (typeof opts.strictDp === 'number' && Math.abs(uVal - eVal) <= tol) {
          const dp = countDecimalPlaces(rawUser);
          if (dp !== opts.strictDp) {
            return {
              status: 'near_miss',
              reason: `Right value, but round to exactly ${opts.strictDp} decimal place${opts.strictDp === 1 ? '' : 's'}.`
            };
          }
        }

        // Strict significant figures check
        if (typeof opts.strictSf === 'number' && Math.abs(uVal - eVal) <= tol) {
          const sf = countSigFigs(rawUser);
          if (sf !== opts.strictSf) {
            return {
              status: 'near_miss',
              reason: `Right value, but round to ${opts.strictSf} significant figures.`
            };
          }
        }

        if (Math.abs(uVal - eVal) <= tol) {
          return { status: 'correct' };
        }

        if (Math.abs(uVal + eVal) <= tol && eVal !== 0) {
          return { status: 'near_miss', reason: 'Check your positive/negative sign!' };
        }
      }
    }

    return { status: 'wrong' };
  };

  // -----------------------------------------------------------------------
  // 5. SVG DIAGRAM & GRAPH GENERATORS (Shape, Algebra & Data Visuals)
  // -----------------------------------------------------------------------
  window.svgParallelLines = function (angleA, type) {
    const xPos = type === 'alternate' ? 148 : type === 'corresponding' ? 132 : 152;
    const yPos = type === 'alternate' ? 105 : type === 'corresponding' ? 133 : 105;
    return `<svg viewBox="0 0 280 155" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <line x1="25" y1="45" x2="255" y2="45" stroke="#0f172a" stroke-width="2.5"/>
      <line x1="25" y1="115" x2="255" y2="115" stroke="#0f172a" stroke-width="2.5"/>
      <polyline points="128,40 138,45 128,50" fill="none" stroke="#0d9488" stroke-width="2"/>
      <polyline points="128,110 138,115 128,120" fill="none" stroke="#0d9488" stroke-width="2"/>
      <line x1="85" y1="15" x2="195" y2="145" stroke="#4f46e5" stroke-width="2.5"/>
      <text x="122" y="66" font-size="13" font-weight="800" fill="#0f172a">${angleA}°</text>
      <text x="${xPos}" y="${yPos}" font-size="13" font-weight="800" fill="#e11d48">x°</text>
    </svg>`;
  };

  window.svgBearing = function (bearingDeg) {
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
  };

  window.svgCircleCentre = function (circAngle) {
    return `<svg viewBox="0 0 220 160" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <circle cx="110" cy="82" r="64" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <polygon points="110,18 58,118 110,82 162,118" fill="#14b8a6" fill-opacity="0.14" stroke="#0d9488" stroke-width="2"/>
      <circle cx="110" cy="82" r="3.5" fill="#0f172a"/>
      <text x="103" y="42" font-size="12" font-weight="800" fill="#0d9488">${circAngle}°</text>
      <text x="104" y="103" font-size="12" font-weight="800" fill="#e11d48">x°</text>
      <text x="116" y="80" font-size="11" font-weight="800" fill="#475569">O</text>
    </svg>`;
  };

  window.svgCartesianLine = function (x1, y1, x2, y2) {
    const ox = 40, oy = 135, sx = 24, sy = 9;
    const px1 = ox + x1 * sx, py1 = oy - y1 * sy;
    const px2 = ox + x2 * sx, py2 = oy - y2 * sy;
    return `<svg viewBox="0 0 260 165" class="mx-auto h-40 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <line x1="${ox}" y1="12" x2="${ox}" y2="150" stroke="#64748b" stroke-width="1.8"/>
      <line x1="20" y1="${oy}" x2="245" y2="${oy}" stroke="#64748b" stroke-width="1.8"/>
      <line x1="${px1}" y1="${py1}" x2="${px2}" y2="${py2}" stroke="#4f46e5" stroke-width="2.8"/>
      <line x1="${px1}" y1="${py1}" x2="${px2}" y2="${py1}" stroke="#0d9488" stroke-width="1.8" stroke-dasharray="4 3"/>
      <line x1="${px2}" y1="${py1}" x2="${px2}" y2="${py2}" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4 3"/>
      <circle cx="${px1}" cy="${py1}" r="4" fill="#0f172a"/>
      <circle cx="${px2}" cy="${py2}" r="4" fill="#0f172a"/>
      <text x="${px1 - 6}" y="${py1 < py2 ? py1 - 6 : py1 + 14}" font-size="10.5" font-weight="800" fill="#0f172a">(${x1},${y1})</text>
      <text x="${px2 + 5}" y="${py2 < py1 ? py2 - 4 : py2 + 13}" font-size="10.5" font-weight="800" fill="#0f172a">(${x2},${y2})</text>
    </svg>`;
  };

  window.svgSimilarTriangles = function (s1, b1, s2) {
    return `<svg viewBox="0 0 280 140" class="mx-auto h-32 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <polygon points="25,115 25,65 85,115" fill="#14b8a6" fill-opacity="0.15" stroke="#0d9488" stroke-width="2.2"/>
      <text x="6" y="94" font-size="11" font-weight="800" fill="#0f172a">${s1}</text>
      <text x="45" y="130" font-size="11" font-weight="800" fill="#0f172a">${b1}</text>
      <polygon points="145,115 145,25 255,115" fill="#6366f1" fill-opacity="0.15" stroke="#4f46e5" stroke-width="2.2"/>
      <text x="122" y="75" font-size="11" font-weight="800" fill="#0f172a">${s2}</text>
      <text x="192" y="130" font-size="11" font-weight="800" fill="#e11d48">x</text>
    </svg>`;
  };

  window.svgLShape = function (bottomW, totalH, topW, rightH) {
    return `<svg viewBox="0 0 245 165" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <polygon points="45,24 112,24 112,84 195,84 195,136 45,136" fill="#14b8a6" fill-opacity="0.16" stroke="#0d9488" stroke-width="2.4"/>
      <text x="66" y="18" font-size="11" font-weight="800" fill="#0f172a">${topW} cm</text>
      <text x="8" y="84" font-size="11" font-weight="800" fill="#0f172a">${totalH} cm</text>
      <text x="200" y="114" font-size="11" font-weight="800" fill="#0f172a">${rightH} cm</text>
      <text x="108" y="152" font-size="11" font-weight="800" fill="#0f172a">${bottomW} cm</text>
    </svg>`;
  };

  window.svgVennDiagram = function (onlyA, both, onlyB, neither, labelA = 'Football', labelB = 'Basketball') {
    return `<svg viewBox="0 0 270 150" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <rect x="8" y="8" width="254" height="134" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.8"/>
      <circle cx="105" cy="76" r="46" fill="#14b8a6" fill-opacity="0.2" stroke="#0d9488" stroke-width="2"/>
      <circle cx="160" cy="76" r="46" fill="#6366f1" fill-opacity="0.2" stroke="#4f46e5" stroke-width="2"/>
      <text x="72" y="26" font-size="11" font-weight="800" fill="#0d9488">${labelA}</text>
      <text x="165" y="26" font-size="11" font-weight="800" fill="#4f46e5">${labelB}</text>
      <text x="84" y="80" font-size="13" font-weight="800" fill="#0f172a">${onlyA}</text>
      <text x="128" y="80" font-size="13" font-weight="800" fill="#0f172a">${both}</text>
      <text x="174" y="80" font-size="13" font-weight="800" fill="#0f172a">${onlyB}</text>
      <text x="232" y="132" font-size="12" font-weight="800" fill="#475569">${neither}</text>
    </svg>`;
  };

  window.svgRightTriangle = function (opp, adj, hyp) {
    return `<svg viewBox="0 0 250 155" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <polygon points="50,25 50,125 205,125" fill="#14b8a6" fill-opacity="0.14" stroke="#0d9488" stroke-width="2.4"/>
      <polyline points="50,111 64,111 64,125" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <text x="14" y="80" font-size="11.5" font-weight="800" fill="#0f172a">${opp}</text>
      <text x="118" y="143" font-size="11.5" font-weight="800" fill="#0f172a">${adj}</text>
      <text x="135" y="68" font-size="11.5" font-weight="800" fill="#e11d48">${hyp}</text>
    </svg>`;
  };

  window.svgPieChart = function (deg, label) {
    const rad = ((deg - 90) * Math.PI) / 180;
    const cx = 110, cy = 76, r = 54;
    const x = cx + r * Math.cos(rad);
    const y = cy + r * Math.sin(rad);
    const largeArc = deg > 180 ? 1 : 0;
    return `<svg viewBox="0 0 230 155" class="mx-auto h-36 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#f1f5f9" stroke="#0f172a" stroke-width="2"/>
      <path d="M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 ${largeArc} 1 ${x.toFixed(1)} ${y.toFixed(1)} Z" fill="#14b8a6" fill-opacity="0.45" stroke="#0d9488" stroke-width="2"/>
      <text x="115" y="146" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">${label}</text>
    </svg>`;
  };

  window.svgBoxPlot = function (minV, lq, med, uq, maxV) {
    const span = Math.max(1, maxV - minV);
    const mapX = (v) => 25 + ((v - minV) / span) * 210;
    const xMin = mapX(minV), xLq = mapX(lq), xMed = mapX(med), xUq = mapX(uq), xMax = mapX(maxV);
    return `<svg viewBox="0 0 260 120" class="mx-auto h-28 w-full max-w-xs rounded-xl bg-white p-2 ring-1 ring-slate-200">
      <line x1="${xMin}" y1="55" x2="${xLq}" y2="55" stroke="#0f172a" stroke-width="2"/>
      <line x1="${xUq}" y1="55" x2="${xMax}" y2="55" stroke="#0f172a" stroke-width="2"/>
      <line x1="${xMin}" y1="40" x2="${xMin}" y2="70" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="${xMax}" y1="40" x2="${xMax}" y2="70" stroke="#0f172a" stroke-width="2.2"/>
      <rect x="${xLq}" y="32" width="${Math.max(4, xUq - xLq)}" height="46" fill="#14b8a6" fill-opacity="0.22" stroke="#0d9488" stroke-width="2.2"/>
      <line x1="${xMed}" y1="32" x2="${xMed}" y2="78" stroke="#e11d48" stroke-width="2.5"/>
      <text x="${xMin}" y="96" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">${minV}</text>
      <text x="${xLq}" y="24" text-anchor="middle" font-size="10" font-weight="800" fill="#0d9488">${lq}</text>
      <text x="${xMed}" y="96" text-anchor="middle" font-size="10" font-weight="800" fill="#e11d48">${med}</text>
      <text x="${xUq}" y="24" text-anchor="middle" font-size="10" font-weight="800" fill="#0d9488">${uq}</text>
      <text x="${xMax}" y="96" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">${maxV}</text>
    </svg>`;
  };
}