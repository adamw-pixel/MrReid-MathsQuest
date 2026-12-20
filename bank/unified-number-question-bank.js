/**
 * UNIFIED MATHEMATICS QUESTION BANK — NUMBER & FDP (YEAR 4 – IGCSE GRADE 9)
 * =========================================================================
 * Complete Audited High-Variety Edition (52 Objectives • 155+ Question Modes)
 * Combines Year 4–9 Number & FDP objectives with all 32 IGCSE Grade 1–9
 * Number objectives, core mark-scheme answer evaluators, and inline SVG helpers.
 * Compatible with app_2.js (window.IGCSE_QUESTS) & cross-year `years: [...]` filtering.
 */

(function (global) {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. SELF-CONTAINED MATH HELPERS & ANTI-REPEAT BAG SHUFFLER
  // ---------------------------------------------------------------------------
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const roundTo = (n, dp) => Number(n.toFixed(dp));
  const commaNum = (n) => {
    const parts = String(n).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  };

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b) {
      [a, b] = [b, a % b];
    }
    return a || 1;
  }

  const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);

  function isPrime(n) {
    if (!Number.isInteger(n) || n < 2) return false;
    if (n === 2 || n === 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6) {
      if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickFresh(questObj, bagKey, items) {
    if (!questObj || !Array.isArray(items) || items.length <= 1) return pick(items);
    questObj._bags = questObj._bags || {};
    let bag = questObj._bags[bagKey];
    const lastKey = `_last_${bagKey}`;
    if (!Array.isArray(bag) || bag.length === 0) {
      bag = shuffle(items);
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
    const options = shuffle(unique);
    return { options, answerIndex: options.indexOf(cStr) };
  }

  function fmtSign(n) {
    return n >= 0 ? `+ ${n}` : `- ${Math.abs(n)}`;
  }

  function simplifyFrac(n, d) {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    return [n / g, d / g];
  }

  function formatMixed(n, d) {
    const [sn, sd] = simplifyFrac(n, d);
    if (sd === 1) return `${sn}`;
    if (Math.abs(sn) < sd) return `${sn}/${sd}`;
    const whole = Math.trunc(sn / sd);
    const rem = Math.abs(sn % sd);
    return rem === 0 ? `${whole}` : `${whole} ${rem}/${sd}`;
  }

  function toRoman(num) {
    const map = [
      [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
      [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
      [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
    ];
    let res = '';
    for (const [val, sym] of map) {
      while (num >= val) {
        res += sym;
        num -= val;
      }
    }
    return res;
  }

  function primeFactorsMap(n) {
    const factors = {};
    let d = 2;
    let temp = n;
    while (temp > 1) {
      while (temp % d === 0) {
        factors[d] = (factors[d] || 0) + 1;
        temp /= d;
      }
      d++;
    }
    return factors;
  }

  function formatPrimeFactors(factors) {
    return Object.keys(factors)
      .map(Number)
      .sort((a, b) => a - b)
      .map((p) => (factors[p] === 1 ? `${p}` : `${p}^${factors[p]}`))
      .join(' × ');
  }

  function roundToSf(num, sf) {
    if (num === 0) return 0;
    return Number(num.toPrecision(sf));
  }

  // ---------------------------------------------------------------------------
  // 2. UNIVERSAL MARK-SCHEME EVALUATOR & NORMALIZERS (EXPOSED GLOBALLY)
  // ---------------------------------------------------------------------------
  function showToast(msg) {
    try {
      const el = document.getElementById('toast-banner');
      if (!el) return;
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(global._y10ToastTimer);
      global._y10ToastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
    } catch (e) {}
  }

  function normalizeTextAnswer(val) {
    return String(val ?? '')
      .trim()
      .toLowerCase()
      .replace(/^[a-z]\s*=\s*/, '')
      .replace(/−|–|—/g, '-')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/π/g, 'pi')
      .replace(/sqrt\s*\(([^)]+)\)/g, '√($1)')
      .replace(/sqrt\s*([0-9]+(?:\.[0-9]+)?)/g, '√$1')
      .replace(/°/g, '')
      .replace(/hk\$|£|\$|€|¥/gi, '')
      .replace(/(?:cm[²³23]?|m[²³23]?|mm[²³23]?|g\/cm[³3]?|n\/m[²2]?|m\/s|km\/h|km|m|kg|g|litres?|l|ml|seconds?|minutes?|hours?|days?|cells?|cubes?|sides?)$/i, '')
      .replace(/%/g, '')
      .replace(/\s+/g, '');
  }

  const normalizeMathStr = normalizeTextAnswer;

  function evalSurdExpression(cleaned) {
    if (!cleaned.includes('√')) return NaN;
    const jsExpr = cleaned
      .replace(/(\d)(√)/g, '$1*$2')
      .replace(/√\(([^)]+)\)/g, 'Math.sqrt($1)')
      .replace(/√([0-9]+(?:\.[0-9]+)?)/g, 'Math.sqrt($1)');
    if (/[^0-9+\-*/().Mathsqrt]/.test(jsExpr)) return NaN;
    try {
      const val = Function(`"use strict"; return (${jsExpr});`)();
      return typeof val === 'number' && Number.isFinite(val) ? val : NaN;
    } catch {
      return NaN;
    }
  }

  function parseNumericValue(str) {
    const rawTrimmed = String(str ?? '').trim().replace(/,/g, '');
    const mixedSpaceMatch = rawTrimmed.match(/^(-?\d+)\s+(\d+)\/(\d+)$/);
    if (mixedSpaceMatch) {
      const whole = Number(mixedSpaceMatch[1]);
      const num = Number(mixedSpaceMatch[2]);
      const den = Number(mixedSpaceMatch[3]);
      if (!den) return NaN;
      return whole >= 0 ? whole + num / den : whole - num / den;
    }

    const cleaned = normalizeTextAnswer(str).replace(/,/g, '');
    if (!cleaned) return NaN;

    if (cleaned.includes('√')) {
      const surdVal = evalSurdExpression(cleaned);
      if (Number.isFinite(surdVal)) return surdVal;
    }

    const mixedPlusMatch = cleaned.match(/^(-?\d+)\+(\d+)\/(\d+)$/);
    if (mixedPlusMatch) {
      const whole = Number(mixedPlusMatch[1]);
      const num = Number(mixedPlusMatch[2]);
      const den = Number(mixedPlusMatch[3]);
      if (!den) return NaN;
      return whole >= 0 ? whole + num / den : whole - num / den;
    }

    const fracMatch = cleaned.match(/^(-?\d+)\/(-?\d+)$/);
    if (fracMatch) {
      const num = Number(fracMatch[1]);
      const den = Number(fracMatch[2]);
      return den ? num / den : NaN;
    }

    const piExpr = cleaned.replace(/\*/g, '');
    if (piExpr === 'pi') return Math.PI;
    const piMult = piExpr.match(/^(-?\d*\.?\d*)pi$/);
    if (piMult) {
      const coeff = piMult[1] === '' || piMult[1] === '+' ? 1 : (piMult[1] === '-' ? -1 : Number(piMult[1]));
      return coeff * Math.PI;
    }
    const piDiv = piExpr.match(/^(-?\d*\.?\d*)pi\/(-?\d*\.?\d*)$/);
    if (piDiv) {
      const num = (piDiv[1] === '' ? 1 : Number(piDiv[1])) * Math.PI;
      const den = Number(piDiv[2]);
      return den ? num / den : NaN;
    }

    const sciMatch = cleaned.match(/^(-?\d*\.?\d+)(?:e|x10\^|\*10\^)\(?([+-]?\d+)\)?$/);
    if (sciMatch) {
      return Number(sciMatch[1]) * Math.pow(10, Number(sciMatch[2]));
    }

    if (cleaned.includes('^') && /^[0-9^*()+-]+$/.test(cleaned)) {
      try {
        const powJs = cleaned.replace(/\^/g, '**');
        const val = Function(`"use strict"; return (${powJs});`)();
        if (typeof val === 'number' && Number.isFinite(val)) return val;
      } catch {}
    }

    const direct = Number(cleaned);
    return Number.isFinite(direct) ? direct : NaN;
  }

  function checkStrictRounding(userRaw, expected, strictDp, strictSf) {
    if (userRaw && typeof userRaw === 'object' && !Array.isArray(userRaw)) {
      const q = userRaw;
      const inp = expected;
      if (!q.exact && typeof q.strictDp !== 'number' && typeof q.strictSf !== 'number') return null;
      const expPrimary = Array.isArray(q.expected) ? q.expected[0] : q.expected;
      if (typeof q.strictDp === 'number' || typeof q.strictSf === 'number') {
        return checkStrictRounding(inp, expPrimary, q.strictDp, q.strictSf);
      }
      const clean = String(inp).trim().replace(/\s+/g, '');
      const expectedList = Array.isArray(q.expected) ? q.expected : [q.expected];
      return expectedList.some((exp) => clean === String(exp).trim());
    }

    const expPrimary = Array.isArray(expected) ? expected[0] : expected;
    const uClean = String(userRaw).trim().replace(/,/g, '').replace(/[°£$%]/g, '');
    const eClean = String(expPrimary).trim().replace(/,/g, '').replace(/[°£$%]/g, '');
    const uVal = Number(uClean);
    const eVal = Number(eClean);

    if (!uClean || Number.isNaN(uVal) || Number.isNaN(eVal)) return false;
    if (Math.abs(uVal - eVal) > 1e-6) return false;

    if (typeof strictDp === 'number') {
      const parts = uClean.replace(/^-/, '').split('.');
      const decimals = parts[1] ? parts[1].length : 0;
      return decimals === strictDp;
    }

    if (typeof strictSf === 'number') {
      const absStr = uClean.replace(/^-/, '');
      if (absStr.includes('.')) {
        const sigStr = absStr.replace('.', '').replace(/^0+/, '');
        return sigStr.length === strictSf;
      }
      const strippedTrailing = absStr.replace(/0+$/, '');
      return strippedTrailing.length <= strictSf;
    }

    return true;
  }

  function checkEquivalentAnswer(userInput, expected, kind = 'auto', tol = 0.05, exact = false) {
    if (typeof kind === 'number') {
      tol = kind;
      kind = 'auto';
    }
    const effectiveTol = typeof tol === 'number' ? tol : 0.05;

    if (exact || (typeof global.currentQuestion !== 'undefined' && global.currentQuestion && global.currentQuestion.exact)) {
      const clean = String(userInput).trim().replace(/\s+/g, '');
      const expectedList = Array.isArray(expected) ? expected : [expected];
      return expectedList.some((exp) => clean === String(exp).trim());
    }
    const uNorm = normalizeTextAnswer(userInput);
    const expectedList = Array.isArray(expected) ? expected : [expected];
    for (const exp of expectedList) {
      const eNorm = normalizeTextAnswer(exp);
      if (uNorm === eNorm) return true;
      if (kind !== 'text') {
        const uNum = parseNumericValue(userInput);
        const eNum = parseNumericValue(exp);
        if (Number.isFinite(uNum) && Number.isFinite(eNum) && Math.abs(uNum - eNum) <= effectiveTol) {
          return true;
        }
      }
    }
    return false;
  }

  function evaluateStudentAnswer(userRaw, expected, qObj = {}) {
    if (typeof qObj === 'number') {
      qObj = { tolerance: qObj };
    }
    const primaryExpected = Array.isArray(expected) ? expected[0] : expected;
    const uNorm = normalizeMathStr(userRaw);
    const eNorm = normalizeMathStr(primaryExpected);

    if (!uNorm) {
      return { status: 'near_miss', reason: 'Enter an answer before submitting.' };
    }

    // 1. Strict simplified fraction check
    if (qObj.strictFraction && eNorm.includes('/')) {
      if (uNorm === eNorm) return { status: 'correct' };

      const fracMatch = uNorm.match(/^(-?\d+)\/(-?\d+)$/);
      if (fracMatch) {
        const num = parseInt(fracMatch[1], 10);
        const den = parseInt(fracMatch[2], 10);
        if (den === 0) return { status: 'wrong' };

        const normSignNum = den < 0 ? -num : num;
        const normSignDen = Math.abs(den);
        const divisor = gcd(normSignNum, normSignDen);
        const reduced = `${normSignNum / divisor}/${normSignDen / divisor}`;

        if (reduced === eNorm) {
          if (divisor > 1) {
            return {
              status: 'near_miss',
              reason: 'Right value, but simplify the fraction completely!'
            };
          }
          return { status: 'correct' };
        }
      } else {
        const uVal = parseNumericValue(userRaw);
        const eVal = parseNumericValue(primaryExpected);
        if (!Number.isNaN(uVal) && !Number.isNaN(eVal) && Math.abs(uVal - eVal) < 1e-4) {
          return {
            status: 'near_miss',
            reason: `Write your answer as a simplified fraction (e.g. ${primaryExpected}), not a decimal.`
          };
        }
      }
      return { status: 'wrong' };
    }

    // 2. Strict rounding check (1 d.p., 2 d.p., 3 s.f.)
    if (typeof qObj.strictDp === 'number' || typeof qObj.strictSf === 'number') {
      if (checkStrictRounding(userRaw, primaryExpected, qObj.strictDp, qObj.strictSf)) {
        return { status: 'correct' };
      }
      const uVal = parseNumericValue(userRaw);
      const eVal = parseNumericValue(primaryExpected);
      if (!Number.isNaN(uVal) && !Number.isNaN(eVal) && Math.abs(uVal - eVal) < 0.05) {
        const targetFmt = typeof qObj.strictSf === 'number'
          ? `${qObj.strictSf} s.f.`
          : `${qObj.strictDp} d.p.`;
        return {
          status: 'near_miss',
          reason: `Almost! Check your rounding to ${targetFmt}.`
        };
      }
      return { status: 'wrong' };
    }

    // 3. Prime factorisation index-form check (validates prime bases + index notation)
    if (qObj.requireIndexForm) {
      const uVal = parseNumericValue(userRaw);
      const eVal = parseNumericValue(primaryExpected);
      if (Number.isFinite(uVal) && Number.isFinite(eVal) && Math.abs(uVal - eVal) < 1e-6) {
        const cleanedExpr = uNorm.replace(/×/g, '*');
        const terms = cleanedExpr.split('*').filter(Boolean);
        const allPrimeBases = terms.length > 0 && terms.every((t) => {
          const m = t.match(/^(\d+)(?:\^(\d+))?$/);
          return m && isPrime(Number(m[1]));
        });
        if (!allPrimeBases) {
          return {
            status: 'near_miss',
            reason: 'Every base must be a prime number (e.g. write 4 as 2^2).'
          };
        }
        if (!cleanedExpr.includes('^') && !/[²³⁴⁵⁶⁷⁸⁹]/.test(String(userRaw))) {
          return {
            status: 'near_miss',
            reason: 'Right prime factors! Now combine repeated primes using index notation (e.g. 2^3 × 3^2).'
          };
        }
        return { status: 'correct' };
      }
      return { status: 'wrong' };
    }

    // 4. Standard numeric & algebraic equivalence
    const tol = typeof qObj.tolerance === 'number' ? qObj.tolerance : qObj.tol;
    if (checkEquivalentAnswer(userRaw, expected, 'auto', tol)) {
      return { status: 'correct' };
    }

    return { status: 'wrong' };
  }

  // Expose core helpers globally if not already provided
  if (typeof global.showToast !== 'function') global.showToast = showToast;
  if (typeof global.normalizeTextAnswer !== 'function') global.normalizeTextAnswer = normalizeTextAnswer;
  if (typeof global.normalizeMathStr !== 'function') global.normalizeMathStr = normalizeMathStr;
  if (typeof global.parseNumericValue !== 'function') global.parseNumericValue = parseNumericValue;
  if (typeof global.checkStrictRounding !== 'function') global.checkStrictRounding = checkStrictRounding;
  if (typeof global.checkEquivalentAnswer !== 'function') global.checkEquivalentAnswer = checkEquivalentAnswer;
  global.evaluateStudentAnswer = evaluateStudentAnswer;
  global.evaluateNumberAnswer = evaluateStudentAnswer;

  // ---------------------------------------------------------------------------
  // 3. INLINE SVG EXAM DIAGRAMS (SHARED ACROSS QUESTION BANKS)
  // ---------------------------------------------------------------------------
  const sharedSvgs = {
    svgDynamicSector(r, deg) {
      const clamped = Math.max(20, Math.min(340, deg));
      const cx = 130, cy = 74, rad = 46;
      const startX = cx + rad, startY = cy;
      const angRad = (-clamped * Math.PI) / 180;
      const endX = cx + rad * Math.cos(angRad), endY = cy + rad * Math.sin(angRad);
      const largeArc = clamped > 180 ? 1 : 0;
      const midRad = (-clamped / 2 * Math.PI) / 180;
      const lx = cx + 22 * Math.cos(midRad), ly = cy + 22 * Math.sin(midRad);
      return `<svg viewBox="0 0 260 150" class="w-full max-w-xs">
        <circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="#334155" stroke-width="1.4" stroke-dasharray="3 3"/>
        <path d="M ${cx},${cy} L ${startX.toFixed(1)},${startY.toFixed(1)} A ${rad},${rad} 0 ${largeArc},0 ${endX.toFixed(1)},${endY.toFixed(1)} Z" fill="#0d9488" fill-opacity="0.38" stroke="#2dd4bf" stroke-width="2.4"/>
        <circle cx="${cx}" cy="${cy}" r="3" fill="#fbbf24"/>
        <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" fill="#fde68a" font-size="11" font-weight="800" text-anchor="middle">${deg}°</text>
        <text x="${cx}" y="138" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">Sector • r = ${r} cm • θ = ${deg}°</text>
      </svg>`;
    },
    svgCalcTriangle(aLabel, bLabel, angleDeg) {
      const isObtuse = angleDeg > 90;
      const pts = isObtuse ? '72,116 226,116 52,32' : '52,116 226,116 112,30';
      const angTextX = isObtuse ? '92' : '80';
      return `<svg viewBox="0 0 280 148" class="w-full max-w-xs">
        <polygon points="${pts}" fill="#4f46e5" fill-opacity="0.28" stroke="#818cf8" stroke-width="2.4"/>
        <path d="M 94,116 A 24,24 0 0,0 84,95" fill="none" stroke="#fbbf24" stroke-width="2"/>
        <text x="${angTextX}" y="108" fill="#fde68a" font-size="11" font-weight="800">${angleDeg}°</text>
        <text x="145" y="134" fill="#f8fafc" font-size="12" font-weight="700" text-anchor="middle">${bLabel}</text>
        <text x="66" y="72" fill="#5eead4" font-size="12" font-weight="700" text-anchor="end">${aLabel}</text>
      </svg>`;
    },
    svgRightTriangle(adjLabel, oppLabel, hypLabel, angleLabel = '') {
      return `<svg viewBox="0 0 280 145" class="w-full max-w-xs">
        <polygon points="45,115 225,115 225,28" fill="#0f766e" fill-opacity="0.35" stroke="#2dd4bf" stroke-width="2.4"/>
        <rect x="213" y="103" width="12" height="12" fill="none" stroke="#fbbf24" stroke-width="1.6"/>
        <text x="135" y="133" fill="#f8fafc" font-size="12" font-weight="700" text-anchor="middle">${adjLabel}</text>
        <text x="234" y="75" fill="#f8fafc" font-size="12" font-weight="700" text-anchor="start">${oppLabel}</text>
        <text x="122" y="64" fill="#fde68a" font-size="12" font-weight="700" text-anchor="end">${hypLabel}</text>
        ${angleLabel ? `<text x="76" y="108" fill="#38bdf8" font-size="11" font-weight="700">${angleLabel}</text>` : ''}
      </svg>`;
    },
    svgNonRightTriangle(aLabel, bLabel, angleDeg) {
      return `<svg viewBox="0 0 280 145" class="w-full max-w-xs">
        <polygon points="48,116 232,116 112,28" fill="#4f46e5" fill-opacity="0.28" stroke="#818cf8" stroke-width="2.4"/>
        <path d="M 74,116 A 26,26 0 0,0 64,94" fill="none" stroke="#fbbf24" stroke-width="2"/>
        <text x="82" y="108" fill="#fde68a" font-size="11" font-weight="800">${angleDeg}°</text>
        <text x="140" y="134" fill="#f8fafc" font-size="12" font-weight="700" text-anchor="middle">${bLabel}</text>
        <text x="70" y="66" fill="#5eead4" font-size="12" font-weight="700" text-anchor="end">${aLabel}</text>
      </svg>`;
    },
    svgSector(r, deg) {
      if (deg === 90) {
        return `<svg viewBox="0 0 260 145" class="w-full max-w-xs">
          <path d="M 90,115 L 90,35 A 80,80 0 0,1 170,115 Z" fill="#0d9488" fill-opacity="0.35" stroke="#2dd4bf" stroke-width="2.4"/>
          <rect x="90" y="101" width="14" height="14" fill="none" stroke="#fbbf24" stroke-width="1.8"/>
          <text x="114" y="102" fill="#fde68a" font-size="11" font-weight="800">90°</text>
          <text x="130" y="132" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">r = ${r} cm</text>
        </svg>`;
      }
      return `<svg viewBox="0 0 260 145" class="w-full max-w-xs">
        <path d="M 55,105 A 75,75 0 0,1 205,105 Z" fill="#0d9488" fill-opacity="0.35" stroke="#2dd4bf" stroke-width="2.4"/>
        <circle cx="130" cy="105" r="3" fill="#fbbf24"/>
        <text x="130" y="92" fill="#fde68a" font-size="11" font-weight="800" text-anchor="middle">180°</text>
        <text x="168" y="124" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">r = ${r} cm</text>
      </svg>`;
    },
    svgSimilarShapes(k, smallLabel, largeLabel) {
      return `<svg viewBox="0 0 280 130" class="w-full max-w-xs">
        <rect x="28" y="56" width="52" height="38" rx="4" fill="#0d9488" fill-opacity="0.35" stroke="#2dd4bf" stroke-width="2.2"/>
        <text x="54" y="79" fill="#f8fafc" font-size="10" font-weight="800" text-anchor="middle">${smallLabel}</text>
        <text x="54" y="110" fill="#94a3b8" font-size="10" font-weight="700" text-anchor="middle">Smaller</text>
        <line x1="94" y1="75" x2="144" y2="75" stroke="#fbbf24" stroke-width="2"/>
        <polygon points="144,75 136,70 136,80" fill="#fbbf24"/>
        <text x="119" y="64" fill="#fde68a" font-size="11" font-weight="800" text-anchor="middle">SF = ×${k}</text>
        <rect x="160" y="28" width="92" height="66" rx="6" fill="#6366f1" fill-opacity="0.35" stroke="#818cf8" stroke-width="2.2"/>
        <text x="206" y="65" fill="#f8fafc" font-size="11" font-weight="800" text-anchor="middle">${largeLabel}</text>
        <text x="206" y="110" fill="#94a3b8" font-size="10" font-weight="700" text-anchor="middle">Larger</text>
      </svg>`;
    },
    svgSphere(r) {
      return `<svg viewBox="0 0 260 140" class="w-full max-w-xs">
        <circle cx="130" cy="66" r="46" fill="#0f766e" fill-opacity="0.35" stroke="#2dd4bf" stroke-width="2.2"/>
        <ellipse cx="130" cy="66" rx="46" ry="13" fill="none" stroke="#5eead4" stroke-width="1.5" stroke-dasharray="4 3"/>
        <circle cx="130" cy="66" r="3" fill="#fbbf24"/>
        <line x1="130" y1="66" x2="176" y2="66" stroke="#fbbf24" stroke-width="2"/>
        <text x="153" y="58" fill="#fde68a" font-size="11" font-weight="800" text-anchor="middle">r = ${r}</text>
        <text x="130" y="130" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">Sphere • r = ${r} cm</text>
      </svg>`;
    },
    svgIntersectingChords(a, b, c, dLabel) {
      return `<svg viewBox="0 0 260 150" class="w-full max-w-xs">
        <circle cx="130" cy="75" r="56" fill="#1e1b4b" fill-opacity="0.35" stroke="#818cf8" stroke-width="2.2"/>
        <line x1="76" y1="62" x2="184" y2="88" stroke="#2dd4bf" stroke-width="2.2"/>
        <line x1="100" y1="122" x2="156" y2="25" stroke="#fbbf24" stroke-width="2.2"/>
        <circle cx="128" cy="74" r="3.2" fill="#f8fafc"/>
        <text x="98" y="62" fill="#5eead4" font-size="11" font-weight="800">${a}</text>
        <text x="156" y="76" fill="#5eead4" font-size="11" font-weight="800">${b}</text>
        <text x="142" y="48" fill="#fde68a" font-size="11" font-weight="800">${c}</text>
        <text x="104" y="106" fill="#fde68a" font-size="11" font-weight="800">${dLabel}</text>
      </svg>`;
    },
    svgCircleTangent(angleO) {
      return `<svg viewBox="0 0 270 148" class="w-full max-w-xs">
        <circle cx="102" cy="70" r="46" fill="#1e1b4b" fill-opacity="0.35" stroke="#818cf8" stroke-width="2.2"/>
        <line x1="36" y1="116" x2="236" y2="116" stroke="#2dd4bf" stroke-width="2.4"/>
        <line x1="102" y1="70" x2="102" y2="116" stroke="#fbbf24" stroke-width="2.2"/>
        <line x1="102" y1="70" x2="215" y2="116" stroke="#38bdf8" stroke-width="2.2"/>
        <rect x="102" y="104" width="12" height="12" fill="none" stroke="#fbbf24" stroke-width="1.8"/>
        <circle cx="102" cy="70" r="3.2" fill="#fbbf24"/>
        <text x="92" y="64" fill="#f8fafc" font-size="11" font-weight="800">O</text>
        <text x="122" y="88" fill="#fde68a" font-size="11" font-weight="800">${angleO}°</text>
        <text x="182" y="110" fill="#38bdf8" font-size="11" font-weight="800">x°</text>
        <text x="136" y="136" fill="#94a3b8" font-size="10" font-weight="700" text-anchor="middle">Tangent meets radius at 90°</text>
      </svg>`;
    },
    svgBearing(deg) {
      const rad = ((deg - 90) * Math.PI) / 180;
      const x2 = 120 + 62 * Math.cos(rad);
      const y2 = 82 + 62 * Math.sin(rad);
      return `<svg viewBox="0 0 240 145" class="w-full max-w-xs">
        <line x1="120" y1="82" x2="120" y2="18" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
        <polygon points="120,14 115,24 125,24" fill="#94a3b8"/>
        <text x="120" y="12" fill="#cbd5e1" font-size="10" font-weight="800" text-anchor="middle">N</text>
        <line x1="120" y1="82" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#2dd4bf" stroke-width="2.6"/>
        <circle cx="120" cy="82" r="3.5" fill="#fbbf24"/>
        <text x="108" y="86" fill="#f8fafc" font-size="11" font-weight="800">A</text>
        <text x="${(x2 + 8).toFixed(1)}" y="${(y2 + 4).toFixed(1)}" fill="#5eead4" font-size="11" font-weight="800">B</text>
        <text x="148" y="54" fill="#fde68a" font-size="11" font-weight="800">${String(deg).padStart(3, '0')}°</text>
      </svg>`;
    },
    svgLinearGraph(m, c) {
      const ox = 130, oy = 76;
      const x1 = -4, y1 = m * x1 + c;
      const x2 = 4, y2 = m * x2 + c;
      const sx = (x) => ox + x * 22;
      const sy = (y) => oy - y * 8;
      return `<svg viewBox="0 0 260 140" class="w-full max-w-xs">
        <line x1="25" y1="${oy}" x2="235" y2="${oy}" stroke="#64748b" stroke-width="1.6"/>
        <line x1="${ox}" y1="12" x2="${ox}" y2="128" stroke="#64748b" stroke-width="1.6"/>
        <line x1="${sx(x1)}" y1="${Math.max(10, Math.min(130, sy(y1)))}" x2="${sx(x2)}" y2="${Math.max(10, Math.min(130, sy(y2)))}" stroke="#a855f7" stroke-width="2.6"/>
        <circle cx="${ox}" cy="${Math.max(16, Math.min(124, sy(c)))}" r="4" fill="#fbbf24"/>
        <text x="${ox + 8}" y="${Math.max(20, Math.min(124, sy(c) - 4))}" fill="#fde68a" font-size="10" font-weight="800">(0, ${c})</text>
        <text x="232" y="${oy - 6}" fill="#94a3b8" font-size="10" font-weight="700">x</text>
        <text x="${ox + 6}" y="20" fill="#94a3b8" font-size="10" font-weight="700">y</text>
      </svg>`;
    },
    svgProbTree(p1, p2) {
      const q1 = roundTo(1 - p1, 2);
      const q2 = roundTo(1 - p2, 2);
      return `<svg viewBox="0 0 280 145" class="w-full max-w-xs">
        <line x1="26" y1="72" x2="112" y2="38" stroke="#2dd4bf" stroke-width="2.2"/>
        <line x1="26" y1="72" x2="112" y2="106" stroke="#64748b" stroke-width="2"/>
        <line x1="112" y1="38" x2="215" y2="20" stroke="#fbbf24" stroke-width="2.2"/>
        <line x1="112" y1="38" x2="215" y2="56" stroke="#64748b" stroke-width="1.8"/>
        <line x1="112" y1="106" x2="215" y2="88" stroke="#64748b" stroke-width="1.8"/>
        <line x1="112" y1="106" x2="215" y2="124" stroke="#64748b" stroke-width="1.8"/>
        <text x="64" y="47" fill="#5eead4" font-size="10" font-weight="800">${p1}</text>
        <text x="64" y="102" fill="#94a3b8" font-size="10" font-weight="700">${q1}</text>
        <text x="160" y="23" fill="#fde68a" font-size="10" font-weight="800">${p2}</text>
        <text x="160" y="57" fill="#94a3b8" font-size="10" font-weight="700">${q2}</text>
        <text x="222" y="24" fill="#fde68a" font-size="10" font-weight="800">A &amp; B</text>
        <text x="112" y="30" fill="#f8fafc" font-size="10" font-weight="800" text-anchor="middle">A</text>
        <text x="112" y="122" fill="#94a3b8" font-size="10" font-weight="700" text-anchor="middle">A'</text>
      </svg>`;
    },
    svgPieChart(deg, label) {
      const rad = ((deg - 90) * Math.PI) / 180;
      const x = 130 + 48 * Math.cos(rad);
      const y = 72 + 48 * Math.sin(rad);
      const largeArc = deg > 180 ? 1 : 0;
      return `<svg viewBox="0 0 260 142" class="w-full max-w-xs">
        <circle cx="130" cy="72" r="48" fill="#1e293b" stroke="#475569" stroke-width="2"/>
        <path d="M 130,72 L 130,24 A 48,48 0 ${largeArc},1 ${x.toFixed(1)},${y.toFixed(1)} Z" fill="#0d9488" fill-opacity="0.5" stroke="#2dd4bf" stroke-width="2.2"/>
        <text x="130" y="135" fill="#fde68a" font-size="11" font-weight="800" text-anchor="middle">${label} • Sector Angle = ?</text>
      </svg>`;
    },
    svgVectorTriangle(oaLabel, abLabel, obLabel) {
      return `<svg viewBox="0 0 280 145" class="w-full max-w-xs">
        <polygon points="48,116 132,30 232,116" fill="#0f766e" fill-opacity="0.2" stroke="#334155" stroke-width="1.4"/>
        <line x1="48" y1="116" x2="132" y2="30" stroke="#2dd4bf" stroke-width="2.4"/>
        <line x1="132" y1="30" x2="232" y2="116" stroke="#818cf8" stroke-width="2.4"/>
        <line x1="48" y1="116" x2="232" y2="116" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="5 3"/>
        <circle cx="48" cy="116" r="3.5" fill="#f8fafc"/>
        <circle cx="132" cy="30" r="3.5" fill="#f8fafc"/>
        <circle cx="232" cy="116" r="3.5" fill="#f8fafc"/>
        <text x="36" y="122" fill="#f8fafc" font-size="11" font-weight="800">O</text>
        <text x="132" y="20" fill="#f8fafc" font-size="11" font-weight="800" text-anchor="middle">A</text>
        <text x="242" y="122" fill="#f8fafc" font-size="11" font-weight="800">B</text>
        <text x="76" y="66" fill="#5eead4" font-size="11" font-weight="800" text-anchor="end">${oaLabel}</text>
        <text x="190" y="66" fill="#a5b4fc" font-size="11" font-weight="800" text-anchor="start">${abLabel}</text>
        <text x="140" y="134" fill="#fde68a" font-size="11" font-weight="800" text-anchor="middle">${obLabel}</text>
      </svg>`;
    },
    svgCuboid3D(l, w, h) {
      return `<svg viewBox="0 0 280 145" class="w-full max-w-xs">
        <rect x="65" y="55" width="115" height="62" fill="#0d9488" fill-opacity="0.22" stroke="#2dd4bf" stroke-width="2"/>
        <polygon points="65,55 105,28 220,28 180,55" fill="#0d9488" fill-opacity="0.16" stroke="#2dd4bf" stroke-width="2"/>
        <polygon points="180,55 220,28 220,90 180,117" fill="#0d9488" fill-opacity="0.28" stroke="#2dd4bf" stroke-width="2"/>
        <line x1="105" y1="28" x2="105" y2="90" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 3"/>
        <line x1="65" y1="117" x2="105" y2="90" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 3"/>
        <line x1="105" y1="90" x2="220" y2="90" stroke="#475569" stroke-width="1.4" stroke-dasharray="4 3"/>
        <line x1="65" y1="117" x2="220" y2="28" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="5 3"/>
        <text x="122" y="133" fill="#f8fafc" font-size="11" font-weight="700" text-anchor="middle">${l} cm</text>
        <text x="208" y="114" fill="#5eead4" font-size="11" font-weight="700">${w} cm</text>
        <text x="228" y="64" fill="#f8fafc" font-size="11" font-weight="700">${h} cm</text>
        <text x="148" y="64" fill="#fde68a" font-size="11" font-weight="800">d = ?</text>
      </svg>`;
    },
    svgParabola(labelText) {
      return `<svg viewBox="0 0 260 135" class="w-full max-w-xs">
        <line x1="35" y1="112" x2="230" y2="112" stroke="#475569" stroke-width="1.5"/>
        <line x1="55" y1="16" x2="55" y2="122" stroke="#475569" stroke-width="1.5"/>
        <path d="M 78,24 Q 140,148 202,24" fill="none" stroke="#a855f7" stroke-width="2.6"/>
        <circle cx="140" cy="86" r="4.5" fill="#fbbf24"/>
        <line x1="112" y1="86" x2="168" y2="86" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="4 3"/>
        <text x="140" y="105" fill="#fde68a" font-size="10" font-weight="800" text-anchor="middle">${labelText}</text>
      </svg>`;
    },
    svgCumulativeFreq(n) {
      return `<svg viewBox="0 0 280 140" class="w-full max-w-xs">
        <line x1="48" y1="18" x2="48" y2="112" stroke="#64748b" stroke-width="1.8"/>
        <line x1="48" y1="112" x2="252" y2="112" stroke="#64748b" stroke-width="1.8"/>
        <path d="M 48,112 C 110,112 135,30 238,24" fill="none" stroke="#2dd4bf" stroke-width="2.6"/>
        <line x1="48" y1="68" x2="142" y2="68" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 3"/>
        <line x1="142" y1="68" x2="142" y2="112" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="42" y="28" fill="#cbd5e1" font-size="10" font-weight="800" text-anchor="end">N=${n}</text>
        <text x="42" y="72" fill="#fde68a" font-size="10" font-weight="800" text-anchor="end">?</text>
        <text x="142" y="128" fill="#5eead4" font-size="10" font-weight="800" text-anchor="middle">Median</text>
      </svg>`;
    },
    svgBagCounters(c1Name, n1, c1Hex, c2Name, n2, c2Hex) {
      const dots1 = Array.from({ length: Math.min(n1, 6) }, (_, i) =>
        `<circle cx="${72 + (i % 3) * 24}" cy="${56 + Math.floor(i / 3) * 24}" r="8" fill="${c1Hex}" stroke="#f8fafc" stroke-width="1.2"/>`
      ).join('');
      const dots2 = Array.from({ length: Math.min(n2, 6) }, (_, i) =>
        `<circle cx="${164 + (i % 3) * 24}" cy="${56 + Math.floor(i / 3) * 24}" r="8" fill="${c2Hex}" stroke="#f8fafc" stroke-width="1.2"/>`
      ).join('');
      return `<svg viewBox="0 0 280 125" class="w-full max-w-xs">
        <rect x="34" y="20" width="212" height="82" rx="16" fill="#0f172a" stroke="#475569" stroke-width="2"/>
        ${dots1}${dots2}
        <text x="140" y="118" fill="#cbd5e1" font-size="11" font-weight="700" text-anchor="middle">${n1} ${c1Name} • ${n2} ${c2Name} (No Replacement)</text>
      </svg>`;
    },
    svgVennDiagram(onlyA, both, onlyB, outside, labelA = 'A', labelB = 'B') {
      return `<svg viewBox="0 0 280 145" class="w-full max-w-xs">
        <rect x="14" y="12" width="252" height="122" rx="10" fill="#0f172a" stroke="#475569" stroke-width="1.8"/>
        <circle cx="110" cy="73" r="44" fill="#0d9488" fill-opacity="0.28" stroke="#2dd4bf" stroke-width="2"/>
        <circle cx="170" cy="73" r="44" fill="#6366f1" fill-opacity="0.28" stroke="#818cf8" stroke-width="2"/>
        <text x="78" y="34" fill="#5eead4" font-size="11" font-weight="800">${labelA}</text>
        <text x="196" y="34" fill="#a5b4fc" font-size="11" font-weight="800">${labelB}</text>
        <text x="90" y="77" fill="#f8fafc" font-size="13" font-weight="700" text-anchor="middle">${onlyA}</text>
        <text x="140" y="77" fill="#fde68a" font-size="13" font-weight="800" text-anchor="middle">${both}</text>
        <text x="190" y="77" fill="#f8fafc" font-size="13" font-weight="700" text-anchor="middle">${onlyB}</text>
        <text x="242" y="122" fill="#94a3b8" font-size="12" font-weight="700" text-anchor="middle">${outside}</text>
      </svg>`;
    },
    svgCircleTheorem(centerDeg, circumLabel) {
      return `<svg viewBox="0 0 260 150" class="w-full max-w-xs">
        <circle cx="130" cy="76" r="56" fill="#1e1b4b" fill-opacity="0.4" stroke="#818cf8" stroke-width="2.2"/>
        <circle cx="130" cy="76" r="3.5" fill="#fbbf24"/>
        <polygon points="90,115 170,115 130,76" fill="none" stroke="#fbbf24" stroke-width="2"/>
        <polygon points="90,115 170,115 130,20" fill="none" stroke="#38bdf8" stroke-width="2"/>
        <text x="130" y="102" fill="#fde68a" font-size="11" font-weight="800" text-anchor="middle">${centerDeg}</text>
        <text x="130" y="42" fill="#38bdf8" font-size="11" font-weight="800" text-anchor="middle">${circumLabel}</text>
      </svg>`;
    },
    svgCyclicQuad(oppDeg, xLabel = 'x°') {
      return `<svg viewBox="0 0 260 150" class="w-full max-w-xs">
        <circle cx="130" cy="76" r="54" fill="#1e1b4b" fill-opacity="0.35" stroke="#818cf8" stroke-width="2"/>
        <polygon points="92,40 176,46 164,116 82,102" fill="#0f766e" fill-opacity="0.28" stroke="#2dd4bf" stroke-width="2.2"/>
        <text x="98" y="56" fill="#fde68a" font-size="11" font-weight="800">${oppDeg}°</text>
        <text x="150" y="104" fill="#38bdf8" font-size="11" font-weight="800">${xLabel}</text>
      </svg>`;
    },
    svgBoxPlot(minV, lq, med, uq, maxV) {
      return `<svg viewBox="0 0 280 105" class="w-full max-w-xs">
        <line x1="25" y1="82" x2="255" y2="82" stroke="#475569" stroke-width="1.5"/>
        <line x1="45" y1="45" x2="90" y2="45" stroke="#2dd4bf" stroke-width="2.2"/>
        <line x1="45" y1="35" x2="45" y2="55" stroke="#2dd4bf" stroke-width="2.2"/>
        <rect x="90" y="28" width="95" height="34" fill="#0d9488" fill-opacity="0.35" stroke="#2dd4bf" stroke-width="2.2"/>
        <line x1="142" y1="28" x2="142" y2="62" stroke="#fbbf24" stroke-width="2.6"/>
        <line x1="185" y1="45" x2="235" y2="45" stroke="#2dd4bf" stroke-width="2.2"/>
        <line x1="235" y1="35" x2="235" y2="55" stroke="#2dd4bf" stroke-width="2.2"/>
        <text x="45" y="96" fill="#cbd5e1" font-size="10" font-weight="700" text-anchor="middle">${minV}</text>
        <text x="90" y="96" fill="#5eead4" font-size="10" font-weight="700" text-anchor="middle">LQ=${lq}</text>
        <text x="142" y="19" fill="#fde68a" font-size="10" font-weight="700" text-anchor="middle">Med=${med}</text>
        <text x="185" y="96" fill="#5eead4" font-size="10" font-weight="700" text-anchor="middle">UQ=${uq}</text>
        <text x="235" y="96" fill="#cbd5e1" font-size="10" font-weight="700" text-anchor="middle">${maxV}</text>
      </svg>`;
    },
    svgHistogramBar(widthLabel, fdLabel) {
      return `<svg viewBox="0 0 280 135" class="w-full max-w-xs">
        <line x1="36" y1="18" x2="36" y2="108" stroke="#64748b" stroke-width="1.8"/>
        <line x1="36" y1="108" x2="256" y2="108" stroke="#64748b" stroke-width="1.8"/>
        <rect x="65" y="34" width="120" height="74" fill="#6366f1" fill-opacity="0.45" stroke="#818cf8" stroke-width="2.2"/>
        <text x="125" y="75" fill="#f8fafc" font-size="11" font-weight="800" text-anchor="middle">Area = Frequency</text>
        <text x="125" y="124" fill="#fde68a" font-size="11" font-weight="700" text-anchor="middle">Class width = ${widthLabel}</text>
        <text x="30" y="38" fill="#38bdf8" font-size="10" font-weight="700" text-anchor="end">FD=${fdLabel}</text>
      </svg>`;
    },
    svgConeOrSphere(titleText, dimText) {
      return `<svg viewBox="0 0 260 140" class="w-full max-w-xs">
        <ellipse cx="130" cy="102" rx="46" ry="12" fill="#0f766e" fill-opacity="0.45" stroke="#2dd4bf" stroke-width="2"/>
        <line x1="84" y1="102" x2="130" y2="24" stroke="#2dd4bf" stroke-width="2.2"/>
        <line x1="176" y1="102" x2="130" y2="24" stroke="#2dd4bf" stroke-width="2.2"/>
        <line x1="130" y1="24" x2="130" y2="102" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="130" y="130" fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle">${titleText} • ${dimText}</text>
      </svg>`;
    },
    svgParallelLines(givenDeg, givenPos, xPos) {
      const coords = {
        'top-TR': { x: 196, y: 27, arc: 'M 193,36 A 18,18 0 0,0 188,24' },
        'top-TL': { x: 152, y: 26, arc: 'M 188,24 A 18,18 0 0,0 157,36' },
        'top-BL': { x: 151, y: 52, arc: 'M 157,36 A 18,18 0 0,0 162,48' },
        'top-BR': { x: 194, y: 53, arc: 'M 162,48 A 18,18 0 0,0 193,36' },
        'bot-TR': { x: 129, y: 89, arc: 'M 125,98 A 18,18 0 0,0 120,86' },
        'bot-TL': { x: 85, y: 88, arc: 'M 120,86 A 18,18 0 0,0 89,98' },
        'bot-BL': { x: 84, y: 114, arc: 'M 89,98 A 18,18 0 0,0 94,110' },
        'bot-BR': { x: 126, y: 115, arc: 'M 94,110 A 18,18 0 0,0 125,98' }
      };
      const g = coords[givenPos] || coords['top-BL'];
      const u = coords[xPos] || coords['bot-TR'];
      return `<svg viewBox="0 0 280 138" class="w-full max-w-xs">
        <line x1="25" y1="36" x2="255" y2="36" stroke="#38bdf8" stroke-width="2.4"/>
        <line x1="25" y1="98" x2="255" y2="98" stroke="#38bdf8" stroke-width="2.4"/>
        <polyline points="50,31 58,36 50,41" fill="none" stroke="#38bdf8" stroke-width="2"/>
        <polyline points="50,93 58,98 50,103" fill="none" stroke="#38bdf8" stroke-width="2"/>
        <line x1="78" y1="124" x2="202" y2="12" stroke="#fbbf24" stroke-width="2.4"/>
        <path d="${g.arc}" fill="none" stroke="#fde68a" stroke-width="1.8"/>
        <path d="${u.arc}" fill="none" stroke="#34d399" stroke-width="1.8"/>
        <text x="${g.x}" y="${g.y}" fill="#fde68a" font-size="12" font-weight="800" text-anchor="middle">${givenDeg}°</text>
        <text x="${u.x}" y="${u.y}" fill="#34d399" font-size="12" font-weight="800" text-anchor="middle">x°</text>
      </svg>`;
    },
    svgCircleArea(val, isDiameter) {
      return `<svg viewBox="0 0 240 136" class="w-full max-w-xs">
        <circle cx="120" cy="68" r="48" fill="#0f766e" fill-opacity="0.28" stroke="#2dd4bf" stroke-width="2.4"/>
        <circle cx="120" cy="68" r="3" fill="#fbbf24"/>
        ${isDiameter
          ? `<line x1="72" y1="68" x2="168" y2="68" stroke="#fbbf24" stroke-width="2.4"/>
             <text x="120" y="60" fill="#fde68a" font-size="12" font-weight="800" text-anchor="middle">d = ${val} cm</text>`
          : `<line x1="120" y1="68" x2="168" y2="68" stroke="#fbbf24" stroke-width="2.4"/>
             <text x="144" y="60" fill="#fde68a" font-size="12" font-weight="800" text-anchor="middle">r = ${val} cm</text>`
        }
      </svg>`;
    }
  };

  Object.entries(sharedSvgs).forEach(([fnName, fn]) => {
    if (typeof global[fnName] !== 'function') global[fnName] = fn;
  });

  // ---------------------------------------------------------------------------
  // 4. UNIFIED NUMBER & FDP QUESTION BANK (YEAR 4 – IGCSE GRADE 9 • 52 OBJECTIVES)
  // ---------------------------------------------------------------------------
  const UNIFIED_NUMBER_BANK = [
    // ==================== YEAR 4 ====================
    {
      id: 'y4-num-place-value-rounding',
      domain: 'Number',
      years: [4, 5],
      gradeNum: 1,
      gradeLabel: 'Year 4',
      unit: 'Year 4 • Place Value & Rounding',
      topic: '4-Digit Place Value, Rounding & Counting Through Zero',
      tier: 'foundation',
      title: '4-Digit Place Value, Rounding & Negative Counting',
      syllabus: 'Recognise place value in 4-digit numbers, find 1,000 more/less, round to nearest 10/100/1,000, round 1 d.p. decimals to whole numbers, and count backwards through zero.',
      generate() {
        const mode = pickMode(this, ['pv_digit', 'more_less_1000', 'round_4d', 'round_dec', 'count_neg']);
        if (mode === 'pv_digit') {
          const d = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
          const num = Number(d.join(''));
          const cols = ['thousands', 'hundreds', 'tens', 'ones'];
          const mults = [1000, 100, 10, 1];
          const idx = randInt(0, 3);
          const ans = d[idx] * mults[idx];
          return {
            mode: 'free',
            prompt: `What is the value of the digit <strong>${d[idx]}</strong> in <strong>${commaNum(num)}</strong>?`,
            expected: [String(ans)],
            displayAnswer: commaNum(ans),
            formatHint: 'Enter a whole number.',
            hint: `The digit ${d[idx]} is in the ${cols[idx]} column.`,
            solution: `${d[idx]} in the ${cols[idx]} column = <strong>${commaNum(ans)}</strong>.`
          };
        }
        if (mode === 'more_less_1000') {
          const num = randInt(1250, 8750);
          const isMore = Math.random() < 0.5;
          const ans = isMore ? num + 1000 : num - 1000;
          return {
            mode: 'free',
            prompt: `What is <strong>1,000 ${isMore ? 'more' : 'less'}</strong> than <strong>${commaNum(num)}</strong>?`,
            expected: [String(ans)],
            displayAnswer: commaNum(ans),
            formatHint: 'Enter a whole number.',
            hint: `${isMore ? 'Add 1 to' : 'Subtract 1 from'} the thousands digit.`,
            solution: `${commaNum(num)} ${isMore ? '+' : '−'} 1,000 = <strong>${commaNum(ans)}</strong>.`
          };
        }
        if (mode === 'round_dec') {
          const whole = randInt(2, 35);
          const tenths = randInt(1, 9);
          const raw = `${whole}.${tenths}`;
          const ans = Math.round(Number(raw));
          return {
            mode: 'free',
            prompt: `Round <strong>${raw}</strong> to the nearest <strong>whole number</strong>.`,
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: tenths >= 5 ? `The tenths digit is ${tenths} (5 or more), so round up.` : `The tenths digit is ${tenths} (less than 5), so round down.`,
            solution: `${raw} rounded to the nearest whole number is <strong>${ans}</strong>.`
          };
        }
        if (mode === 'count_neg') {
          const start = randInt(2, 7);
          const step = randInt(5, 11);
          const ans = start - step;
          return {
            mode: 'free',
            prompt: `Count backwards <strong>${step}</strong> steps from <strong>${start}</strong>. What number do you land on?`,
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter an integer (include − if negative).',
            hint: `From ${start} down to 0 is ${start} steps; keep counting ${step - start} steps below 0.`,
            solution: `${start} − ${step} = <strong>${ans}</strong>.`
          };
        }
        const num = randInt(1240, 8760);
        const base = pickFresh(this, 'y4_rnd_b', [10, 100, 1000]);
        const ans = Math.round(num / base) * base;
        return {
          mode: 'free',
          prompt: `Round <strong>${commaNum(num)}</strong> to the nearest <strong>${commaNum(base)}</strong>.`,
          expected: [String(ans)],
          displayAnswer: commaNum(ans),
          formatHint: 'Enter a whole number.',
          hint: `Look at the digit immediately right of the ${commaNum(base)}s place.`,
          solution: `${commaNum(num)} rounded to the nearest ${commaNum(base)} is <strong>${commaNum(ans)}</strong>.`
        };
      }
    },
    {
      id: 'y4-num-four-operations',
      domain: 'Number',
      years: [4, 5],
      gradeNum: 1,
      gradeLabel: 'Year 4',
      unit: 'Year 4 • Addition, Subtraction & Multiplication',
      topic: '4-Digit Addition/Subtraction & 12×12 Multiplication Facts',
      tier: 'foundation',
      title: '4-Digit Addition/Subtraction & Multiplication/Division Facts',
      syllabus: 'Add and subtract numbers up to 4 digits, recall multiplication and division facts up to 12 × 12, and multiply 3 single-digit numbers.',
      generate() {
        const mode = pickMode(this, ['add_4d', 'sub_4d', 'times_12', 'div_12', 'triple_mul']);
        if (mode === 'add_4d') {
          const a = randInt(1450, 4890), b = randInt(1120, 4650);
          const ans = a + b;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${commaNum(a)} + ${commaNum(b)}</strong>`,
            expected: [String(ans)],
            displayAnswer: commaNum(ans),
            formatHint: 'Enter a whole number.',
            hint: 'Add ones, tens, hundreds, and thousands carefully (carrying where needed).',
            solution: `${commaNum(a)} + ${commaNum(b)} = <strong>${commaNum(ans)}</strong>.`
          };
        }
        if (mode === 'sub_4d') {
          const a = randInt(4500, 9200), b = randInt(1250, 4100);
          const ans = a - b;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${commaNum(a)} − ${commaNum(b)}</strong>`,
            expected: [String(ans)],
            displayAnswer: commaNum(ans),
            formatHint: 'Enter a whole number.',
            hint: 'Subtract column by column from right to left, exchanging when needed.',
            solution: `${commaNum(a)} − ${commaNum(b)} = <strong>${commaNum(ans)}</strong>.`
          };
        }
        if (mode === 'triple_mul') {
          const a = randInt(2, 6), b = randInt(2, 5), c = randInt(3, 8);
          const ans = a * b * c;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a} × ${b} × ${c}</strong>`,
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `Multiply ${a} × ${b} = ${a * b} first, then multiply by ${c}.`,
            solution: `(${a} × ${b}) × ${c} = ${a * b} × ${c} = <strong>${ans}</strong>.`
          };
        }
        const f1 = randInt(6, 12), f2 = randInt(4, 12);
        const prod = f1 * f2;
        if (mode === 'div_12') {
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${prod} ÷ ${f1}</strong>`,
            expected: [String(f2)],
            displayAnswer: String(f2),
            formatHint: 'Enter a whole number.',
            hint: `Think: what number multiplied by ${f1} gives ${prod}?`,
            solution: `${prod} ÷ ${f1} = <strong>${f2}</strong>.`
          };
        }
        return {
          mode: 'free',
          prompt: `Calculate: <strong>${f1} × ${f2}</strong>`,
          expected: [String(prod)],
          displayAnswer: String(prod),
          formatHint: 'Enter a whole number.',
          hint: `Use your ${f1} times table.`,
          solution: `${f1} × ${f2} = <strong>${prod}</strong>.`
        };
      }
    },
    {
      id: 'y4-fdp-fractions-decimals',
      domain: 'Number',
      years: [4, 5],
      gradeNum: 1,
      gradeLabel: 'Year 4',
      unit: 'Year 4 • Fractions & Decimals',
      topic: 'Fractions of Quantities, Same-Denominator Ops & Tenths/Hundredths',
      tier: 'foundation',
      title: 'Fractions of Amounts, Same-Denominator Sums & Tenths/Hundredths',
      syllabus: 'Calculate fractions of quantities, add/subtract same-denominator fractions, write tenths/hundredths as decimals, and divide by 10 or 100.',
      generate() {
        const mode = pickMode(this, ['frac_of_amt', 'same_den', 'tenths_hundredths', 'div_10_100']);
        if (mode === 'frac_of_amt') {
          const den = pickFresh(this, 'y4_f_den', [3, 4, 5, 6, 8, 10]);
          const num = randInt(2, den - 1);
          const total = den * randInt(3, 11);
          const ans = (total / den) * num;
          return {
            mode: 'free',
            prompt: `Calculate <strong>${num}/${den}</strong> of <strong>${total}</strong>.`,
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `First find 1/${den} of ${total} (${total} ÷ ${den} = ${total / den}), then multiply by ${num}.`,
            solution: `(${total} ÷ ${den}) × ${num} = ${total / den} × ${num} = <strong>${ans}</strong>.`
          };
        }
        if (mode === 'same_den') {
          const den = pickFresh(this, 'y4_sd_den', [5, 7, 8, 9, 10, 12]);
          const isSub = Math.random() < 0.5;
          let a = randInt(2, den - 1), b = randInt(1, den - 2);
          if (isSub && a <= b) { a = den - 1; b = randInt(1, den - 3); }
          const resN = isSub ? a - b : a + b;
          const g = gcd(resN, den);
          const simpNum = resN / g;
          const simpDen = den / g;
          const simp = simpDen === 1 ? String(simpNum) : `${simpNum}/${simpDen}`;
          const unsimp = `${resN}/${den}`;
          return {
            mode: 'free',
            prompt: `Calculate <strong>${a}/${den} ${isSub ? '−' : '+'} ${b}/${den}</strong>.`,
            expected: g > 1 ? [simp, unsimp] : [unsimp],
            displayAnswer: g > 1 ? `${unsimp} (or ${simp})` : unsimp,
            formatHint: 'Enter a fraction (e.g. 5/8).',
            hint: `Keep the denominator ${den} the same and ${isSub ? 'subtract' : 'add'} the numerators.`,
            solution: `${a}/${den} ${isSub ? '−' : '+'} ${b}/${den} = <strong>${unsimp}</strong>${g > 1 ? ` = <strong>${simp}</strong>` : ''}.`
          };
        }
        if (mode === 'tenths_hundredths') {
          const isHundredths = Math.random() < 0.55;
          if (isHundredths) {
            const num = pickFresh(this, 'y4_hun', [3, 7, 9, 13, 27, 45, 68, 84]);
            const ans = (num / 100).toFixed(2);
            return {
              mode: 'free',
              prompt: `Write the fraction <strong>${num}/100</strong> as a <strong>decimal</strong>.`,
              expected: [ans, String(Number(ans))],
              displayAnswer: ans,
              formatHint: 'Enter a decimal (e.g. 0.07).',
              hint: `Divide ${num} by 100 (move digits 2 places right).`,
              solution: `${num}/100 = <strong>${ans}</strong>.`
            };
          }
          const num = randInt(1, 9);
          const ans = (num / 10).toFixed(1);
          return {
            mode: 'free',
            prompt: `Write the fraction <strong>${num}/10</strong> as a <strong>decimal</strong>.`,
            expected: [ans],
            displayAnswer: ans,
            formatHint: 'Enter a decimal (e.g. 0.4).',
            hint: `Divide ${num} by 10.`,
            solution: `${num}/10 = <strong>${ans}</strong>.`
          };
        }
        const n = randInt(12, 95);
        const by100 = Math.random() < 0.5;
        const ans = by100 ? n / 100 : n / 10;
        return {
          mode: 'free',
          prompt: `Calculate: <strong>${n} ÷ ${by100 ? 100 : 10}</strong>`,
          expected: [String(ans)],
          displayAnswer: String(ans),
          formatHint: 'Enter a decimal.',
          hint: `Move the digits ${by100 ? '2 places' : '1 place'} to the right.`,
          solution: `${n} ÷ ${by100 ? 100 : 10} = <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'y4-num-roman-100',
      domain: 'Number',
      years: [4, 5],
      gradeNum: 1,
      gradeLabel: 'Year 4',
      unit: 'Year 4 • Place Value & Rounding',
      topic: 'Roman Numerals to 100 (I to C)',
      tier: 'foundation',
      title: 'Roman Numerals up to 100 (I to C)',
      syllabus: 'Read and write Roman numerals from 1 to 100 (I, V, X, L, C).',
      generate() {
        const val = randInt(12, 99);
        const rom = toRoman(val);
        const toArabic = pickMode(this, [true, false]);
        if (toArabic) {
          return {
            mode: 'free',
            prompt: `Write the Roman numeral <strong>${rom}</strong> as a standard number.`,
            expected: [String(val)],
            displayAnswer: String(val),
            formatHint: 'Enter a whole number.',
            hint: 'C = 100, L = 50, X = 10, V = 5, I = 1 (IV = 4, IX = 9, XL = 40, XC = 90).',
            solution: `${rom} = <strong>${val}</strong>.`
          };
        }
        const candidates = [
          val + 10 <= 99 ? val + 10 : val - 10,
          val - 5 >= 1 ? val - 5 : val + 5,
          val - 1 >= 1 ? val - 1 : val + 1,
          val + 4 <= 99 ? val + 4 : val - 4
        ].filter((v, i, arr) => v !== val && arr.indexOf(v) === i);
        const mc = makeMC(rom, candidates.slice(0, 3).map(toRoman));
        return {
          mode: 'mc',
          prompt: `How is <strong>${val}</strong> written in Roman numerals?`,
          ...mc,
          displayAnswer: rom,
          hint: 'C = 100, L = 50, X = 10, V = 5, I = 1.',
          solution: `${val} = <strong>${rom}</strong>.`
        };
      }
    },

    // ==================== YEAR 5 ====================
    {
      id: 'y5-num-place-value',
      domain: 'Number',
      years: [5, 6],
      gradeNum: 1,
      gradeLabel: 'Year 5',
      unit: 'Year 5 • Place Value & Powers of 10',
      topic: 'Place Value to 1,000,000 & Powers of 10',
      tier: 'foundation',
      title: 'Place Value to 1,000,000 & Powers of 10 Steps',
      syllabus: 'Determine the value of digits up to 1,000,000 and count forwards/backwards in steps of 10,000 or 100,000.',
      generate() {
        const mode = pickMode(this, ['digit_val', 'step_pow10']);
        if (mode === 'step_pow10') {
          const base = randInt(235000, 765000);
          const step = pickFresh(this, 'y5_step', [10000, 100000]);
          const add = Math.random() < 0.5;
          const ans = add ? base + step : base - step;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${commaNum(base)} ${add ? '+' : '−'} ${commaNum(step)}</strong>`,
            expected: [String(ans)],
            displayAnswer: commaNum(ans),
            formatHint: 'Enter a whole number.',
            hint: `${add ? 'Add 1 to' : 'Subtract 1 from'} the ${step === 100000 ? 'hundred thousands' : 'ten thousands'} column.`,
            solution: `${commaNum(base)} ${add ? '+' : '−'} ${commaNum(step)} = <strong>${commaNum(ans)}</strong>.`
          };
        }
        const first = pick([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        const rest = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => d !== first)).slice(0, 5);
        const digits = [first, ...rest];
        const num = Number(digits.join(''));
        const places = ['hundred thousands', 'ten thousands', 'thousands', 'hundreds', 'tens', 'ones'];
        const multipliers = [100000, 10000, 1000, 100, 10, 1];
        const idx = randInt(0, 4);
        const val = digits[idx] * multipliers[idx];
        return {
          mode: 'free',
          prompt: `What is the value of the digit <strong>${digits[idx]}</strong> in the number <strong>${commaNum(num)}</strong>?`,
          expected: [String(val)],
          displayAnswer: commaNum(val),
          formatHint: 'Enter a whole number.',
          hint: `Identify the column for ${digits[idx]} (${places[idx]}).`,
          solution: `The digit ${digits[idx]} is in the ${places[idx]} column, so its value is <strong>${commaNum(val)}</strong>.`
        };
      }
    },
    {
      id: 'y5-num-roman-numerals',
      domain: 'Number',
      years: [5, 6],
      gradeNum: 1,
      gradeLabel: 'Year 5',
      unit: 'Year 5 • Place Value & Powers of 10',
      topic: 'Roman Numerals to 1,000',
      tier: 'foundation',
      title: 'Roman Numerals to 1,000 (M, D, C, L, X, V, I)',
      syllabus: 'Read and write Roman numerals up to 1,000 (M) in both directions.',
      generate() {
        const year = randInt(105, 995);
        const roman = toRoman(year);
        const toArabic = pickMode(this, [true, false]);
        if (toArabic) {
          return {
            mode: 'free',
            prompt: `Write the Roman numeral <b>${roman}</b> as a standard number.`,
            expected: [String(year)],
            displayAnswer: `${year}`,
            formatHint: 'Enter a whole number.',
            hint: 'M = 1000, D = 500, C = 100, L = 50, X = 10, V = 5, I = 1. Smaller symbols before larger ones are subtracted.',
            solution: `Breaking down ${roman} gives <b>${year}</b>.`
          };
        }
        const candidates = [year + 100, year - 50, year + 10, year - 10]
          .filter((v, i, arr) => v >= 101 && v <= 999 && v !== year && arr.indexOf(v) === i);
        const mc = makeMC(roman, candidates.slice(0, 3).map(toRoman));
        return {
          mode: 'mc',
          prompt: `How is <b>${year}</b> written in Roman numerals?`,
          ...mc,
          displayAnswer: roman,
          hint: 'M = 1000, D = 500, C = 100, L = 50, X = 10, V = 5, I = 1.',
          solution: `${year} = <b>${roman}</b>.`
        };
      }
    },
    {
      id: 'y5-num-rounding',
      domain: 'Number',
      years: [5, 6],
      gradeNum: 1,
      gradeLabel: 'Year 5',
      unit: 'Year 5 • Place Value & Powers of 10',
      topic: 'Rounding Large Numbers & 2 d.p. Decimals',
      tier: 'foundation',
      title: 'Rounding Large Numbers (up to 1,000,000) & 2 d.p. Decimals',
      syllabus: 'Round any number up to 1,000,000 to the nearest 10, 100, 1,000, 10,000, and 100,000, and round 2 d.p. decimals to the nearest whole number or 1 d.p.',
      generate() {
        const mode = pickMode(this, ['large_int', 'dec_1dp']);
        if (mode === 'dec_1dp') {
          const whole = randInt(3, 48);
          const d1 = randInt(0, 8);
          const d2 = randInt(1, 9);
          const raw = `${whole}.${d1}${d2}`;
          const ans = Number(raw).toFixed(1);
          return {
            mode: 'free',
            exact: true,
            strictDp: 1,
            prompt: `Round <b>${raw}</b> to <b>1 decimal place</b>.`,
            expected: [ans],
            displayAnswer: ans,
            formatHint: 'Enter a decimal to 1 d.p.',
            hint: d2 >= 5 ? `The hundredths digit is ${d2} (5 or more), so round up.` : `The hundredths digit is ${d2} (less than 5), so round down.`,
            solution: `${raw} rounded to 1 decimal place is <b>${ans}</b>.`
          };
        }
        const num = randInt(112500, 894999);
        const base = pickFresh(this, 'y5_rnd_b', [100, 1000, 10000, 100000]);
        const ans = Math.round(num / base) * base;
        return {
          mode: 'free',
          prompt: `Round <b>${commaNum(num)}</b> to the nearest <b>${commaNum(base)}</b>.`,
          expected: [String(ans)],
          displayAnswer: commaNum(ans),
          formatHint: 'Enter a whole number.',
          hint: `Look at the digit immediately to the right of the ${commaNum(base)}s column. If it is 5 or more, round up.`,
          solution: `${commaNum(num)} rounded to the nearest ${commaNum(base)} is <b>${commaNum(ans)}</b>.`
        };
      }
    },
    {
      id: 'y5-num-primes-squares-cubes',
      domain: 'Number',
      years: [5, 6, 7],
      gradeNum: 2,
      gradeLabel: 'Year 5',
      unit: 'Year 5 • Multiplication & Powers',
      topic: 'Primes, Square Numbers, Cube Numbers & Roots',
      tier: 'foundation',
      title: 'Prime Numbers, Square Numbers, Cube Numbers & Roots',
      syllabus: 'Identify prime numbers up to 100 and calculate square numbers (n²), cube numbers (n³), and roots.',
      generate() {
        const mode = pickMode(this, ['prime_mc', 'square', 'cube', 'sqrt_root', 'cbrt_root']);
        if (mode === 'prime_mc') {
          const primes = [13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
          const composites = [9, 15, 21, 25, 27, 33, 35, 39, 45, 49, 51, 55, 57, 63, 65, 69, 75, 77, 81, 85, 87, 91, 93, 95, 99];
          const ans = pickFresh(this, 'y5_pr', primes);
          const wrong = shuffle(composites).slice(0, 3);
          const mc = makeMC(String(ans), wrong.map(String));
          return {
            mode: 'mc',
            prompt: 'Which of the following numbers is a <strong>prime number</strong>?',
            ...mc,
            displayAnswer: String(ans),
            hint: 'A prime number has exactly 2 factors: 1 and itself.',
            solution: `<strong>${ans}</strong> has no factors other than 1 and ${ans}.`
          };
        }
        if (mode === 'cube') {
          const n = randInt(2, 10);
          const ans = n ** 3;
          return {
            mode: 'free',
            prompt: `Calculate <b>${n}³</b> (${n} cubed).`,
            expected: [String(ans)],
            displayAnswer: `${ans}`,
            formatHint: 'Enter a whole number.',
            hint: `${n}³ means ${n} × ${n} × ${n}.`,
            solution: `${n} × ${n} × ${n} = <b>${ans}</b>.`
          };
        }
        if (mode === 'sqrt_root') {
          const root = randInt(4, 15);
          const sq = root * root;
          return {
            mode: 'free',
            prompt: `Find <strong>√${sq}</strong> (the positive square root of ${sq}).`,
            expected: [String(root)],
            displayAnswer: String(root),
            formatHint: 'Enter a whole number.',
            hint: `Which whole number multiplied by itself gives ${sq}?`,
            solution: `${root} × ${root} = ${sq} ⇒ √${sq} = <strong>${root}</strong>.`
          };
        }
        if (mode === 'cbrt_root') {
          const root = randInt(2, 6);
          const cube = root ** 3;
          return {
            mode: 'free',
            prompt: `Find <strong>∛${cube}</strong> (the cube root of ${cube}).`,
            expected: [String(root)],
            displayAnswer: String(root),
            formatHint: 'Enter a whole number.',
            hint: `Which whole number cubed (n × n × n) equals ${cube}?`,
            solution: `${root}³ = ${cube} ⇒ ∛${cube} = <strong>${root}</strong>.`
          };
        }
        const n = randInt(3, 15);
        const ans = n ** 2;
        return {
          mode: 'free',
          prompt: `Calculate <b>${n}²</b> (${n} squared).`,
          expected: [String(ans)],
          displayAnswer: `${ans}`,
          formatHint: 'Enter a whole number.',
          hint: `${n}² means ${n} × ${n}.`,
          solution: `${n} × ${n} = <b>${ans}</b>.`
        };
      }
    },
    {
      id: 'y5-fdp-improper-to-mixed',
      domain: 'Number',
      years: [5, 6, 7],
      gradeNum: 2,
      gradeLabel: 'Year 5',
      unit: 'Year 5 • Fractions & Decimals',
      topic: 'Improper Fractions & Mixed Numbers',
      tier: 'foundation',
      title: 'Improper Fractions ↔ Mixed Numbers',
      syllabus: 'Convert between improper fractions and mixed numbers in both directions.',
      generate() {
        const d = pickFresh(this, 'y5_imp_d', [3, 4, 5, 6, 7, 8, 9]);
        const whole = randInt(2, 6);
        const coprimes = [];
        for (let r = 1; r < d; r++) {
          if (gcd(r, d) === 1) coprimes.push(r);
        }
        const rem = pick(coprimes);
        const n = whole * d + rem;
        const mixedStr = `${whole} ${rem}/${d}`;
        const impStr = `${n}/${d}`;
        const toMixed = pickMode(this, [true, false]);

        if (toMixed) {
          return {
            mode: 'free',
            prompt: `Convert the improper fraction <b>${impStr}</b> into a mixed number (e.g. <code>2 1/3</code>).`,
            expected: [mixedStr],
            displayAnswer: mixedStr,
            formatHint: 'Enter as whole and fraction separated by a space (e.g. 2 1/3).',
            hint: `Divide ${n} by ${d}. The quotient is the whole number and the remainder stays over ${d}.`,
            solution: `${n} ÷ ${d} = ${whole} remainder ${rem}, so ${impStr} = <b>${mixedStr}</b>.`
          };
        }
        return {
          mode: 'free',
          strictFraction: true,
          prompt: `Convert the mixed number <b>${mixedStr}</b> into an improper fraction (e.g. <code>7/3</code>).`,
          expected: [impStr],
          displayAnswer: impStr,
          formatHint: 'Enter an improper fraction (e.g. 7/3).',
          hint: `Multiply ${whole} × ${d}, then add ${rem}.`,
          solution: `(${whole} × ${d} + ${rem})/${d} = <b>${impStr}</b>.`
        };
      }
    },
    {
      id: 'y5-fdp-decimal-ordering',
      domain: 'Number',
      years: [5, 6, 7],
      gradeNum: 2,
      gradeLabel: 'Year 5',
      unit: 'Year 5 • Fractions & Decimals',
      topic: 'Decimal Ordering, Addition, Subtraction & Complements',
      tier: 'foundation',
      title: 'Ordering, Adding & Subtracting Decimals (up to 3 d.p.)',
      syllabus: 'Compare and order decimals with up to 3 decimal places, add/subtract decimals, and find decimal complements to 1.',
      generate() {
        const mode = pickMode(this, ['order_dec', 'add', 'sub', 'comp_1']);
        if (mode === 'order_dec') {
          const d = randInt(2, 8);
          const sets = [
            [`0.${d}`, `0.${d}05`, `0.${d}5`, `0.${d - 1}99`],
            [`0.${d}2`, `0.${d}09`, `0.${d}18`, `0.${d}21`]
          ];
          const rawList = pick(sets);
          const askLargest = Math.random() < 0.5;
          const sorted = [...rawList].sort((x, y) => Number(x) - Number(y));
          const ans = askLargest ? sorted[sorted.length - 1] : sorted[0];
          const mc = makeMC(ans, rawList.filter((x) => x !== ans));
          return {
            mode: 'mc',
            prompt: `Which of these decimals is the <strong>${askLargest ? 'largest' : 'smallest'}</strong>?`,
            ...mc,
            displayAnswer: ans,
            hint: 'Pad each decimal with trailing zeros to 3 decimal places so you can compare thousandths directly.',
            solution: `In ascending order: ${sorted.join(' < ')}. The ${askLargest ? 'largest' : 'smallest'} is <strong>${ans}</strong>.`
          };
        }
        if (mode === 'comp_1') {
          const dec = Number((randInt(115, 885) / 1000).toFixed(3));
          const ans = Number((1 - dec).toFixed(3));
          return {
            mode: 'free',
            prompt: `Find the missing decimal: <strong>${dec} + ? = 1</strong>`,
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter a decimal.',
            hint: `Subtract ${dec} from 1.000.`,
            solution: `1.000 − ${dec.toFixed(3)} = <strong>${ans}</strong>.`
          };
        }
        const a = Number((randInt(425, 985) / 100).toFixed(2));
        const b = Number((randInt(105, 395) / 1000).toFixed(3));
        if (mode === 'sub') {
          const ans = Number((a - b).toFixed(3));
          return {
            mode: 'free',
            prompt: `Calculate: <b>${a} − ${b}</b>`,
            expected: [String(ans)],
            displayAnswer: `${ans}`,
            formatHint: 'Enter a decimal.',
            hint: `Write ${a} as ${a.toFixed(3)} so both numbers have 3 decimal places.`,
            solution: `${a.toFixed(3)} − ${b.toFixed(3)} = <b>${ans}</b>.`
          };
        }
        const ans = Number((a + b).toFixed(3));
        return {
          mode: 'free',
          prompt: `Calculate: <b>${a} + ${b}</b>`,
          expected: [String(ans)],
          displayAnswer: `${ans}`,
          formatHint: 'Enter a decimal.',
          hint: 'Line up the decimal points carefully before adding.',
          solution: `${a.toFixed(3)} + ${b.toFixed(3)} = <b>${ans}</b>.`
        };
      }
    },

    // ==================== YEAR 6 ====================
    {
      id: 'y6-num-negative-intervals',
      domain: 'Number',
      years: [5, 6, 7],
      gradeNum: 2,
      gradeLabel: 'Year 6',
      unit: 'Year 6 • Directed Numbers & Scaling',
      topic: 'Temperature Intervals Across Zero',
      tier: 'foundation',
      title: 'Intervals Across Zero & Temperature Changes',
      syllabus: 'Calculate intervals across zero and find final temperatures after rises or drops.',
      generate() {
        const mode = pickMode(this, ['interval', 'drop_below']);
        const low = -randInt(4, 18);
        const high = randInt(3, 16);
        const diff = high - low;
        if (mode === 'drop_below') {
          return {
            mode: 'free',
            prompt: `At midday the temperature was <strong>${high}°C</strong>. Overnight it dropped by <strong>${diff}°C</strong>. What was the overnight temperature?`,
            expected: [String(low)],
            displayAnswer: `${low}°C`,
            formatHint: 'Enter a negative integer.',
            hint: `Dropping ${high}°C reaches 0°C, then drop ${Math.abs(low)}°C further.`,
            solution: `${high}°C − ${diff}°C = <strong>${low}°C</strong>.`
          };
        }
        return {
          mode: 'free',
          prompt: `The temperature overnight was <b>${low}°C</b>. By midday it rose to <b>${high}°C</b>. By how many degrees did the temperature rise?`,
          expected: [String(diff)],
          displayAnswer: `${diff}°C`,
          formatHint: 'Enter a whole number.',
          hint: `Count from ${low} up to 0, then from 0 up to ${high}.`,
          solution: `From ${low} to 0 is ${Math.abs(low)}°, plus ${high}° above zero = <b>${diff}°C</b>.`
        };
      }
    },
    {
      id: 'y6-num-bidmas-scaling',
      domain: 'Number',
      years: [6, 7],
      gradeNum: 2,
      gradeLabel: 'Year 6',
      unit: 'Year 6 • Directed Numbers & Scaling',
      topic: 'Order of Operations & Recipe/Ratio Scaling',
      tier: 'foundation',
      title: 'Order of Operations & Recipe Scaling',
      syllabus: 'Use order of operations to carry out calculations involving the four operations and solve unequal sharing/recipe scaling problems.',
      generate() {
        const mode = pickMode(this, ['order_ops', 'recipe_scale']);
        if (mode === 'recipe_scale') {
          const baseServings = pickFresh(this, 'y6_rec_s', [4, 6, 8]);
          const targetServings = pick([6, 9, 10, 12, 15].filter((s) => s !== baseServings));
          const flour = baseServings * pick([25, 30, 40, 50]);
          const ans = (flour / baseServings) * targetServings;
          return {
            mode: 'free',
            prompt: `A recipe for <strong>${baseServings} people</strong> uses <strong>${flour} g</strong> of flour. How many grams of flour are needed for <strong>${targetServings} people</strong>?`,
            expected: [String(ans)],
            displayAnswer: `${ans} g`,
            formatHint: 'Enter a whole number in grams.',
            hint: `Find the amount for 1 person (${flour} ÷ ${baseServings} = ${flour / baseServings} g), then multiply by ${targetServings}.`,
            solution: `(${flour} ÷ ${baseServings}) × ${targetServings} = ${flour / baseServings} × ${targetServings} = <strong>${ans} g</strong>.`
          };
        }
        const a = randInt(12, 30), b = randInt(2, 6), c = randInt(2, 5);
        const ans = a - b * c;
        return {
          mode: 'free',
          prompt: `Calculate: <strong>${a} − ${b} × ${c}</strong>`,
          expected: [String(ans)],
          displayAnswer: String(ans),
          formatHint: 'Enter an integer.',
          hint: `Multiply ${b} × ${c} = ${b * c} before subtracting from ${a}.`,
          solution: `${a} − (${b} × ${c}) = ${a} − ${b * c} = <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'y6-fdp-fraction-mul-div',
      domain: 'Number',
      years: [6, 7, 8],
      gradeNum: 2,
      gradeLabel: 'Year 6',
      unit: 'Year 6 • Fractions & Percentages',
      topic: 'Multiplying & Dividing Fractions',
      tier: 'foundation',
      title: 'Multiplying Fractions & Dividing Fractions by Integers',
      syllabus: 'Multiply pairs of simple fractions and divide proper fractions by whole numbers.',
      generate() {
        const mode = pickMode(this, ['mul_frac', 'div_int']);
        if (mode === 'div_int') {
          const n = pickFresh(this, 'y6_fd_n', [2, 3, 4, 5, 6]);
          const d = pick([5, 7, 8, 9, 11]);
          const k = pick([2, 3, 4]);
          const [sn, sd] = simplifyFrac(n, d * k);
          const ans = `${sn}/${sd}`;
          return {
            mode: 'free',
            strictFraction: true,
            prompt: `Calculate <strong>${n}/${d} ÷ ${k}</strong>. Give your answer as a simplified fraction.`,
            expected: [ans],
            displayAnswer: ans,
            formatHint: 'Enter a simplified fraction (e.g. 2/15).',
            hint: `Dividing by ${k} is the same as multiplying by 1/${k}: ${n}/(${d} × ${k}).`,
            solution: `${n}/${d} × 1/${k} = ${n}/${d * k} = <strong>${ans}</strong>.`
          };
        }
        const d1 = pick([3, 4, 5, 6]), d2 = pick([3, 4, 5, 7, 8]);
        const n1 = randInt(1, d1 - 1), n2 = randInt(1, d2 - 1);
        const [sn, sd] = simplifyFrac(n1 * n2, d1 * d2);
        const ans = `${sn}/${sd}`;
        return {
          mode: 'free',
          strictFraction: true,
          prompt: `Calculate <strong>${n1}/${d1} × ${n2}/${d2}</strong>. Give your answer as a simplified fraction.`,
          expected: [ans],
          displayAnswer: ans,
          formatHint: 'Enter a simplified fraction (e.g. 3/10).',
          hint: `Multiply numerators together (${n1} × ${n2}) and denominators together (${d1} × ${d2}), then simplify.`,
          solution: `(${n1} × ${n2}) / (${d1} × ${d2}) = ${n1 * n2}/${d1 * d2} = <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'y6-fdp-percentages-amounts',
      domain: 'Number',
      years: [6, 7],
      gradeNum: 2,
      gradeLabel: 'Year 6',
      unit: 'Year 6 • Fractions & Percentages',
      topic: 'Percentages of Quantities (Year 6)',
      tier: 'foundation',
      title: 'Calculating Percentages of Quantities',
      syllabus: 'Solve problems involving the calculation of percentages (10%, 15%, 20%, 25%, 30%, 50%, 75%) of whole-number quantities.',
      generate() {
        const pct = pickFresh(this, 'y6_pct', [10, 15, 20, 25, 30, 40, 50, 75]);
        const step = pct % 25 === 0 ? 4 : 20;
        const base = randInt(2, 16) * step;
        const ans = (pct * base) / 100;
        return {
          mode: 'free',
          prompt: `Find <strong>${pct}%</strong> of <strong>${base}</strong>.`,
          expected: [String(ans)],
          displayAnswer: String(ans),
          formatHint: 'Enter a whole number.',
          hint: pct === 25 ? `25% is 1/4: divide ${base} by 4.` : pct === 75 ? `75% is 3/4: find 1/4 (${base / 4}) and multiply by 3.` : `Find 10% (${base / 10}) first, then build ${pct}%.`,
          solution: `${pct}% of ${base} = <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'y6-fdp-equiv-fdp',
      domain: 'Number',
      years: [6, 7, 8],
      gradeNum: 2,
      gradeLabel: 'Year 6',
      unit: 'Year 6 • Fractions & Percentages',
      topic: 'Fractions, Decimals & Percentages Equivalence',
      tier: 'foundation',
      title: 'Fractions, Decimals & Percentages Equivalence',
      syllabus: 'Recall and convert equivalences between simplified fractions, decimals, and percentages in both directions.',
      generate() {
        const pairs = [
          ['3/8', '0.375', '37.5%'],
          ['5/8', '0.625', '62.5%'],
          ['7/8', '0.875', '87.5%'],
          ['3/20', '0.15', '15%'],
          ['7/20', '0.35', '35%'],
          ['13/20', '0.65', '65%'],
          ['7/25', '0.28', '28%'],
          ['18/25', '0.72', '72%'],
          ['9/40', '0.225', '22.5%'],
          ['4/5', '0.8', '80%'],
          ['3/4', '0.75', '75%'],
          ['1/8', '0.125', '12.5%']
        ];
        const [frac, dec, pct] = pickFresh(this, 'y6_fdp_p', pairs);
        const mode = pickMode(this, ['frac_to_dec', 'frac_to_pct', 'dec_to_frac', 'pct_to_frac']);
        if (mode === 'frac_to_pct') {
          return {
            mode: 'free',
            prompt: `Convert the fraction <b>${frac}</b> into a <b>percentage</b>.`,
            expected: [pct.replace('%', ''), pct],
            displayAnswer: pct,
            formatHint: 'Enter a percentage (e.g. 37.5).',
            hint: 'Divide numerator by denominator to get a decimal, then multiply by 100.',
            solution: `${frac} = ${dec} = <b>${pct}</b>.`
          };
        }
        if (mode === 'dec_to_frac') {
          return {
            mode: 'free',
            strictFraction: true,
            prompt: `Write the decimal <b>${dec}</b> as a <b>simplified fraction</b>.`,
            expected: [frac],
            displayAnswer: frac,
            formatHint: 'Enter a simplified fraction (e.g. 3/8).',
            hint: 'Write over 10, 100, or 1000 and divide top and bottom by their highest common factor.',
            solution: `${dec} = <b>${frac}</b>.`
          };
        }
        if (mode === 'pct_to_frac') {
          return {
            mode: 'free',
            strictFraction: true,
            prompt: `Write <b>${pct}</b> as a <b>simplified fraction</b>.`,
            expected: [frac],
            displayAnswer: frac,
            formatHint: 'Enter a simplified fraction (e.g. 7/20).',
            hint: `Write ${pct.replace('%', '')}/100 and simplify fully.`,
            solution: `${pct} = <b>${frac}</b>.`
          };
        }
        return {
          mode: 'free',
          prompt: `Convert the fraction <b>${frac}</b> into a <b>decimal</b>.`,
          expected: [dec],
          displayAnswer: dec,
          formatHint: 'Enter a decimal.',
          hint: 'Divide the numerator by the denominator.',
          solution: `${frac} = <b>${dec}</b> (which is also ${pct}).`
        };
      }
    },

    // ==================== YEAR 7 – 9 BRIDGE ====================
    {
      id: 'y7-num-prime-factorisation',
      domain: 'Number',
      years: [7, 8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Year 7',
      unit: 'Year 7 • Number Theory',
      topic: 'Prime Factorisation in Index Form',
      tier: 'core',
      title: 'Prime Factorisation in Index Form',
      syllabus: 'Write any composite integer as a product of its prime factors in index notation.',
      generate() {
        const combos = [36, 48, 54, 72, 84, 90, 96, 108, 120, 144, 150, 180, 200, 210, 252, 360];
        const n = pickFresh(this, 'y7_pf', combos);
        const factors = primeFactorsMap(n);
        const ans = formatPrimeFactors(factors);
        return {
          mode: 'free',
          requireIndexForm: true,
          prompt: `Express <b>${n}</b> as a product of its prime factors in index form (e.g. <code>2^3 x 3^2</code>).`,
          expected: [ans],
          displayAnswer: ans,
          formatHint: 'Use ^ for powers and x or * to multiply (e.g. 2^3 x 3^2).',
          hint: `Divide ${n} repeatedly by prime numbers (2, 3, 5, 7...) using a factor tree.`,
          solution: `Prime factorisation of ${n} = <b>${ans}</b>.`
        };
      }
    },
    {
      id: 'y7-num-divisibility-rules',
      domain: 'Number',
      years: [7, 8],
      gradeNum: 3,
      gradeLabel: 'Year 7',
      unit: 'Year 7 • Number Theory',
      topic: 'Divisibility Rules (3, 4, 6, 8, 9)',
      tier: 'core',
      title: 'Divisibility Tests & Missing-Digit Puzzles',
      syllabus: 'Apply divisibility rules for 3, 4, 6, 8, and 9 to test numbers and find missing digits.',
      generate() {
        const mode = pickMode(this, ['missing_9', 'missing_3', 'div_test_mc']);
        if (mode === 'missing_9') {
          const d1 = randInt(1, 8), d2 = randInt(1, 8), d3 = randInt(1, 8);
          const rem = (d1 + d2 + d3) % 9;
          const ans = rem === 0 ? 9 : 9 - rem;
          return {
            mode: 'free',
            prompt: `The 4-digit number <strong>${d1}${d2}□${d3}</strong> is divisible by <strong>9</strong>. Find the single non-zero missing digit <strong>□</strong>.`,
            expected: [String(ans)],
            displayAnswer: String(ans),
            formatHint: 'Enter a single digit (1–9).',
            hint: `A number is divisible by 9 if the sum of its digits (${d1} + ${d2} + □ + ${d3}) is a multiple of 9.`,
            solution: `${d1} + ${d2} + ${d3} = ${d1 + d2 + d3}. Adding <strong>${ans}</strong> gives ${d1 + d2 + d3 + ans}, a multiple of 9.`
          };
        }
        if (mode === 'missing_3') {
          const d1 = randInt(2, 8), d2 = randInt(1, 7);
          const choices = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => (d1 + d2 + x) % 3 === 0);
          const ans = pick(choices);
          const wrong = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => (d1 + d2 + x) % 3 !== 0);
          const mc = makeMC(String(ans), shuffle(wrong).slice(0, 3).map(String));
          return {
            mode: 'mc',
            prompt: `Which digit <strong>□</strong> makes the 3-digit number <strong>${d1}□${d2}</strong> divisible by <strong>3</strong>?`,
            ...mc,
            displayAnswer: String(ans),
            hint: `The sum of the digits (${d1} + □ + ${d2}) must be divisible by 3.`,
            solution: `${d1} + <strong>${ans}</strong> + ${d2} = ${d1 + ans + d2}, which is divisible by 3.`
          };
        }
        const divisor = pickFresh(this, 'y7_div_k', [4, 6, 8, 9]);
        const validBase = randInt(200, 950) * divisor;
        const ans = commaNum(validBase);
        const offsets = [1, 2, 3, 5, 7].filter((o) => o % divisor !== 0);
        const wrong = shuffle(offsets).slice(0, 3).map((o) => commaNum(validBase + o));
        const mc = makeMC(ans, wrong);
        const ruleHint = divisor === 4
          ? 'Check if the last two digits form a multiple of 4.'
          : divisor === 6
            ? 'The number must be even AND its digits must sum to a multiple of 3.'
            : divisor === 8
              ? 'Check if the last three digits are divisible by 8.'
              : 'The sum of all digits must be a multiple of 9.';
        return {
          mode: 'mc',
          prompt: `Which of these numbers is divisible by <strong>${divisor}</strong>?`,
          ...mc,
          displayAnswer: ans,
          hint: ruleHint,
          solution: `${ans} ÷ ${divisor} = ${commaNum(validBase / divisor)}, so <strong>${ans}</strong> is divisible by ${divisor}.`
        };
      }
    },
    {
      id: 'y8-num-significant-figures',
      domain: 'Number',
      years: [8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Year 8',
      unit: 'Year 8 • Approximation & Standard Form',
      topic: 'Rounding to Significant Figures',
      tier: 'core',
      title: 'Rounding to Significant Figures (Large & Small Numbers)',
      syllabus: 'Round large integers and small leading-zero decimals to 1, 2, or 3 significant figures.',
      generate() {
        const isSmall = pickMode(this, [true, false]);
        if (isSmall) {
          const raw = Number((randInt(1234, 9876) / 100000).toFixed(5));
          const sf = pickFresh(this, 'y8_sf_s', [1, 2, 3]);
          const ans = roundToSf(raw, sf);
          const ansStr = ans.toFixed(Math.max(0, sf - Math.floor(Math.log10(ans)) - 1));
          return {
            mode: 'free',
            strictSf: sf,
            prompt: `Round <b>${raw}</b> to <b>${sf} significant figure${sf > 1 ? 's' : ''}</b>.`,
            expected: [ansStr, String(ans)],
            displayAnswer: ansStr,
            formatHint: `Enter a decimal to ${sf} s.f.`,
            hint: 'Leading zeros do not count as significant figures. Start counting at the first non-zero digit.',
            solution: `Rounding ${raw} to ${sf} s.f. gives <b>${ansStr}</b>.`
          };
        }
        const raw = randInt(14250, 89750);
        const sf = pickFresh(this, 'y8_sf_l', [1, 2, 3]);
        const ans = roundToSf(raw, sf);
        return {
          mode: 'free',
          strictSf: sf,
          prompt: `Round <b>${commaNum(raw)}</b> to <b>${sf} significant figure${sf > 1 ? 's' : ''}</b>.`,
          expected: [String(ans)],
          displayAnswer: commaNum(ans),
          formatHint: `Enter a whole number rounded to ${sf} s.f.`,
          hint: `Keep the first ${sf} significant digit${sf > 1 ? 's' : ''} and replace remaining whole-number places with zeros.`,
          solution: `Rounding ${commaNum(raw)} to ${sf} s.f. gives <b>${commaNum(ans)}</b>.`
        };
      }
    },
    {
      id: 'y8-num-standard-form-convert',
      domain: 'Number',
      years: [8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Year 8',
      unit: 'Year 8 • Approximation & Standard Form',
      topic: 'Converting Standard Form ↔ Ordinary Numbers',
      tier: 'core',
      title: 'Converting Standard Form ↔ Ordinary Numbers',
      syllabus: 'Convert large and small numbers between ordinary notation and standard form A × 10ⁿ (1 ≤ A < 10).',
      generate() {
        const mode = pickMode(this, ['to_sf_large', 'to_sf_small', 'from_sf_large', 'from_sf_small']);
        const mantissa = Number((randInt(11, 98) / 10).toFixed(1));
        if (mode === 'to_sf_large') {
          const exp = randInt(5, 8);
          const full = Math.round(mantissa * (10 ** exp));
          const ans = `${mantissa} × 10^${exp}`;
          return {
            mode: 'free',
            prompt: `Write <b>${commaNum(full)}</b> in standard form (e.g. <code>3.4 x 10^6</code>).`,
            expected: [ans, `${mantissa}x10^${exp}`, `${mantissa}*10^${exp}`],
            displayAnswer: ans,
            formatHint: 'Write in the form A x 10^n (1 ≤ A < 10).',
            hint: 'Standard form is A × 10^n where 1 ≤ A < 10.',
            solution: `Moving the decimal point ${exp} places left gives <b>${ans}</b>.`
          };
        }
        if (mode === 'to_sf_small') {
          const exp = -randInt(3, 6);
          const full = (mantissa * (10 ** exp)).toFixed(Math.abs(exp) + 1).replace(/0+$/, '');
          const ans = `${mantissa} × 10^${exp}`;
          return {
            mode: 'free',
            prompt: `Write <b>${full}</b> in standard form (e.g. <code>4.2 x 10^-4</code>).`,
            expected: [ans, `${mantissa}x10^${exp}`, `${mantissa}*10^${exp}`],
            displayAnswer: ans,
            formatHint: 'Write in the form A x 10^-n.',
            hint: 'Count how many places the decimal point moves right to sit after the first non-zero digit.',
            solution: `Moving the decimal point ${Math.abs(exp)} places right gives <b>${ans}</b>.`
          };
        }
        if (mode === 'from_sf_large') {
          const exp = randInt(4, 6);
          const full = Math.round(mantissa * (10 ** exp));
          return {
            mode: 'free',
            prompt: `Write <strong>${mantissa} × 10<sup>${exp}</sup></strong> as an ordinary number.`,
            expected: [String(full)],
            displayAnswer: commaNum(full),
            formatHint: 'Enter an ordinary whole number.',
            hint: `Move the decimal point ${exp} places to the right.`,
            solution: `${mantissa} × 10<sup>${exp}</sup> = <strong>${commaNum(full)}</strong>.`
          };
        }
        const exp = -randInt(3, 5);
        const full = (mantissa * (10 ** exp)).toFixed(Math.abs(exp) + 1).replace(/0+$/, '');
        return {
          mode: 'free',
          prompt: `Write <strong>${mantissa} × 10<sup>${exp}</sup></strong> as an ordinary decimal number.`,
          expected: [full],
          displayAnswer: full,
          formatHint: 'Enter an ordinary decimal (e.g. 0.0042).',
          hint: `Move the decimal point ${Math.abs(exp)} places to the left.`,
          solution: `${mantissa} × 10<sup>${exp}</sup> = <strong>${full}</strong>.`
        };
      }
    },
    {
      id: 'y9-num-contextual-hcf-lcm',
      domain: 'Number',
      years: [8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Year 9',
      unit: 'Year 9 • Number Applications',
      topic: 'Contextual HCF & LCM Problem Solving',
      tier: 'core',
      title: 'Contextual HCF & LCM Problem Solving',
      syllabus: 'Apply HCF and LCM to real-world scheduling, beacon intervals, and equal-group packing problems.',
      generate() {
        const mode = pickMode(this, ['lcm_beacons', 'hcf_packs']);
        if (mode === 'hcf_packs') {
          const k = pickFresh(this, 'y9_hcf_k', [6, 8, 9, 12, 15, 18]);
          const [p, q] = pick([[2, 3], [3, 4], [3, 5], [4, 5], [5, 7]]);
          const a = k * p, b = k * q;
          return {
            mode: 'free',
            prompt: `A teacher has <strong>${a} pens</strong> and <strong>${b} pencils</strong> to divide equally into identical gift packs with none left over. What is the <strong>greatest number of packs</strong> she can make?`,
            expected: [String(k)],
            displayAnswer: `${k} packs`,
            formatHint: 'Enter a whole number.',
            hint: `Find the Highest Common Factor (HCF) of ${a} and ${b}.`,
            solution: `HCF(${a}, ${b}) = <strong>${k}</strong> packs (each containing ${p} pens and ${q} pencils).`
          };
        }
        const t1 = pickFresh(this, 'y9_lcm_t1', [12, 15, 18, 20]);
        const t2 = pick([24, 25, 30, 40].filter((x) => x !== t1));
        const wait = lcm(t1, t2);
        return {
          mode: 'free',
          prompt: `Two lighthouse beacons flash every <b>${t1} seconds</b> and <b>${t2} seconds</b> respectively. If they flash together at 09:00:00, after how many <b>seconds</b> will they next flash together?`,
          expected: [String(wait)],
          displayAnswer: `${wait} seconds`,
          formatHint: 'Enter a whole number in seconds.',
          hint: 'Find the Lowest Common Multiple (LCM) of both intervals.',
          solution: `LCM(${t1}, ${t2}) = <b>${wait} seconds</b>.`
        };
      }
    },
    // === END OF PART 1 — PASTE PART 2 IMMEDIATELY BELOW THIS LINE ===
// ==================== IGCSE GRADES 1–9 (ALL 32 OBJECTIVES) ====================
    // Grade 1–2
    {
      id: 'num-g2-bidmas',
      domain: 'Number',
      years: [5, 6, 7, 8, 9, 10],
      gradeNum: 2,
      gradeLabel: 'Grade 1–2',
      unit: 'Grade 1–2 • Number Foundations',
      topic: 'BIDMAS & Order of Operations',
      tier: 'foundation',
      title: 'BIDMAS & Order of Operations',
      syllabus: 'Apply correct order of operations including brackets and indices (BIDMAS).',
      generate() {
        const type = pickMode(this, [0, 1, 2, 3, 4]);
        if (type === 0) {
          const a = randInt(3, 12), b = randInt(2, 7), c = randInt(2, 6);
          const ans = a + b * c;
          return {
            mode: 'free',
            prompt: `Evaluate using BIDMAS: <strong>${a} + ${b} × ${c}</strong>`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `Calculate ${b} × ${c} = ${b * c} first, then add ${a}.`,
            solution: `${a} + (${b} × ${c}) = ${a} + ${b * c} = <strong>${ans}</strong>.`
          };
        } else if (type === 1) {
          const a = randInt(2, 9), b = randInt(2, 7), c = randInt(2, 6);
          const ans = (a + b) * c;
          return {
            mode: 'free',
            prompt: `Evaluate using BIDMAS: <strong>(${a} + ${b}) × ${c}</strong>`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `Calculate ${a} + ${b} = ${a + b}, then multiply by ${c}.`,
            solution: `(${a + b}) × ${c} = <strong>${ans}</strong>.`
          };
        } else if (type === 2) {
          const a = randInt(3, 15), b = randInt(2, 7);
          const ans = a + b * b;
          return {
            mode: 'free',
            prompt: `Evaluate using BIDMAS: <strong>${a} + ${b}<sup>2</sup></strong>`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `${b}² = ${b * b}, then add ${a}.`,
            solution: `${a} + ${b * b} = <strong>${ans}</strong>.`
          };
        } else if (type === 3) {
          const a = randInt(2, 5), b = randInt(2, 5);
          const ans = a * b * b;
          return {
            mode: 'free',
            prompt: `Evaluate using BIDMAS: <strong>${a} × ${b}<sup>2</sup></strong>`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `Work out ${b}² = ${b * b} first, then multiply by ${a}.`,
            solution: `${a} × ${b * b} = <strong>${ans}</strong>.`
          };
        } else {
          const a = randInt(2, 5), b = randInt(1, 4), c = randInt(2, 10);
          const s = a + b;
          const ans = s * s - c;
          return {
            mode: 'free',
            prompt: `Evaluate using BIDMAS: <strong>(${a} + ${b})<sup>2</sup> − ${c}</strong>`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `(${a} + ${b}) = ${s}, then ${s}² = ${s * s}, then subtract ${c}.`,
            solution: `${s}<sup>2</sup> − ${c} = ${s * s} − ${c} = <strong>${ans}</strong>.`
          };
        }
      }
    },
    {
      id: 'num-g2-primes',
      domain: 'Number',
      years: [5, 6, 7, 8, 9, 10],
      gradeNum: 2,
      gradeLabel: 'Grade 1–2',
      unit: 'Grade 1–2 • Number Foundations',
      topic: 'Prime Numbers & Factors',
      tier: 'foundation',
      title: 'Prime Numbers & Factors',
      syllabus: 'Identify prime numbers, composite numbers, and factors of whole numbers.',
      generate() {
        const type = pickMode(this, [0, 1, 2]);
        if (type === 0) {
          const p = pickFresh(this, 'g2_p', [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43]);
          const comps = shuffle([1, 4, 9, 14, 15, 18, 21, 25, 27, 33, 35, 39, 49]).slice(0, 3);
          const mc = makeMC(String(p), comps.map(String));
          return {
            mode: 'mc',
            prompt: `Which of the following numbers is a <strong>prime number</strong>?`,
            ...mc,
            displayAnswer: String(p),
            hint: 'A prime number has exactly two distinct factors: 1 and itself (1 is not prime).',
            solution: `<strong>${p}</strong> is only divisible by 1 and ${p}.`
          };
        } else if (type === 1) {
          const n = pickFresh(this, 'g2_fac_n', [24, 28, 30, 32, 36, 40, 42, 45, 48, 56, 60]);
          const factors = [], nonFactors = [];
          for (let i = 2; i <= n / 2; i++) {
            if (n % i === 0) factors.push(i);
            else if (i <= 18) nonFactors.push(i);
          }
          const ans = pick(factors);
          const dist = shuffle(nonFactors).slice(0, 3);
          const mc = makeMC(String(ans), dist.map(String));
          return {
            mode: 'mc',
            prompt: `Which of these numbers is a <strong>factor of ${n}</strong>?`,
            ...mc,
            displayAnswer: String(ans),
            hint: `A factor divides into ${n} with no remainder.`,
            solution: `${n} ÷ ${ans} = ${n / ans}, so <strong>${ans}</strong> is a factor of ${n}.`
          };
        } else {
          const n = pickFresh(this, 'g2_nfac_n', [24, 30, 36, 40, 42, 48, 60]);
          const factors = [], nonFactors = [];
          for (let i = 2; i <= 15; i++) {
            if (n % i === 0) factors.push(i);
            else nonFactors.push(i);
          }
          const ans = pick(nonFactors);
          const dist = shuffle(factors).slice(0, 3);
          const mc = makeMC(String(ans), dist.map(String));
          return {
            mode: 'mc',
            prompt: `Which of these numbers is <strong>NOT a factor of ${n}</strong>?`,
            ...mc,
            displayAnswer: String(ans),
            hint: `Test which number does not divide evenly into ${n}.`,
            solution: `${n} is not divisible by <strong>${ans}</strong>, while the other options all divide evenly into ${n}.`
          };
        }
      }
    },
    {
      id: 'num-g2-round',
      domain: 'Number',
      years: [5, 6, 7, 8, 9, 10],
      gradeNum: 2,
      gradeLabel: 'Grade 1–2',
      unit: 'Grade 1–2 • Number Foundations',
      topic: 'Rounding to Decimal Places',
      tier: 'foundation',
      title: 'Rounding to Decimal Places',
      syllabus: 'Round decimals accurately to 1, 2, or 3 decimal places.',
      generate() {
        const dp = pickFresh(this, 'g2_dp', [1, 2, 3]);
        const whole = randInt(2, 45);
        const d1 = randInt(0, 9), d2 = randInt(0, 9), d3 = randInt(0, 9), d4 = randInt(1, 9);
        const raw = `${whole}.${d1}${d2}${d3}${d4}`;
        const ans = Number(raw).toFixed(dp);
        const decDigit = [d1, d2, d3, d4][dp];
        const label = dp === 1 ? '1 decimal place' : `${dp} decimal places`;
        return {
          mode: 'free',
          exact: true,
          strictDp: dp,
          prompt: `Round <strong>${raw}</strong> to <strong>${label}</strong>.`,
          expected: [ans], displayAnswer: ans,
          formatHint: `Enter a decimal to ${dp} d.p.`,
          hint: decDigit >= 5
            ? `The next digit is ${decDigit} (≥ 5), so round up.`
            : `The next digit is ${decDigit} (< 5), so round down.`,
          solution: `${raw} rounded to ${label} is <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'num-g2-basicpct',
      domain: 'Number',
      years: [6, 7, 8, 9, 10],
      gradeNum: 2,
      gradeLabel: 'Grade 1–2',
      unit: 'Grade 1–2 • Number Foundations',
      topic: 'Basic Percentages of Amounts',
      tier: 'foundation',
      title: 'Basic Percentages of Amounts',
      syllabus: 'Calculate common percentages (5%, 10%, 15%, 20%, 25%, 30%, 40%, 50%, 60%, 75%, 80%, 90%) of amounts.',
      generate() {
        const pct = pickFresh(this, 'g2_pct', [5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80, 90]);
        const step = (pct % 25 === 0) ? 4 : (pct % 10 === 0 ? 10 : 20);
        const base = randInt(2, 18) * step;
        const ans = (pct * base) / 100;
        return {
          mode: 'free',
          prompt: `Calculate <strong>${pct}%</strong> of <strong>${base}</strong>.`,
          expected: [String(ans)], displayAnswer: String(ans),
          formatHint: 'Enter a whole number.',
          hint: `Find 10% (${base / 10}) or 1% (${base / 100}) first, then scale up to ${pct}%.`,
          solution: `${pct}% of ${base} = (${pct} ÷ 100) × ${base} = <strong>${ans}</strong>.`
        };
      }
    },

    // Grade 3
    {
      id: 'num-g3-neg',
      domain: 'Number',
      years: [7, 8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Grade 3',
      unit: 'Grade 3 • Arithmetic & Ratio',
      topic: 'Negative Numbers Arithmetic',
      tier: 'foundation',
      title: 'Negative Numbers Arithmetic',
      syllabus: 'Add, subtract, multiply, and divide with negative integers, including combined signs.',
      generate() {
        const mode = pickMode(this, ['addNeg', 'subNeg', 'negAddNeg', 'combo3', 'mul', 'div']);
        if (mode === 'addNeg') {
          const a = randInt(2, 12), b = randInt(2, 11);
          const ans = a - b;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a} + (−${b})</strong>`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter an integer (include − if negative).',
            hint: `${a} + (−${b}) = ${a} − ${b}.`,
            solution: `${a} + (−${b}) = ${a} − ${b} = <strong>${ans}</strong>.`
          };
        }
        if (mode === 'subNeg') {
          const a = randInt(-9, 10), b = randInt(2, 9);
          const ans = a + b;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a} − (−${b})</strong>`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter an integer (include − if negative).',
            hint: `${a} − (−${b}) = ${a} + ${b}.`,
            solution: `${a} − (−${b}) = ${a} + ${b} = <strong>${ans}</strong>.`
          };
        }
        if (mode === 'negAddNeg') {
          const a = randInt(2, 10), b = randInt(2, 10);
          const ans = -a - b;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>−${a} + (−${b})</strong>`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a negative integer.',
            hint: `Start at −${a} and move ${b} steps left.`,
            solution: `−${a} + (−${b}) = −${a} − ${b} = <strong>${ans}</strong>.`
          };
        }
        if (mode === 'combo3') {
          const a = randInt(2, 9), b = randInt(5, 13), c = randInt(2, 8);
          const ans = a - b - c;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a} − ${b} + (−${c})</strong>`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter an integer (include − if negative).',
            hint: `First ${a} − ${b} = ${a - b}, then subtract ${c}.`,
            solution: `${a} − ${b} − ${c} = ${a - b} − ${c} = <strong>${ans}</strong>.`
          };
        }
        if (mode === 'mul') {
          const a = -randInt(2, 9), b = pick([-1, 1]) * randInt(2, 8);
          const ans = a * b;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>(${a}) × (${b})</strong>`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter an integer (include − if negative).',
            hint: `Multiply ${Math.abs(a)} × ${Math.abs(b)} and apply the sign rule.`,
            solution: `(${a}) × (${b}) = <strong>${ans}</strong>.`
          };
        }
        const b = -randInt(2, 8), ans = pick([-1, 1]) * randInt(2, 9);
        const a = b * ans;
        return {
          mode: 'free',
          prompt: `Calculate: <strong>(${a}) ÷ (${b})</strong>`,
          expected: [String(ans)], displayAnswer: String(ans),
          formatHint: 'Enter an integer (include − if negative).',
          hint: `Divide ${Math.abs(a)} by ${Math.abs(b)} and apply the sign rule.`,
          solution: `(${a}) ÷ (${b}) = <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'num-g3-ratio',
      domain: 'Number',
      years: [7, 8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Grade 3',
      unit: 'Grade 3 • Arithmetic & Ratio',
      topic: 'Sharing in a Ratio',
      tier: 'foundation',
      title: 'Sharing in a Ratio (2-Part & 3-Part)',
      syllabus: 'Divide a given quantity into two or three parts in a given ratio.',
      generate() {
        const isThree = pickMode(this, [true, false]);
        if (isThree) {
          const parts = pickFresh(this, 'g3_r3', [[1, 2, 3], [2, 3, 5], [1, 3, 4], [2, 3, 4], [2, 5, 3], [3, 4, 5], [1, 2, 5]]);
          const sum = parts[0] + parts[1] + parts[2];
          const partVal = randInt(4, 15);
          const total = sum * partVal;
          const idx = pick([0, 1, 2]);
          const names = ['first', 'second', 'third'];
          const ans = parts[idx] * partVal;
          return {
            mode: 'free',
            prompt: `Share <strong>£${total}</strong> in the ratio <strong>${parts.join(' : ')}</strong>. What is the <strong>${names[idx]}</strong> share?`,
            expected: [String(ans)], displayAnswer: `£${ans}`,
            formatHint: 'Enter a whole number (units in £).',
            hint: `Total parts = ${parts.join(' + ')} = ${sum}. Divide £${total} by ${sum}, then multiply by ${parts[idx]}.`,
            solution: `1 part = £${total} ÷ ${sum} = £${partVal}. ${names[idx][0].toUpperCase() + names[idx].slice(1)} share = ${parts[idx]} × £${partVal} = <strong>£${ans}</strong>.`
          };
        }
        const r1 = randInt(2, 6), r2 = randInt(2, 6);
        const part = randInt(4, 14);
        const total = (r1 + r2) * part;
        const askSecond = Math.random() < 0.5;
        const chosen = askSecond ? r2 : r1;
        const ans = chosen * part;
        return {
          mode: 'free',
          prompt: `Share <strong>£${total}</strong> in the ratio <strong>${r1} : ${r2}</strong>. What is the <strong>${askSecond ? 'second' : 'first'}</strong> share?`,
          expected: [String(ans)], displayAnswer: `£${ans}`,
          formatHint: 'Enter a whole number (units in £).',
          hint: `Total parts = ${r1} + ${r2} = ${r1 + r2}. Divide £${total} by ${r1 + r2}, then multiply by ${chosen}.`,
          solution: `1 part = £${total} ÷ ${r1 + r2} = £${part}. Share = ${chosen} × £${part} = <strong>£${ans}</strong>.`
        };
      }
    },
    {
      id: 'num-g3-frac',
      domain: 'Number',
      years: [6, 7, 8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Grade 3',
      unit: 'Grade 3 • Arithmetic & Ratio',
      topic: 'Fraction Addition & Subtraction',
      tier: 'foundation',
      title: 'Fraction Addition & Subtraction (Different Denominators)',
      syllabus: 'Add and subtract fractions with different denominators and write answers in simplest form.',
      generate() {
        const isSub = pickMode(this, [true, false]);
        const d1 = pick([3, 4, 5, 6, 8]);
        let d2 = pick([2, 3, 4, 5, 6]);
        while (d2 === d1) d2 = pick([2, 3, 4, 5, 6]);
        let n1 = randInt(1, d1 - 1), n2 = randInt(1, d2 - 1);
        let f1 = n1 / d1, f2 = n2 / d2;
        if (isSub && f1 <= f2) {
          if (f1 === f2) {
            n1 = d1 - 1; n2 = 1;
            if (n1 / d1 <= n2 / d2) { [n1, d1, n2, d2] = [5, 6, 1, 4]; }
          } else {
            [n1, d1, n2, d2] = [n2, d2, n1, d1];
          }
        }
        const common = lcm(d1, d2);
        const aNum = n1 * (common / d1);
        const bNum = n2 * (common / d2);
        const num = isSub ? (aNum - bNum) : (aNum + bNum);
        const g = gcd(num, common);
        const simpNum = num / g, simpDen = common / g;
        const simp = simpDen === 1 ? String(simpNum) : `${simpNum}/${simpDen}`;
        const op = isSub ? '−' : '+';
        return {
          mode: 'free',
          strictFraction: simpDen !== 1,
          prompt: `Calculate <strong>${n1}/${d1} ${op} ${n2}/${d2}</strong>. Give your answer as a simplified fraction.`,
          expected: [simp, String(roundTo(num / common, 4))], displayAnswer: simp,
          formatHint: 'Enter a simplified fraction (e.g. 5/12).',
          hint: `Use common denominator ${common}, then ${isSub ? 'subtract' : 'add'} the numerators.`,
          solution: `${aNum}/${common} ${op} ${bNum}/${common} = ${num}/${common} = <strong>${simp}</strong>.`
        };
      }
    },
    {
      id: 'num-g3-est',
      domain: 'Number',
      years: [7, 8, 9, 10],
      gradeNum: 3,
      gradeLabel: 'Grade 3',
      unit: 'Grade 3 • Arithmetic & Ratio',
      topic: 'Estimation (Rounding to 1 s.f.)',
      tier: 'foundation',
      title: 'Estimation (Rounding to 1 Significant Figure)',
      syllabus: 'Estimate multiplication, division, and addition/subtraction by rounding each number to 1 significant figure.',
      generate() {
        const mode = pickMode(this, ['mul', 'div', 'addsub']);
        const makeNear1SF = (tens, roundUp) => {
          if (roundUp) return (tens - 1) * 10 + randInt(6, 9);
          return tens * 10 + randInt(1, 4);
        };

        if (mode === 'mul') {
          const t1 = randInt(2, 9), t2 = randInt(2, 9);
          const a = makeNear1SF(t1, Math.random() < 0.5);
          const b = makeNear1SF(t2, Math.random() < 0.5);
          const r1 = t1 * 10, r2 = t2 * 10;
          const ans = r1 * r2;
          return {
            mode: 'free',
            prompt: `Estimate <strong>${a} × ${b}</strong> by rounding each number to <strong>1 significant figure</strong>.`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `${a} rounds to ${r1} and ${b} rounds to ${r2}.`,
            solution: `${r1} × ${r2} = <strong>${ans}</strong>.`
          };
        } else if (mode === 'div') {
          const cleanDivs = [
            [60, 20, 3], [80, 20, 4], [90, 30, 3], [80, 40, 2],
            [200, 40, 5], [200, 50, 4], [300, 50, 6], [300, 60, 5],
            [400, 50, 8], [400, 80, 5], [600, 20, 30], [600, 30, 20],
            [800, 40, 20], [900, 30, 30]
          ];
          const [rNum, rDen, ans] = pickFresh(this, 'g3_est_div', cleanDivs);
          const dTens = rDen / 10;
          const den = makeNear1SF(dTens, Math.random() < 0.5);
          const num = rNum < 100
            ? rNum + pick([-4, -3, -2, 1, 2, 3, 4])
            : rNum + pick([-38, -24, -15, 16, 27, 42]);
          return {
            mode: 'free',
            prompt: `Estimate <strong>${num} ÷ ${den}</strong> by rounding each number to <strong>1 significant figure</strong>.`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `${num} rounds to ${rNum} and ${den} rounds to ${rDen}.`,
            solution: `${rNum} ÷ ${rDen} = <strong>${ans}</strong>.`
          };
        } else {
          const h1 = randInt(3, 9), h2 = randInt(2, 7);
          const isSub = Math.random() < 0.5 && h1 > h2;
          const a = (Math.random() < 0.5 ? h1 * 100 + randInt(11, 44) : (h1 - 1) * 100 + randInt(56, 94));
          const b = (Math.random() < 0.5 ? h2 * 100 + randInt(11, 44) : (h2 - 1) * 100 + randInt(56, 94));
          const r1 = h1 * 100, r2 = h2 * 100;
          const ans = isSub ? r1 - r2 : r1 + r2;
          return {
            mode: 'free',
            prompt: `Estimate <strong>${a} ${isSub ? '−' : '+'} ${b}</strong> by rounding each number to <strong>1 significant figure</strong>.`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `${a} rounds to ${r1} and ${b} rounds to ${r2}.`,
            solution: `${r1} ${isSub ? '−' : '+'} ${r2} = <strong>${ans}</strong>.`
          };
        }
      }
    },

    // Grade 4
    {
      id: 'num-g4-hcf',
      domain: 'Number',
      years: [6, 7, 8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Grade 4',
      unit: 'Grade 4 • Factors, Multiples & Multipliers',
      topic: 'Highest Common Factor (HCF)',
      tier: 'foundation',
      title: 'Highest Common Factor (HCF)',
      syllabus: 'Find the highest common factor of two integers.',
      generate() {
        const k = pickFresh(this, 'g4_hcf_k', [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18]);
        const coprimes = [[2, 3], [2, 5], [2, 7], [3, 4], [3, 5], [3, 7], [4, 5], [4, 7], [5, 6], [5, 7], [5, 8], [3, 8]];
        const [p, q] = pick(coprimes);
        const swap = Math.random() < 0.5;
        const a = swap ? k * q : k * p;
        const b = swap ? k * p : k * q;
        return {
          mode: 'free',
          prompt: `Find the <strong>Highest Common Factor (HCF)</strong> of <strong>${a}</strong> and <strong>${b}</strong>.`,
          expected: [String(k)], displayAnswer: String(k),
          formatHint: 'Enter a whole number.',
          hint: `List the factors or prime factors of ${a} and ${b} and take the highest factor shared by both.`,
          solution: `${a} = ${k} × ${a / k} and ${b} = ${k} × ${b / k}. Since ${a / k} and ${b / k} share no common factor > 1, HCF = <strong>${k}</strong>.`
        };
      }
    },
    {
      id: 'num-g4-lcm',
      domain: 'Number',
      years: [6, 7, 8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Grade 4',
      unit: 'Grade 4 • Factors, Multiples & Multipliers',
      topic: 'Lowest Common Multiple (LCM)',
      tier: 'foundation',
      title: 'Lowest Common Multiple (LCM)',
      syllabus: 'Find the lowest common multiple of two integers.',
      generate() {
        const k = pickFresh(this, 'g4_lcm_k', [1, 2, 3, 4, 5, 6]);
        const coprimes = [[2, 3], [2, 5], [2, 7], [3, 4], [3, 5], [3, 7], [4, 5], [5, 6], [5, 7], [3, 8], [4, 9]];
        const [p, q] = pick(coprimes);
        const swap = Math.random() < 0.5;
        const a = swap ? k * q : k * p;
        const b = swap ? k * p : k * q;
        const ans = k * p * q;
        return {
          mode: 'free',
          prompt: `Find the <strong>Lowest Common Multiple (LCM)</strong> of <strong>${a}</strong> and <strong>${b}</strong>.`,
          expected: [String(ans)], displayAnswer: String(ans),
          formatHint: 'Enter a whole number.',
          hint: `List multiples of ${Math.max(a, b)} until you find one divisible by ${Math.min(a, b)} (or use (${a} × ${b}) ÷ HCF).`,
          solution: `HCF(${a}, ${b}) = ${k}, so LCM = (${a} × ${b}) ÷ ${k} = <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'num-g4-pctinc',
      domain: 'Number',
      years: [6, 7, 8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Grade 4',
      unit: 'Grade 4 • Factors, Multiples & Multipliers',
      topic: 'Percentage Increase & Decrease',
      tier: 'foundation',
      title: 'Percentage Increase & Decrease (Multipliers)',
      syllabus: 'Increase or decrease an amount by a given percentage using multipliers.',
      generate() {
        const orig = randInt(4, 15) * 20;
        const pct = pickFresh(this, 'g4_pct', [15, 20, 25, 30, 35, 40]);
        const isInc = pickMode(this, [true, false]);
        const mult = isInc ? (1 + pct / 100) : (1 - pct / 100);
        const ans = roundTo(orig * mult, 2);
        return {
          mode: 'free',
          prompt: `${isInc ? 'Increase' : 'Decrease'} <strong>£${orig}</strong> by <strong>${pct}%</strong>.`,
          expected: [String(ans)], displayAnswer: `£${ans}`,
          formatHint: 'Enter a number (units in £, up to 2 d.p.).',
          hint: `Multiply ${orig} by ${mult.toFixed(2)}.`,
          solution: `${orig} × ${mult.toFixed(2)} = <strong>£${ans}</strong>.`
        };
      }
    },
    {
      id: 'num-g4-idx',
      domain: 'Number',
      years: [8, 9, 10],
      gradeNum: 4,
      gradeLabel: 'Grade 4',
      unit: 'Grade 4 • Factors, Multiples & Multipliers',
      topic: 'Index Laws (Positive & Double Powers)',
      tier: 'foundation',
      title: 'Index Laws (Positive, Division & Power of a Power)',
      syllabus: 'Simplify expressions using multiplication, division, and power-of-a-power index laws including coefficients.',
      generate() {
        const type = pickMode(this, [0, 1, 2, 3]);
        if (type === 0) {
          const a = pick([2, 3, 4, 5]);
          const m = randInt(2, 5), n = pick([2, 3]);
          const coeff = Math.pow(a, n), pow = m * n;
          const ans = `${coeff}x^${pow}`;
          const wrongCoeff = a * n !== coeff ? a * n : a + n;
          const distractors = [
            `${wrongCoeff}x^${pow}`,
            `${coeff}x^${m + n}`,
            `${a}x^${pow}`,
            `${coeff}x^${pow + 1}`
          ].filter((d, i, arr) => d !== ans && arr.indexOf(d) === i);
          const mc = makeMC(ans, distractors.slice(0, 3));
          return {
            mode: 'mc',
            prompt: `Simplify <strong>(${a}x<sup>${m}</sup>)<sup>${n}</sup></strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `Raise both the coefficient (${a}<sup>${n}</sup>) and the power of x (multiply ${m} × ${n}).`,
            solution: `${a}<sup>${n}</sup> × x<sup>${m}×${n}</sup> = <strong>${coeff}x<sup>${pow}</sup></strong>.`
          };
        }
        if (type === 1) {
          const base = pick([2, 3, 5, 7]);
          const m = randInt(2, 5), n = randInt(2, 4);
          const ans = m * n;
          return {
            mode: 'free',
            prompt: `Simplify <strong>(${base}<sup>${m}</sup>)<sup>${n}</sup></strong> as ${base}<sup>k</sup>. What is <strong>k</strong>?`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: 'For a power of a power, multiply the indices.',
            solution: `${m} × ${n} = <strong>${ans}</strong>.`
          };
        }
        const base = pick([2, 3, 5, 7]);
        const p1 = randInt(4, 9), p2 = randInt(2, 5);
        const isDiv = type === 2;
        const ans = isDiv ? p1 - p2 : p1 + p2;
        return {
          mode: 'free',
          prompt: `Simplify <strong>${base}<sup>${p1}</sup> ${isDiv ? '÷' : '×'} ${base}<sup>${p2}</sup></strong> as ${base}<sup>n</sup>. What is <strong>n</strong>?`,
          expected: [String(ans)], displayAnswer: String(ans),
          formatHint: 'Enter a whole number.',
          hint: isDiv ? 'When dividing with the same base, subtract the powers.' : 'When multiplying with the same base, add the powers.',
          solution: `${p1} ${isDiv ? '−' : '+'} ${p2} = <strong>${ans}</strong>.`
        };
      }
    },

    // Grade 5
    {
      id: 'num-g5-std',
      domain: 'Number',
      years: [9, 10],
      gradeNum: 5,
      gradeLabel: 'Grade 5',
      unit: 'Grade 5 • Standard Form, Growth & Bounds',
      topic: 'Standard Form Calculations',
      tier: 'foundation',
      title: 'Standard Form Arithmetic (×, ÷, +, −)',
      syllabus: 'Add, subtract, multiply, and divide numbers in standard form A × 10ⁿ, adjusting indices when needed.',
      generate() {
        const op = pickMode(this, ['mul', 'div', 'add', 'sub']);
        if (op === 'mul') {
          const pairs = [[3, 4], [4, 5], [5, 6], [4, 3], [6, 2], [7, 2], [2.5, 6], [2, 3]];
          const [a, b] = pick(pairs);
          const p1 = randInt(2, 6), p2 = randInt(2, 5);
          const rawCoeff = roundTo(a * b, 2);
          let coeff = rawCoeff, pow = p1 + p2;
          let adjusted = false;
          if (coeff >= 10) { coeff = roundTo(coeff / 10, 2); pow += 1; adjusted = true; }
          const ans = `${coeff} × 10^${pow}`;
          const candidates = [
            `${rawCoeff} × 10^${p1 + p2}`,
            `${coeff} × 10^${pow - 1}`,
            `${coeff} × 10^${pow + 1}`,
            `${coeff} × 10^${p1 * p2}`
          ].filter((d, i, arr) => d !== ans && arr.indexOf(d) === i);
          const mc = makeMC(ans, candidates.slice(0, 3));
          return {
            mode: 'mc',
            prompt: `Calculate <strong>(${a} × 10<sup>${p1}</sup>) × (${b} × 10<sup>${p2}</sup>)</strong> in standard form.`,
            ...mc,
            displayAnswer: ans,
            hint: adjusted
              ? `Multiply ${a} × ${b} = ${rawCoeff}, add powers, then adjust so 1 ≤ A < 10.`
              : 'Multiply the front numbers and add the powers of 10.',
            solution: `${rawCoeff} × 10<sup>${p1 + p2}</sup> = <strong>${ans}</strong>.`
          };
        }
        if (op === 'div') {
          const pairs = [[2, 4], [3, 6], [1.5, 3], [2, 5], [8, 2], [9, 3], [6, 1.5]];
          const [a, b] = pick(pairs);
          const p1 = randInt(5, 9), p2 = randInt(2, 4);
          const rawCoeff = roundTo(a / b, 2);
          let coeff = rawCoeff, pow = p1 - p2;
          let adjusted = false;
          if (coeff < 1) { coeff = roundTo(coeff * 10, 2); pow -= 1; adjusted = true; }
          const ans = `${coeff} × 10^${pow}`;
          const candidates = [
            `${rawCoeff} × 10^${p1 - p2}`,
            `${coeff} × 10^${pow + 1}`,
            `${coeff} × 10^${pow - 1}`,
            `${coeff} × 10^${p1 + p2}`
          ].filter((d, i, arr) => d !== ans && arr.indexOf(d) === i);
          const mc = makeMC(ans, candidates.slice(0, 3));
          return {
            mode: 'mc',
            prompt: `Calculate <strong>(${a} × 10<sup>${p1}</sup>) ÷ (${b} × 10<sup>${p2}</sup>)</strong> in standard form.`,
            ...mc,
            displayAnswer: ans,
            hint: adjusted
              ? `Divide ${a} ÷ ${b} = ${rawCoeff}, subtract powers, then adjust so 1 ≤ A < 10.`
              : 'Divide the front numbers and subtract the powers of 10.',
            solution: `${rawCoeff} × 10<sup>${p1 - p2}</sup> = <strong>${ans}</strong>.`
          };
        }
        if (op === 'add') {
          const p = randInt(3, 6);
          const samePow = Math.random() < 0.5;
          if (samePow) {
            const a = randInt(5, 8), b = randInt(5, 9);
            const sum = a + b;
            const ans = `${roundTo(sum / 10, 1)} × 10^${p + 1}`;
            const mc = makeMC(ans, [
              `${sum} × 10^${p}`,
              `${roundTo(sum / 10, 1)} × 10^${p}`,
              `${roundTo(sum / 10, 1)} × 10^${p * 2}`
            ]);
            return {
              mode: 'mc',
              prompt: `Calculate <strong>(${a} × 10<sup>${p}</sup>) + (${b} × 10<sup>${p}</sup>)</strong> in standard form.`,
              ...mc,
              displayAnswer: ans,
              hint: `Add ${a} + ${b} = ${sum}, then rewrite ${sum} × 10^${p} in standard form.`,
              solution: `${sum} × 10<sup>${p}</sup> = <strong>${ans}</strong>.`
            };
          }
          const a = randInt(2, 7), b = randInt(2, 8);
          const coeff = roundTo(a + b / 10, 1);
          const ans = `${coeff} × 10^${p + 1}`;
          const mc = makeMC(ans, [
            `${a + b} × 10^${p + 1}`,
            `${coeff} × 10^${p}`,
            `${roundTo(b + a / 10, 1)} × 10^${p + 1}`
          ]);
          return {
            mode: 'mc',
            prompt: `Calculate <strong>(${a} × 10<sup>${p + 1}</sup>) + (${b} × 10<sup>${p}</sup>)</strong> in standard form.`,
            ...mc,
            displayAnswer: ans,
            hint: `Convert ${b} × 10^${p} to 0.${b} × 10^${p + 1}, then add.`,
            solution: `(${a} + 0.${b}) × 10<sup>${p + 1}</sup> = <strong>${ans}</strong>.`
          };
        }
        const p = randInt(3, 6);
        const a = randInt(3, 8), b = randInt(2, 8);
        const coeff = roundTo(a - b / 10, 1);
        const ans = `${coeff} × 10^${p + 1}`;
        const mc = makeMC(ans, [
          `${Math.abs(a - b)} × 10^${p + 1}`,
          `${coeff} × 10^${p}`,
          `${roundTo(a + b / 10, 1)} × 10^${p + 1}`
        ]);
        return {
          mode: 'mc',
          prompt: `Calculate <strong>(${a} × 10<sup>${p + 1}</sup>) − (${b} × 10<sup>${p}</sup>)</strong> in standard form.`,
          ...mc,
          displayAnswer: ans,
          hint: `Rewrite ${b} × 10^${p} as 0.${b} × 10^${p + 1}, then subtract.`,
          solution: `(${a} − 0.${b}) × 10<sup>${p + 1}</sup> = <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'num-g5-comp',
      domain: 'Number',
      years: [9, 10],
      gradeNum: 5,
      gradeLabel: 'Grade 5',
      unit: 'Grade 5 • Standard Form, Growth & Bounds',
      topic: 'Compound Interest & Depreciation',
      tier: 'foundation',
      title: 'Compound Interest & Depreciation',
      syllabus: 'Calculate compound interest and compound depreciation over multiple years using multipliers.',
      generate() {
        const isDepreciation = pickMode(this, [false, false, true]);
        const principal = pickFresh(this, 'g5_prin', [400, 500, 600, 750, 800, 1000, 1200, 1500, 2000, 2500, 3000, 4000, 5000, 8000, 12000]);
        const rate = isDepreciation
          ? pick([5, 8, 10, 12, 15, 20])
          : pick([2, 2.5, 3, 3.5, 4, 5, 6, 8, 10]);
        const years = randInt(2, 5);
        const mult = isDepreciation ? (1 - rate / 100) : (1 + rate / 100);
        const ans = roundTo(principal * Math.pow(mult, years), 2);
        const prompt = isDepreciation
          ? `A car worth <strong>£${commaNum(principal)}</strong> depreciates by <strong>${rate}%</strong> per year. Find its value after <strong>${years} years</strong> to the nearest penny.`
          : `<strong>£${commaNum(principal)}</strong> is invested at <strong>${rate}%</strong> compound interest per year. Find the total value after <strong>${years} years</strong> to the nearest penny.`;
        return {
          mode: 'free',
          prompt,
          expected: [String(ans), ans.toFixed(2)], displayAnswer: `£${ans.toFixed(2)}`, tol: 0.02,
          formatHint: 'Enter an amount in £ to 2 d.p.',
          hint: `Multiplier = ${roundTo(mult, 4)}. Calculate ${principal} × ${roundTo(mult, 4)}^${years}.`,
          solution: `${principal} × (${roundTo(mult, 4)})<sup>${years}</sup> = <strong>£${ans.toFixed(2)}</strong>.`
        };
      }
    },
    {
      id: 'num-g5-revpct',
      domain: 'Number',
      years: [8, 9, 10],
      gradeNum: 5,
      gradeLabel: 'Grade 5',
      unit: 'Grade 5 • Standard Form, Growth & Bounds',
      topic: 'Reverse Percentages (Increase & Decrease)',
      tier: 'foundation',
      title: 'Reverse Percentages (Increase & Decrease)',
      syllabus: 'Find an original amount before a percentage increase or percentage decrease.',
      generate() {
        const isIncrease = pickMode(this, [true, false]);
        const pct = isIncrease
          ? pick([10, 15, 20, 25, 30, 40, 50, 60])
          : pick([10, 15, 20, 25, 30, 35, 40]);
        const orig = randInt(4, 30) * 10;
        const mult = isIncrease ? (1 + pct / 100) : (1 - pct / 100);
        const finalPrice = roundTo(orig * mult, 2);
        const prompt = isIncrease
          ? `After a <strong>${pct}% increase</strong>, the price of an item is <strong>£${finalPrice}</strong>. Find the <strong>original price</strong>.`
          : `In a sale, all prices are reduced by <strong>${pct}%</strong>. A jacket now costs <strong>£${finalPrice}</strong>. Find its <strong>original price</strong>.`;
        return {
          mode: 'free',
          prompt,
          expected: [String(orig)], displayAnswer: `£${orig}`,
          formatHint: 'Enter the original price in £.',
          hint: `£${finalPrice} represents ${isIncrease ? 100 + pct : 100 - pct}% (multiplier ${roundTo(mult, 2)}). Divide £${finalPrice} by ${roundTo(mult, 2)}.`,
          solution: `£${finalPrice} ÷ ${roundTo(mult, 2)} = <strong>£${orig}</strong>.`
        };
      }
    },
    {
      id: 'num-g5-ub',
      domain: 'Number',
      years: [9, 10],
      gradeNum: 5,
      gradeLabel: 'Grade 5',
      unit: 'Grade 5 • Standard Form, Growth & Bounds',
      topic: 'Upper & Lower Bounds (Single Values)',
      tier: 'foundation',
      title: 'Upper & Lower Bounds (Single Values)',
      syllabus: 'Find upper and lower bounds of measurements rounded to the nearest whole unit, 10, or 1 decimal place.',
      generate() {
        const mode = pickMode(this, ['nearest1', 'nearest10', 'dp1']);
        if (mode === 'nearest1') {
          const len = randInt(6, 25);
          const askUpper = Math.random() < 0.5;
          const ans = askUpper ? len + 0.5 : len - 0.5;
          return {
            mode: 'free',
            prompt: `A length measures <strong>${len} cm</strong> to the nearest cm. State its <strong>${askUpper ? 'upper' : 'lower'} bound</strong> in cm.`,
            expected: [String(ans)], displayAnswer: `${ans} cm`,
            formatHint: 'Enter a number in cm.',
            hint: askUpper ? `${len} + 0.5.` : `${len} − 0.5.`,
            solution: `${len} ${askUpper ? '+' : '−'} 0.5 = <strong>${ans} cm</strong>.`
          };
        } else if (mode === 'nearest10') {
          const val = randInt(3, 15) * 10;
          const askUpper = Math.random() < 0.5;
          const ans = askUpper ? val + 5 : val - 5;
          return {
            mode: 'free',
            prompt: `A crowd is <strong>${val}</strong> to the nearest 10. State its <strong>${askUpper ? 'upper' : 'lower'} bound</strong>.`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a number.',
            hint: askUpper ? `${val} + 5.` : `${val} − 5.`,
            solution: `${val} ${askUpper ? '+' : '−'} 5 = <strong>${ans}</strong>.`
          };
        } else {
          const base = roundTo(randInt(24, 88) / 10, 1);
          const askUpper = Math.random() < 0.5;
          const ans = roundTo(askUpper ? base + 0.05 : base - 0.05, 2);
          return {
            mode: 'free',
            prompt: `A mass is <strong>${base.toFixed(1)} kg</strong> to 1 decimal place. State its <strong>${askUpper ? 'upper' : 'lower'} bound</strong> in kg.`,
            expected: [String(ans)], displayAnswer: `${ans} kg`,
            formatHint: 'Enter a number in kg.',
            hint: askUpper ? `${base.toFixed(1)} + 0.05.` : `${base.toFixed(1)} − 0.05.`,
            solution: `${base.toFixed(1)} ${askUpper ? '+' : '−'} 0.05 = <strong>${ans} kg</strong>.`
          };
        }
      }
    },
    {
      id: 'num-g5-expdecay',
      domain: 'Number',
      years: [9, 10],
      gradeNum: 5,
      gradeLabel: 'Grade 5',
      unit: 'Grade 5 • Standard Form, Growth & Bounds',
      topic: 'Exponential Decay',
      tier: 'foundation',
      title: 'Exponential Decay',
      syllabus: 'Model repeated percentage decrease over varied time intervals and contexts.',
      generate() {
        const contexts = [
          { item: 'A radioactive sample', unit: 'g', timeUnit: 'hours' },
          { item: 'A tank of water', unit: 'litres', timeUnit: 'hours' },
          { item: 'A colony of bacteria', unit: 'cells', timeUnit: 'days' },
          { item: 'A hot drink’s excess temperature', unit: '°C', timeUnit: 'minutes' }
        ];
        const ctx = pickFresh(this, 'g5_decay_ctx', contexts);
        const start = pick([200, 250, 400, 500, 600, 800, 1000, 1200, 1500, 2000]);
        const rate = pick([5, 10, 12, 15, 20, 25, 30]);
        const t = randInt(2, 5);
        const mult = roundTo(1 - rate / 100, 2);
        const ans = roundTo(start * Math.pow(mult, t), 1);
        return {
          mode: 'free',
          prompt: `${ctx.item} starts at <strong>${start} ${ctx.unit}</strong> and decreases by <strong>${rate}%</strong> every ${ctx.timeUnit.slice(0, -1)}. Find the amount remaining after <strong>${t} ${ctx.timeUnit}</strong> (to 1 d.p. if needed).`,
          expected: [String(ans), ans.toFixed(1)], displayAnswer: `${ans} ${ctx.unit}`, tol: 0.15,
          formatHint: `Enter a number in ${ctx.unit} (to 1 d.p. if needed).`,
          hint: `Multiplier = ${mult}. Calculate ${start} × ${mult}^${t}.`,
          solution: `${start} × (${mult})<sup>${t}</sup> = <strong>${ans} ${ctx.unit}</strong>.`
        };
      }
    },

    // Grade 6 (Higher)
    {
      id: 'num-g6-negidx',
      domain: 'Number',
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Grade 6',
      unit: 'Grade 6 • Indices, Recurring Decimals & Proportion',
      topic: 'Negative & Fractional Indices',
      tier: 'higher',
      title: 'Negative & Negative-Fractional Indices',
      syllabus: 'Evaluate negative integer indices, negative powers of fractions, and negative fractional indices.',
      generate() {
        const mode = pickMode(this, ['negInt', 'negFracBase', 'negUnitFrac', 'negNonUnitFrac']);
        if (mode === 'negInt') {
          const base = randInt(2, 9);
          const exp = base <= 4 ? randInt(1, 3) : randInt(1, 2);
          const den = Math.pow(base, exp);
          const ans = `1/${den}`;
          return {
            mode: 'free',
            strictFraction: true,
            prompt: `Evaluate <strong>${base}<sup>−${exp}</sup></strong> as a fraction.`,
            expected: [ans, String(roundTo(1 / den, 4))], displayAnswer: ans,
            formatHint: 'Enter a fraction (e.g. 1/9).',
            hint: `a^(−n) = 1 / a^n, so ${base}^(−${exp}) = 1 / ${base}^${exp}.`,
            solution: `1 / ${base}<sup>${exp}</sup> = <strong>${ans}</strong>.`
          };
        } else if (mode === 'negFracBase') {
          const num = randInt(2, 5);
          let den = randInt(2, 6);
          while (gcd(num, den) !== 1) den = randInt(2, 7);
          const exp = pick([1, 2]);
          const rNum = Math.pow(den, exp), rDen = Math.pow(num, exp);
          const ans = `${rNum}/${rDen}`;
          const mc = makeMC(ans, [`${rDen}/${rNum}`, `-${rNum}/${rDen}`, `${den * exp}/${num * exp}`]);
          return {
            mode: 'mc',
            prompt: `Evaluate <strong>(${num}/${den})<sup>−${exp}</sup></strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `A negative power flips the fraction: (${num}/${den})^(−${exp}) = (${den}/${num})^${exp}.`,
            solution: `(${den}/${num})<sup>${exp}</sup> = <strong>${ans}</strong>.`
          };
        } else if (mode === 'negUnitFrac') {
          const item = pickFresh(this, 'g6_nuf', [
            [4, '-1/2', '1/2'], [9, '-1/2', '1/3'], [16, '-1/2', '1/4'], [25, '-1/2', '1/5'],
            [36, '-1/2', '1/6'], [49, '-1/2', '1/7'], [64, '-1/2', '1/8'], [81, '-1/2', '1/9'],
            [8, '-1/3', '1/2'], [27, '-1/3', '1/3'], [64, '-1/3', '1/4'], [125, '-1/3', '1/5'],
            [16, '-1/4', '1/2'], [81, '-1/4', '1/3']
          ]);
          return {
            mode: 'free',
            strictFraction: true,
            prompt: `Evaluate <strong>${item[0]}<sup>${item[1]}</sup></strong> as a fraction.`,
            expected: [item[2]], displayAnswer: item[2],
            formatHint: 'Enter a fraction (e.g. 1/3).',
            hint: 'Take the root first, then take the reciprocal (1 ÷ root).',
            solution: `${item[0]}<sup>${item[1]}</sup> = <strong>${item[2]}</strong>.`
          };
        } else {
          const item = pickFresh(this, 'g6_nnuf', [
            [8, '-2/3', '1/4'], [27, '-2/3', '1/9'], [64, '-2/3', '1/16'], [125, '-2/3', '1/25'],
            [4, '-3/2', '1/8'], [9, '-3/2', '1/27'], [16, '-3/2', '1/64'], [16, '-3/4', '1/8'], [81, '-3/4', '1/27']
          ]);
          return {
            mode: 'free',
            strictFraction: true,
            prompt: `Evaluate <strong>${item[0]}<sup>${item[1]}</sup></strong> as a fraction.`,
            expected: [item[2]], displayAnswer: item[2],
            formatHint: 'Enter a fraction (e.g. 1/9).',
            hint: 'Evaluate the positive fractional power first, then take its reciprocal.',
            solution: `${item[0]}<sup>${item[1]}</sup> = <strong>${item[2]}</strong>.`
          };
        }
      }
    },
    {
      id: 'num-g6-fracidx',
      domain: 'Number',
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Grade 6',
      unit: 'Grade 6 • Indices, Recurring Decimals & Proportion',
      topic: 'Unit Fractional Indices (a^(1/n))',
      tier: 'higher',
      title: 'Unit Fractional Indices (a^(1/n))',
      syllabus: 'Evaluate square roots, cube roots, 4th roots, and 5th roots written as unit fractional indices.',
      generate() {
        const mode = pickMode(this, ['sq', 'cube', 'high']);
        if (mode === 'sq') {
          const root = randInt(2, 15);
          const base = root * root;
          return {
            mode: 'free',
            prompt: `Evaluate <strong>${base}<sup>1/2</sup></strong>.`,
            expected: [String(root)], displayAnswer: String(root),
            formatHint: 'Enter a whole number.',
            hint: 'a^(1/2) means √a.',
            solution: `√${base} = <strong>${root}</strong>.`
          };
        } else if (mode === 'cube') {
          const root = randInt(2, 10);
          const base = root * root * root;
          return {
            mode: 'free',
            prompt: `Evaluate <strong>${base}<sup>1/3</sup></strong>.`,
            expected: [String(root)], displayAnswer: String(root),
            formatHint: 'Enter a whole number.',
            hint: `a^(1/3) means ∛a (the cube root of ${base}).`,
            solution: `∛${base} = <strong>${root}</strong>.`
          };
        } else {
          const item = pickFresh(this, 'g6_fidx_h', [
            [16, '1/4', 2], [81, '1/4', 3], [256, '1/4', 4], [625, '1/4', 5],
            [32, '1/5', 2], [243, '1/5', 3], [64, '1/6', 2]
          ]);
          return {
            mode: 'free',
            prompt: `Evaluate <strong>${item[0]}<sup>${item[1]}</sup></strong>.`,
            expected: [String(item[2])], displayAnswer: String(item[2]),
            formatHint: 'Enter a whole number.',
            hint: `Find the number that raises to the power ${item[1].split('/')[1]} to give ${item[0]}.`,
            solution: `${item[2]}<sup>${item[1].split('/')[1]}</sup> = ${item[0]}, so ${item[0]}<sup>${item[1]}</sup> = <strong>${item[2]}</strong>.`
          };
        }
      }
    },
    {
      id: 'num-g6-recdec',
      domain: 'Number',
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Grade 6',
      unit: 'Grade 6 • Indices, Recurring Decimals & Proportion',
      topic: 'Recurring Decimals to Fractions',
      tier: 'higher',
      title: 'Recurring Decimals to Fractions (Pure & Mixed)',
      syllabus: 'Convert pure and mixed recurring decimals into simplified fractions algebraically.',
      generate() {
        const mode = pickMode(this, ['single', 'double', 'mixed1', 'mixed2']);
        const simp = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };

        if (mode === 'single') {
          const d = pickFresh(this, 'g6_rec1', [1, 2, 3, 4, 5, 6, 7, 8]);
          const [n, den] = simp(d, 9);
          const ans = `${n}/${den}`;
          return {
            mode: 'free',
            strictFraction: true,
            prompt: `Convert the recurring decimal <strong>0.${d}${d}${d}${d}...</strong> (0.${d}̇) into a <strong>simplified fraction</strong>.`,
            expected: [ans], displayAnswer: ans,
            formatHint: 'Enter a simplified fraction (e.g. 2/3).',
            hint: `Let x = 0.${d}${d}${d}... Then 10x − x = ${d}, so 9x = ${d}.`,
            solution: `9x = ${d} ⇒ x = ${d}/9 = <strong>${ans}</strong>.`
          };
        } else if (mode === 'double') {
          const d1 = randInt(1, 8);
          let d2 = randInt(1, 9);
          while (d2 === d1) d2 = randInt(1, 9);
          const val = d1 * 10 + d2;
          const [n, den] = simp(val, 99);
          const ans = `${n}/${den}`;
          return {
            mode: 'free',
            strictFraction: true,
            prompt: `Convert <strong>0.${val}${val}${val}...</strong> (0.${d1}̇${d2}̇) into a <strong>simplified fraction</strong>.`,
            expected: [ans], displayAnswer: ans,
            formatHint: 'Enter a simplified fraction (e.g. 4/33).',
            hint: `Let x = 0.${val}${val}... Then 100x − x = ${val}, so 99x = ${val}.`,
            solution: `99x = ${val} ⇒ x = ${val}/99 = <strong>${ans}</strong>.`
          };
        } else if (mode === 'mixed1') {
          const a = randInt(1, 8);
          let b = randInt(1, 8);
          while (b === a) b = randInt(1, 8);
          const rawNum = (a * 10 + b) - a;
          const [n, den] = simp(rawNum, 90);
          const ans = `${n}/${den}`;
          return {
            mode: 'free',
            strictFraction: true,
            prompt: `Convert <strong>0.${a}${b}${b}${b}...</strong> (0.${a}${b}̇) into a <strong>simplified fraction</strong>.`,
            expected: [ans], displayAnswer: ans,
            formatHint: 'Enter a simplified fraction (e.g. 7/45).',
            hint: `10x = ${a}.${b}${b}${b}... and 100x = ${a}${b}.${b}${b}${b}... Subtract to get 90x = ${rawNum}.`,
            solution: `90x = ${rawNum} ⇒ x = ${rawNum}/90 = <strong>${ans}</strong>.`
          };
        } else {
          const a = randInt(1, 7);
          const b = randInt(1, 8);
          let c = randInt(1, 9);
          while (c === b) c = randInt(1, 9);
          const rawNum = (a * 100 + b * 10 + c) - a;
          const [n, den] = simp(rawNum, 990);
          const ans = `${n}/${den}`;
          return {
            mode: 'free',
            strictFraction: true,
            prompt: `Convert <strong>0.${a}${b}${c}${b}${c}${b}${c}...</strong> (0.${a}${b}̇${c}̇) into a <strong>simplified fraction</strong>.`,
            expected: [ans], displayAnswer: ans,
            formatHint: 'Enter a simplified fraction.',
            hint: `10x = ${a}.${b}${c}${b}${c}... and 1000x = ${a}${b}${c}.${b}${c}... Subtract to get 990x = ${rawNum}.`,
            solution: `990x = ${rawNum} ⇒ x = ${rawNum}/990 = <strong>${ans}</strong>.`
          };
        }
      }
    },
    {
      id: 'num-g6-dirprop',
      domain: 'Number',
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Grade 6',
      unit: 'Grade 6 • Indices, Recurring Decimals & Proportion',
      topic: 'Direct Proportion (Linear, Squared, Cubed, Root)',
      tier: 'higher',
      title: 'Direct Proportion (y ∝ x, x², x³, √x)',
      syllabus: 'Solve direct proportion problems y ∝ x, y ∝ x², y ∝ x³, and y ∝ √x.',
      generate() {
        const mode = pickMode(this, ['linear', 'squared', 'cubed', 'sqrt']);
        if (mode === 'linear') {
          const k = randInt(3, 12), x1 = randInt(2, 8);
          let x2 = randInt(3, 12);
          while (x2 === x1) x2 = randInt(3, 12);
          const y1 = k * x1, ans = k * x2;
          return {
            mode: 'free',
            prompt: `<strong>y</strong> is directly proportional to <strong>x</strong>. When x = ${x1}, y = ${y1}. Find y when <strong>x = ${x2}</strong>.`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a number.',
            hint: `k = ${y1} ÷ ${x1} = ${k}. Then y = ${k} × ${x2}.`,
            solution: `y = ${k}x ⇒ y = ${k}(${x2}) = <strong>${ans}</strong>.`
          };
        } else if (mode === 'squared') {
          const k = randInt(2, 7), x1 = randInt(2, 5);
          let x2 = randInt(2, 8);
          while (x2 === x1) x2 = randInt(2, 8);
          const y1 = k * x1 * x1, ans = k * x2 * x2;
          return {
            mode: 'free',
            prompt: `<strong>y</strong> is directly proportional to <strong>x<sup>2</sup></strong>. When x = ${x1}, y = ${y1}. Find y when <strong>x = ${x2}</strong>.`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a number.',
            hint: `k = ${y1} ÷ ${x1 * x1} = ${k}. Then y = ${k} × ${x2}².`,
            solution: `y = ${k}x² ⇒ y = ${k}(${x2}²) = <strong>${ans}</strong>.`
          };
        } else if (mode === 'cubed') {
          const k = pick([0.5, 1, 2, 3, 4, 5]);
          const x1 = pick([2, 3, 4]);
          let x2 = pick([2, 3, 4, 5]);
          while (x2 === x1) x2 = pick([2, 3, 4, 5]);
          const y1 = k * x1 * x1 * x1, ans = k * x2 * x2 * x2;
          return {
            mode: 'free',
            prompt: `<strong>y</strong> is directly proportional to <strong>x<sup>3</sup></strong>. When x = ${x1}, y = ${y1}. Find y when <strong>x = ${x2}</strong>.`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a number.',
            hint: `k = ${y1} ÷ ${x1 * x1 * x1} = ${k}. Then y = ${k} × ${x2}³.`,
            solution: `y = ${k}x³ ⇒ y = ${k}(${x2 * x2 * x2}) = <strong>${ans}</strong>.`
          };
        } else {
          const k = randInt(2, 9);
          const s1 = pick([2, 3, 4, 5]), s2 = pick([2, 3, 4, 5, 6, 7]);
          const r2 = s2 === s1 ? s1 + 2 : s2;
          const x1 = s1 * s1, x2 = r2 * r2;
          const y1 = k * s1, ans = k * r2;
          return {
            mode: 'free',
            prompt: `<strong>y</strong> is directly proportional to <strong>√x</strong>. When x = ${x1}, y = ${y1}. Find y when <strong>x = ${x2}</strong>.`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a number.',
            hint: `k = ${y1} ÷ √${x1} = ${k}. Then y = ${k} × √${x2}.`,
            solution: `y = ${k}√x ⇒ y = ${k} × ${r2} = <strong>${ans}</strong>.`
          };
        }
      }
    },
    {
      id: 'num-g6-invprop',
      domain: 'Number',
      years: [9, 10],
      gradeNum: 6,
      gradeLabel: 'Grade 6',
      unit: 'Grade 6 • Indices, Recurring Decimals & Proportion',
      topic: 'Inverse Proportion (Linear, Squared, Root)',
      tier: 'higher',
      title: 'Inverse Proportion (y ∝ 1/x, 1/x², 1/√x)',
      syllabus: 'Solve inverse proportion problems y ∝ 1/x, y ∝ 1/x², and y ∝ 1/√x with clean values.',
      generate() {
        const mode = pickMode(this, ['linear', 'squared', 'sqrt']);
        if (mode === 'linear') {
          const k = pick([24, 36, 48, 60, 72, 96, 120]);
          const divs = [2, 3, 4, 6, 8, 12].filter((d) => k % d === 0);
          const x1 = pick(divs);
          let x2 = pick(divs);
          while (x2 === x1) x2 = pick(divs);
          const y1 = k / x1, ans = k / x2;
          return {
            mode: 'free',
            prompt: `<strong>y</strong> is inversely proportional to <strong>x</strong>. When x = ${x1}, y = ${y1}. Find y when <strong>x = ${x2}</strong>.`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a number.',
            hint: `k = ${x1} × ${y1} = ${k}. Then y = ${k} ÷ ${x2}.`,
            solution: `y = ${k}/x ⇒ y = ${k} ÷ ${x2} = <strong>${ans}</strong>.`
          };
        } else if (mode === 'squared') {
          const item = pickFresh(this, 'g6_inv_sq', [
            { k: 36, x1: 2, x2: 3 }, { k: 36, x1: 3, x2: 2 },
            { k: 72, x1: 2, x2: 3 }, { k: 72, x1: 3, x2: 6 },
            { k: 100, x1: 2, x2: 5 }, { k: 100, x1: 5, x2: 2 },
            { k: 144, x1: 2, x2: 4 }, { k: 144, x1: 3, x2: 4 }, { k: 144, x1: 4, x2: 6 },
            { k: 225, x1: 3, x2: 5 }, { k: 400, x1: 4, x2: 5 }, { k: 400, x1: 5, x2: 2 }
          ]);
          const y1 = item.k / (item.x1 * item.x1);
          const ans = item.k / (item.x2 * item.x2);
          return {
            mode: 'free',
            prompt: `<strong>y</strong> is inversely proportional to <strong>x<sup>2</sup></strong>. When x = ${item.x1}, y = ${y1}. Find y when <strong>x = ${item.x2}</strong>.`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a number.',
            hint: `k = ${y1} × ${item.x1}² = ${item.k}. Then y = ${item.k} ÷ ${item.x2}².`,
            solution: `y = ${item.k}/x² ⇒ y = ${item.k} ÷ ${item.x2 * item.x2} = <strong>${ans}</strong>.`
          };
        } else {
          const k = pick([12, 18, 24, 30, 36, 48, 60]);
          const roots = [2, 3, 4, 5, 6].filter((r) => k % r === 0);
          const s1 = pick(roots);
          let s2 = pick(roots);
          while (s2 === s1) s2 = pick(roots);
          const x1 = s1 * s1, x2 = s2 * s2;
          const y1 = k / s1, ans = k / s2;
          return {
            mode: 'free',
            prompt: `<strong>y</strong> is inversely proportional to <strong>√x</strong>. When x = ${x1}, y = ${y1}. Find y when <strong>x = ${x2}</strong>.`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a number.',
            hint: `k = ${y1} × √${x1} = ${k}. Then y = ${k} ÷ √${x2}.`,
            solution: `y = ${k}/√x ⇒ y = ${k} ÷ ${s2} = <strong>${ans}</strong>.`
          };
        }
      }
    },

    // Grade 7 (Higher)
    {
      id: 'num-g7-surdsimp',
      domain: 'Number',
      years: [10],
      gradeNum: 7,
      gradeLabel: 'Grade 7',
      unit: 'Grade 7 • Surds, Fractional Powers & Bounds',
      topic: 'Simplifying Surds',
      tier: 'higher',
      title: 'Simplifying Surds (√n ↔ a√b)',
      syllabus: 'Simplify √n and k√n into a√b form, and write a√b as a single surd √n.',
      generate() {
        const mode = pickMode(this, ['basic_simp', 'coeff_simp', 'reverse_single']);
        const r = pickFresh(this, 'g7_sr', [2, 3, 5, 6, 7, 10]);
        if (mode === 'reverse_single') {
          const a = randInt(2, 7);
          const ans = a * a * r;
          return {
            mode: 'free',
            prompt: `Write <strong>${a}√${r}</strong> in the form <strong>√k</strong>. Find the value of <strong>k</strong>.`,
            expected: [String(ans)],
            displayAnswer: `√${ans} (k = ${ans})`,
            formatHint: 'Enter the integer value of k.',
            hint: `Move ${a} inside the square root by squaring it: ${a}√${r} = √(${a}² × ${r}).`,
            solution: `${a}² × ${r} = ${a * a} × ${r} = <strong>${ans}</strong> (so ${a}√${r} = √${ans}).`
          };
        }
        if (mode === 'coeff_simp') {
          const m = randInt(2, 5);
          const k = randInt(2, 4);
          const n = k * k * r;
          const ans = `${m * k}√${r}`;
          const mc = makeMC(ans, [
            `${m + k}√${r}`,
            `${m * k * k}√${r}`,
            `${k}√${r}`
          ]);
          return {
            mode: 'mc',
            prompt: `Simplify <strong>${m}√${n}</strong> fully.`,
            ...mc,
            displayAnswer: ans,
            hint: `First simplify √${n} = ${k}√${r}, then multiply by ${m}.`,
            solution: `${m} × √(${k * k} × ${r}) = ${m} × ${k}√${r} = <strong>${ans}</strong>.`
          };
        }
        const k = randInt(2, 9);
        const n = k * k * r;
        const ans = `${k}√${r}`;
        const mc = makeMC(ans, [
          `${k * k}√${r}`,
          `${r}√${k}`,
          `${k + 1}√${r}`
        ]);
        return {
          mode: 'mc',
          prompt: `Simplify <strong>√${n}</strong> fully.`,
          ...mc,
          displayAnswer: ans,
          hint: `Find the largest square factor of ${n}: ${n} = ${k * k} × ${r}.`,
          solution: `√${n} = √(${k * k} × ${r}) = √${k * k} × √${r} = <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'num-g7-surdexp',
      domain: 'Number',
      years: [10],
      gradeNum: 7,
      gradeLabel: 'Grade 7',
      unit: 'Grade 7 • Surds, Fractional Powers & Bounds',
      topic: 'Expanding Surd Brackets',
      tier: 'higher',
      title: 'Expanding Surd Brackets (Single, Squared, DOTS & Double)',
      syllabus: 'Expand single brackets, squared surd brackets, difference of two squares, and double surd brackets.',
      generate() {
        const mode = pickMode(this, ['single', 'sqPlus', 'sqMinus', 'dots', 'double']);
        if (mode === 'single') {
          const a = randInt(2, 5), b = pick([2, 3, 5, 7]), c = randInt(2, 7);
          const ans = `${a * b} + ${a * c}√${b}`;
          const mc = makeMC(ans, [`${a + b} + ${a * c}√${b}`, `${a * b} + ${a + c}√${b}`, `${a * b} - ${a * c}√${b}`]);
          return {
            mode: 'mc',
            prompt: `Expand and simplify: <strong>√${b}(${a}√${b} + ${a * c})</strong>`,
            ...mc,
            displayAnswer: ans,
            hint: `√${b} × √${b} = ${b}, so √${b} × ${a}√${b} = ${a * b}.`,
            solution: `${a * b} + ${a * c}√${b} = <strong>${ans}</strong>.`
          };
        } else if (mode === 'sqPlus') {
          const k = randInt(1, 6), r = pick([2, 3, 5, 7]);
          const constPart = k * k + r;
          const midCoeff = 2 * k;
          const ans = `${constPart} + ${midCoeff}√${r}`;
          const mc = makeMC(ans, [`${k * k - r} + ${midCoeff}√${r}`, `${constPart} + ${k}√${r}`, `${constPart} - ${midCoeff}√${r}`]);
          return {
            mode: 'mc',
            prompt: `Expand and simplify: <strong>(${k} + √${r})<sup>2</sup></strong>`,
            ...mc,
            displayAnswer: ans,
            hint: `(${k} + √${r})(${k} + √${r}) = ${k * k} + ${midCoeff}√${r} + ${r}.`,
            solution: `${k * k} + ${midCoeff}√${r} + ${r} = <strong>${ans}</strong>.`
          };
        } else if (mode === 'sqMinus') {
          const k = randInt(2, 6), r = pick([2, 3, 5, 7]);
          const constPart = k * k + r;
          const midCoeff = 2 * k;
          const ans = `${constPart} - ${midCoeff}√${r}`;
          const mc = makeMC(ans, [`${k * k - r} - ${midCoeff}√${r}`, `${constPart} + ${midCoeff}√${r}`, `${constPart} - ${k}√${r}`]);
          return {
            mode: 'mc',
            prompt: `Expand and simplify: <strong>(${k} − √${r})<sup>2</sup></strong>`,
            ...mc,
            displayAnswer: ans,
            hint: `Square ${k} (${k * k}), subtract twice the product (−${midCoeff}√${r}), and add (−√${r})² = +${r}.`,
            solution: `${k * k} − ${midCoeff}√${r} + ${r} = <strong>${ans}</strong>.`
          };
        } else if (mode === 'dots') {
          const a = randInt(2, 7), r = pick([2, 3, 5, 7, 11]);
          const ans = String(a * a - r);
          const mc = makeMC(ans, [String(a * a + r), `${a * a - r} + ${2 * a}√${r}`, String(a - r)]);
          return {
            mode: 'mc',
            prompt: `Expand and simplify: <strong>(${a} − √${r})(${a} + √${r})</strong>`,
            ...mc,
            displayAnswer: ans,
            hint: `The middle surd terms cancel: (${a})² − (√${r})² = ${a * a} − ${r}.`,
            solution: `${a * a} − ${r} = <strong>${ans}</strong>.`
          };
        } else {
          const r = pick([2, 3, 5, 7]);
          const m = randInt(2, 6), n = randInt(2, 6);
          const cSum = m * n + r;
          const sSum = m + n;
          const ans = `${cSum} + ${sSum}√${r}`;
          const candidates = [
            `${m * n} + ${sSum}√${r}`,
            `${cSum} - ${sSum}√${r}`,
            `${m * n + r * r} + ${sSum}√${r}`,
            `${cSum} + ${sSum + 1}√${r}`
          ].filter((d, i, arr) => d !== ans && arr.indexOf(d) === i);
          const mc = makeMC(ans, candidates.slice(0, 3));
          return {
            mode: 'mc',
            prompt: `Expand and simplify: <strong>(${m} + √${r})(${n} + √${r})</strong>`,
            ...mc,
            displayAnswer: ans,
            hint: `Multiply each term: ${m}×${n} = ${m * n}, ${m}√${r} + ${n}√${r} = ${sSum}√${r}, and (√${r})² = ${r}.`,
            solution: `${m * n} + ${r} + ${sSum}√${r} = <strong>${ans}</strong>.`
          };
        }
      }
    },
    {
      id: 'num-g7-fracpow',
      domain: 'Number',
      years: [10],
      gradeNum: 7,
      gradeLabel: 'Grade 7',
      unit: 'Grade 7 • Surds, Fractional Powers & Bounds',
      topic: 'Fractional Powers a^(m/n)',
      tier: 'higher',
      title: 'Fractional Powers a^(m/n)',
      syllabus: 'Evaluate numbers raised to non-unit fractional indices across square, cube, 4th, 5th, and 6th roots.',
      generate() {
        const pool = [
          [4, 3, 2, 8], [4, 5, 2, 32], [9, 3, 2, 27], [16, 3, 2, 64], [25, 3, 2, 125],
          [36, 3, 2, 216], [49, 3, 2, 343], [100, 3, 2, 1000],
          [8, 2, 3, 4], [8, 4, 3, 16], [8, 5, 3, 32], [27, 2, 3, 9], [27, 4, 3, 81],
          [64, 2, 3, 16], [125, 2, 3, 25], [216, 2, 3, 36], [1000, 2, 3, 100],
          [16, 3, 4, 8], [81, 3, 4, 27], [256, 3, 4, 64], [625, 3, 4, 125],
          [32, 2, 5, 4], [32, 3, 5, 8], [32, 4, 5, 16], [243, 2, 5, 9], [64, 5, 6, 32]
        ];
        const [base, m, n, ans] = pickFresh(this, 'g7_fpow', pool);
        const rootVal = Math.round(Math.pow(base, 1 / n));
        return {
          mode: 'free',
          prompt: `Evaluate <strong>${base}<sup>${m}/${n}</sup></strong>.`,
          expected: [String(ans)], displayAnswer: String(ans),
          formatHint: 'Enter a whole number.',
          hint: `Take the ${n === 2 ? 'square' : n === 3 ? 'cube' : n + 'th'} root of ${base} (${rootVal}), then raise to the power ${m}.`,
          solution: `(${base}<sup>1/${n}</sup>)<sup>${m}</sup> = ${rootVal}<sup>${m}</sup> = <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'num-g7-ubcalc',
      domain: 'Number',
      years: [10],
      gradeNum: 7,
      gradeLabel: 'Grade 7',
      unit: 'Grade 7 • Surds, Fractional Powers & Bounds',
      topic: 'Upper & Lower Bound Calculations',
      tier: 'higher',
      title: 'Upper & Lower Bound Calculations (+, −, ×, ÷)',
      syllabus: 'Calculate upper and lower bounds for sums, differences, products, and quotients of rounded measurements.',
      generate() {
        const mode = pickMode(this, ['diff', 'sum', 'prod', 'quot']);
        if (mode === 'diff') {
          const a = randInt(40, 65), b = randInt(15, 28);
          const ans = (a + 0.5) - (b - 0.5);
          return {
            mode: 'free',
            prompt: `<strong>a = ${a}</strong> and <strong>b = ${b}</strong>, both rounded to the nearest whole number. Find the <strong>upper bound</strong> of <strong>a − b</strong>.`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a number.',
            hint: `UB(a) = ${a + 0.5} and LB(b) = ${b - 0.5}. Subtract them.`,
            solution: `${a + 0.5} − ${b - 0.5} = <strong>${ans}</strong>.`
          };
        } else if (mode === 'sum') {
          const a = randInt(20, 45), b = randInt(15, 35);
          const ans = (a - 0.5) + (b - 0.5);
          return {
            mode: 'free',
            prompt: `<strong>x = ${a}</strong> and <strong>y = ${b}</strong>, both rounded to the nearest whole number. Find the <strong>lower bound</strong> of <strong>x + y</strong>.`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a number.',
            hint: `LB(x) = ${a - 0.5} and LB(y) = ${b - 0.5}. Add them.`,
            solution: `${a - 0.5} + ${b - 0.5} = <strong>${ans}</strong>.`
          };
        } else if (mode === 'prod') {
          const w = randInt(8, 15), h = randInt(5, 10);
          const askUpper = Math.random() < 0.5;
          const ans = roundTo(askUpper ? (w + 0.5) * (h + 0.5) : (w - 0.5) * (h - 0.5), 2);
          return {
            mode: 'free',
            prompt: `A rectangle has length <strong>${w} cm</strong> and width <strong>${h} cm</strong>, each to the nearest cm. Find the <strong>${askUpper ? 'upper' : 'lower'} bound</strong> of its area.`,
            expected: [String(ans)], displayAnswer: `${ans} cm²`,
            formatHint: 'Enter a number in cm² (up to 2 d.p.).',
            hint: askUpper ? `${w + 0.5} × ${h + 0.5}.` : `${w - 0.5} × ${h - 0.5}.`,
            solution: `${askUpper ? (w + 0.5) + ' × ' + (h + 0.5) : (w - 0.5) + ' × ' + (h - 0.5)} = <strong>${ans} cm²</strong>.`
          };
        } else {
          const d = pick([80, 100, 120]), t = pick([10, 20, 25]);
          const askUpper = Math.random() < 0.5;
          const ans = roundTo(askUpper ? (d + 0.5) / (t - 0.5) : (d - 0.5) / (t + 0.5), 2);
          return {
            mode: 'free',
            prompt: `Speed = Distance ÷ Time. Distance = <strong>${d} m</strong> (nearest m) and Time = <strong>${t} s</strong> (nearest s). Find the <strong>${askUpper ? 'upper' : 'lower'} bound</strong> for speed to 2 d.p.`,
            expected: [String(ans)], displayAnswer: `${ans} m/s`, tol: 0.02,
            formatHint: 'Enter a number in m/s to 2 d.p.',
            hint: askUpper ? `${d + 0.5} ÷ ${t - 0.5}.` : `${d - 0.5} ÷ ${t + 0.5}.`,
            solution: `${askUpper ? (d + 0.5) + ' ÷ ' + (t - 0.5) : (d - 0.5) + ' ÷ ' + (t + 0.5)} = <strong>${ans} m/s</strong>.`
          };
        }
      }
    },

    // Grade 8 (Higher)
    {
      id: 'num-g8-rat',
      domain: 'Number',
      years: [10],
      gradeNum: 8,
      gradeLabel: 'Grade 8',
      unit: 'Grade 8 • Advanced Surds & Bounds',
      topic: 'Rationalising Single Surd Denominators',
      tier: 'higher',
      title: 'Rationalising Single Surd Denominators',
      syllabus: 'Rationalise fractions of the form a / √b and a / (c√b), simplifying fully.',
      generate() {
        const mode = pickMode(this, ['exactCancel', 'fractionSimp', 'coeffDenom']);
        const k = pickFresh(this, 'g8_rat_k', [2, 3, 5, 7, 11]);
        if (mode === 'coeffDenom') {
          const c = pick([2, 3, 4]);
          const mult = randInt(2, 5);
          const num = c * k * mult;
          const ans = `${mult}√${k}`;
          const mc = makeMC(ans, [
            `${c * mult}√${k}`,
            `${mult}√${k}/${c}`,
            `√${k}/${mult}`
          ]);
          return {
            mode: 'mc',
            prompt: `Rationalise the denominator and simplify: <strong>${num} / (${c}√${k})</strong>`,
            ...mc,
            displayAnswer: ans,
            hint: `First simplify ${num} ÷ ${c} = ${k * mult}, then rationalise ${k * mult} / √${k}.`,
            solution: `${num} / (${c}√${k}) = ${k * mult} / √${k} = (${k * mult}√${k}) / ${k} = <strong>${ans}</strong>.`
          };
        }
        if (mode === 'exactCancel') {
          const mult = randInt(2, 7);
          const num = k * mult;
          const ans = `${mult}√${k}`;
          const mc = makeMC(ans, [`${num}√${k}`, `√${k}/${mult}`, `${mult}√${k + 1}`]);
          return {
            mode: 'mc',
            prompt: `Rationalise the denominator and simplify: <strong>${num} / √${k}</strong>`,
            ...mc,
            displayAnswer: ans,
            hint: `Multiply numerator and denominator by √${k}, then divide ${num} by ${k}.`,
            solution: `(${num}√${k}) / ${k} = <strong>${ans}</strong>.`
          };
        } else {
          let num = randInt(2, 12);
          while (num % k === 0) num = randInt(2, 12);
          const g = gcd(num, k);
          const sNum = num / g, sDen = k / g;
          const ans = `${sNum === 1 ? '' : sNum}√${k}/${sDen}`;
          const mc = makeMC(ans, [
            `${num}√${k}`,
            `${sDen}√${k}/${sNum}`,
            `${sNum}√${sDen}/${k}`
          ]);
          return {
            mode: 'mc',
            prompt: `Rationalise the denominator and simplify: <strong>${num} / √${k}</strong>`,
            ...mc,
            displayAnswer: ans,
            hint: `Multiply top and bottom by √${k} to get (${num}√${k}) / ${k}.`,
            solution: `(${num}√${k}) / ${k} = <strong>${ans}</strong>.`
          };
        }
      }
    },
    {
      id: 'num-g8-boundprod',
      domain: 'Number',
      years: [10],
      gradeNum: 8,
      gradeLabel: 'Grade 8',
      unit: 'Grade 8 • Advanced Surds & Bounds',
      topic: 'Bounds of Products (Varied Precision & Contexts)',
      tier: 'higher',
      title: 'Bounds of Products (Area & Distance)',
      syllabus: 'Find upper and lower bounds of products with varied rounding accuracies (nearest integer, 1 d.p., nearest 10).',
      generate() {
        const ctx = pickFresh(this, 'g8_bp_ctx', [
          { name: 'area of a rectangle', q1: 'length', q2: 'width', u1: 'cm', u2: 'cm', uOut: 'cm²', prec: 0.5, precTxt: 'nearest cm' },
          { name: 'distance travelled (Distance = Speed × Time)', q1: 'speed', q2: 'time', u1: 'm/s', u2: 's', uOut: 'm', prec: 0.5, precTxt: 'nearest whole unit' },
          { name: 'area of a rectangular garden', q1: 'length', q2: 'width', u1: 'm', u2: 'm', uOut: 'm²', prec: 0.05, precTxt: '1 decimal place' }
        ]);
        const askUpper = Math.random() < 0.5;
        const a = ctx.prec === 0.05 ? roundTo(randInt(42, 148) / 10, 1) : randInt(7, 24);
        const b = ctx.prec === 0.05 ? roundTo(randInt(31, 98) / 10, 1) : randInt(5, 18);
        const aBound = roundTo(askUpper ? a + ctx.prec : a - ctx.prec, 3);
        const bBound = roundTo(askUpper ? b + ctx.prec : b - ctx.prec, 3);
        const ans = roundTo(aBound * bBound, 2);
        return {
          mode: 'free',
          prompt: `Find the <strong>${askUpper ? 'upper' : 'lower'} bound</strong> of the ${ctx.name} given ${ctx.q1} = <strong>${a} ${ctx.u1}</strong> and ${ctx.q2} = <strong>${b} ${ctx.u2}</strong> (both rounded to the ${ctx.precTxt}). Give your answer to <strong>2 d.p.</strong> if needed.`,
          expected: [String(ans), ans.toFixed(2)], displayAnswer: `${ans} ${ctx.uOut}`, tol: 0.02,
          formatHint: `Enter a number in ${ctx.uOut} (up to 2 d.p.).`,
          hint: `Use ${aBound} × ${bBound}.`,
          solution: `${aBound} × ${bBound} = <strong>${ans} ${ctx.uOut}</strong>.`
        };
      }
    },
    {
      id: 'num-g8-bounddiv',
      domain: 'Number',
      years: [10],
      gradeNum: 8,
      gradeLabel: 'Grade 8',
      unit: 'Grade 8 • Advanced Surds & Bounds',
      topic: 'Bounds of Quotients (Speed, Density, Pressure)',
      tier: 'higher',
      title: 'Bounds of Quotients (Speed, Density, Pressure)',
      syllabus: 'Calculate upper and lower bounds of quotients using UB/LB and LB/UB across varied contexts and rounding accuracies.',
      generate() {
        const ctx = pickFresh(this, 'g8_bd_ctx', [
          { formula: 'Speed = Distance ÷ Time', nName: 'Distance', dName: 'Time', nU: 'm', dU: 's', outU: 'm/s', nVals: [60, 80, 100, 120, 150, 200, 250], dVals: [8, 10, 12, 15, 20, 25], precN: 0.5, precD: 0.5, pTxtN: 'nearest m', pTxtD: 'nearest s' },
          { formula: 'Density = Mass ÷ Volume', nName: 'Mass', dName: 'Volume', nU: 'g', dU: 'cm³', outU: 'g/cm³', nVals: [120, 180, 240, 300, 450, 500], dVals: [20, 25, 40, 50, 60, 80], precN: 5, precD: 0.5, pTxtN: 'nearest 10 g', pTxtD: 'nearest cm³' },
          { formula: 'Pressure = Force ÷ Area', nName: 'Force', dName: 'Area', nU: 'N', dU: 'm²', outU: 'N/m²', nVals: [100, 150, 200, 320, 400], dVals: [4, 5, 8, 10, 16], precN: 5, precD: 0.5, pTxtN: 'nearest 10 N', pTxtD: 'nearest m²' }
        ]);
        const askUpper = Math.random() < 0.5;
        const nVal = pick(ctx.nVals), dVal = pick(ctx.dVals);
        const nBound = askUpper ? nVal + ctx.precN : nVal - ctx.precN;
        const dBound = askUpper ? dVal - ctx.precD : dVal + ctx.precD;
        const ans = roundTo(nBound / dBound, 2);
        return {
          mode: 'free',
          prompt: `${ctx.formula}. Given ${ctx.nName} = <strong>${nVal} ${ctx.nU}</strong> (${ctx.pTxtN}) and ${ctx.dName} = <strong>${dVal} ${ctx.dU}</strong> (${ctx.pTxtD}), find the <strong>${askUpper ? 'upper' : 'lower'} bound</strong> to <strong>2 d.p.</strong>`,
          expected: [String(ans), ans.toFixed(2)], displayAnswer: `${ans} ${ctx.outU}`, tol: 0.02,
          formatHint: `Enter a number in ${ctx.outU} to 2 d.p.`,
          hint: `${askUpper ? 'UB ÷ LB' : 'LB ÷ UB'} = ${nBound} ÷ ${dBound}.`,
          solution: `${nBound} ÷ ${dBound} = <strong>${ans} ${ctx.outU}</strong>.`
        };
      }
    },

    // Grade 9 (Higher)
    {
      id: 'num-g9-conj',
      domain: 'Number',
      years: [10],
      gradeNum: 9,
      gradeLabel: 'Grade 9',
      unit: 'Grade 9 • Surds & Exponential Equations',
      topic: 'Rationalising Conjugate Surds',
      tier: 'higher',
      title: 'Rationalising Conjugate Surd Denominators',
      syllabus: 'Rationalise denominators of the form a ± √b using conjugates and simplify fully.',
      generate() {
        const b = pickFresh(this, 'g9_conj_b', [2, 3, 5, 6, 7]);
        const minA = Math.ceil(Math.sqrt(b + 2));
        const a = randInt(minA, minA + 3);
        const diff = a * a - b;
        const isMinus = Math.random() < 0.5;
        const mult = pick([1, 2, 3]);
        const num = diff * mult;
        const conjSign = isMinus ? '+' : '-';
        const origSign = isMinus ? '−' : '+';
        const ans = mult === 1 ? `${a} ${conjSign} √${b}` : `${mult * a} ${conjSign} ${mult}√${b}`;
        const oppSign = isMinus ? '-' : '+';
        const mc = makeMC(ans, [
          mult === 1 ? `${a} ${oppSign} √${b}` : `${mult * a} ${oppSign} ${mult}√${b}`,
          `(${a} ${conjSign} √${b})/${diff}`,
          mult === 1 ? `${a + 1} ${conjSign} √${b}` : `${a} ${conjSign} ${mult}√${b}`
        ]);
        return {
          mode: 'mc',
          prompt: `Rationalise and simplify: <strong>${num} / (${a} ${origSign} √${b})</strong>`,
          ...mc,
          displayAnswer: ans,
          hint: `Multiply top and bottom by (${a} ${conjSign} √${b}). The denominator becomes ${a}² − ${b} = ${diff}.`,
          solution: `${num}(${a} ${conjSign} √${b}) / ${diff} = ${mult === 1 ? '' : mult + '('}${a} ${conjSign} √${b}${mult === 1 ? '' : ')'} = <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'num-g9-surddiff',
      domain: 'Number',
      years: [10],
      gradeNum: 9,
      gradeLabel: 'Grade 9',
      unit: 'Grade 9 • Surds & Exponential Equations',
      topic: 'Adding & Subtracting Surds',
      tier: 'higher',
      title: 'Adding & Subtracting Surds (2-Term & 3-Term)',
      syllabus: 'Simplify surds to like terms before adding or subtracting (2- and 3-term expressions).',
      generate() {
        const r = pickFresh(this, 'g9_sd_r', [2, 3, 5, 6, 7]);
        const isThree = pickMode(this, [false, false, true]);
        if (isThree) {
          const p = randInt(4, 7), q = randInt(2, 5), s = randInt(2, 4);
          const n1 = p * p * r, n2 = q * q * r, n3 = s * s * r;
          const resCoeff = p + q - s;
          const ans = resCoeff === 1 ? `√${r}` : `${resCoeff}√${r}`;
          const mc = makeMC(ans, [
            `√${n1 + n2 - n3}`,
            `${p + q + s}√${r}`,
            `${resCoeff + 2}√${r}`
          ]);
          return {
            mode: 'mc',
            prompt: `Simplify <strong>√${n1} + √${n2} − √${n3}</strong>.`,
            ...mc,
            displayAnswer: ans,
            hint: `√${n1} = ${p}√${r}, √${n2} = ${q}√${r}, and √${n3} = ${s}√${r}.`,
            solution: `${p}√${r} + ${q}√${r} − ${s}√${r} = <strong>${ans}</strong>.`
          };
        }
        const isAdd = Math.random() < 0.5;
        const p = randInt(3, 8);
        const q = randInt(2, isAdd ? 6 : p - 1);
        const n1 = p * p * r, n2 = q * q * r;
        const resCoeff = isAdd ? p + q : p - q;
        const ans = resCoeff === 1 ? `√${r}` : `${resCoeff}√${r}`;
        const wrong1 = `√${isAdd ? n1 + n2 : n1 - n2}`;
        const wrong2 = `${isAdd ? Math.abs(p - q) || p + q + 1 : p + q}√${r}`;
        const wrong3 = `${resCoeff + 2}√${r}`;
        const mc = makeMC(ans, [wrong1, wrong2, wrong3]);
        return {
          mode: 'mc',
          prompt: `Simplify <strong>√${n1} ${isAdd ? '+' : '−'} √${n2}</strong>.`,
          ...mc,
          displayAnswer: ans,
          hint: `√${n1} = ${p}√${r} and √${n2} = ${q}√${r}.`,
          solution: `${p}√${r} ${isAdd ? '+' : '−'} ${q}√${r} = <strong>${ans}</strong>.`
        };
      }
    },
    {
      id: 'num-g9-expeq',
      domain: 'Number',
      years: [10],
      gradeNum: 9,
      gradeLabel: 'Grade 9',
      unit: 'Grade 9 • Surds & Exponential Equations',
      topic: 'Exponential Equations (Matching Bases)',
      tier: 'higher',
      title: 'Exponential Equations (Matching Bases)',
      syllabus: 'Solve exponential equations across varied bases, negative powers, and linear exponents.',
      generate() {
        const mode = pickMode(this, ['basic', 'linearExp', 'reciprocal']);
        const basePairs = [
          [2, 4, 2], [2, 8, 3], [2, 16, 4], [2, 32, 5],
          [3, 9, 2], [3, 27, 3], [3, 81, 4],
          [5, 25, 2], [5, 125, 3], [4, 16, 2], [4, 64, 3]
        ];
        const [b, big, p] = pickFresh(this, 'g9_exp_bp', basePairs);
        const k = randInt(2, 5);

        if (mode === 'basic') {
          const ans = p * k;
          return {
            mode: 'free',
            prompt: `Solve for x: <strong>${b}<sup>x</sup> = ${big}<sup>${k}</sup></strong>`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a whole number.',
            hint: `${big} = ${b}^${p}, so ${big}^${k} = (${b}^${p})^${k} = ${b}^${ans}.`,
            solution: `${b}<sup>x</sup> = ${b}<sup>${ans}</sup> ⇒ x = <strong>${ans}</strong>.`
          };
        } else if (mode === 'linearExp') {
          const c = randInt(1, 5);
          const ans = p * k - c;
          return {
            mode: 'free',
            prompt: `Solve for x: <strong>${b}<sup>x + ${c}</sup> = ${big}<sup>${k}</sup></strong>`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter an integer.',
            hint: `Rewrite RHS as ${b}^${p * k}, then solve x + ${c} = ${p * k}.`,
            solution: `x + ${c} = ${p * k} ⇒ x = <strong>${ans}</strong>.`
          };
        } else {
          const ans = -p * k;
          return {
            mode: 'free',
            prompt: `Solve for x: <strong>${b}<sup>x</sup> = 1 / ${big}<sup>${k}</sup></strong>`,
            expected: [String(ans)], displayAnswer: String(ans),
            formatHint: 'Enter a negative integer.',
            hint: `1 / ${big}^${k} = ${big}^(−${k}) = (${b}^${p})^(−${k}).`,
            solution: `${b}<sup>x</sup> = ${b}<sup>${ans}</sup> ⇒ x = <strong>${ans}</strong>.`
          };
        }
      }
    }
  ];

  // Register into window.IGCSE_QUESTS for app_2.js AND expose UNIFIED_NUMBER_BANK
  global.IGCSE_QUESTS = Array.isArray(global.IGCSE_QUESTS) ? global.IGCSE_QUESTS : [];
  global.IGCSE_QUESTS.push(...UNIFIED_NUMBER_BANK);
  global.UNIFIED_NUMBER_BANK = UNIFIED_NUMBER_BANK;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { UNIFIED_NUMBER_BANK, evaluateStudentAnswer };
  }
})(typeof window !== 'undefined' ? window : globalThis);