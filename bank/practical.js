// =========================================================================
// bank/practical.js — Shared Practical Foundation Objectives (Years 7+)
// Registered into window.MASTER_QUESTION_BANK & window.MASTER_QUEST_BANK
// =========================================================================
window.MASTER_QUESTION_BANK = window.MASTER_QUESTION_BANK || {};

(function () {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function gcd(a, b) {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y !== 0) {
      const t = y;
      y = x % y;
      x = t;
    }
    return x || 1;
  }

  function simplifyFrac(n, d) {
    const g = gcd(n, d);
    return [n / g, d / g];
  }

  function coprimeNumerator(d, minN = 1) {
    const candidates = [];
    for (let n = minN; n < d; n++) {
      if (gcd(n, d) === 1) candidates.push(n);
    }
    return candidates.length > 0 ? pick(candidates) : 1;
  }

  function roundHalfUp(num, dp) {
    const factor = Math.pow(10, dp);
    return Math.round((num + Number.EPSILON) * factor) / factor;
  }

  function fracHtml(n, d) {
    return `<span class="frac"><span>${n}</span><span>${d}</span></span>`;
  }

  function formatPoly(terms) {
    const nonZero = terms.filter(t => t.coeff !== 0);
    if (nonZero.length === 0) return '0';
    return nonZero.map((t, idx) => {
      const absC = Math.abs(t.coeff);
      const numPart = (t.variable && absC === 1) ? '' : String(absC);
      const body = `${numPart}${t.variable}`;
      if (idx === 0) return t.coeff < 0 ? `-${body}` : body;
      return t.coeff < 0 ? ` - ${body}` : ` + ${body}`;
    }).join('');
  }

  function buildPolyVariants(t1, t2) {
    const orders = [[t1, t2], [t2, t1]];
    const variants = new Set();
    orders.forEach(pair => {
      const ascii = formatPoly(pair);
      const unicodeMinus = ascii.replace(/-/g, '−');
      variants.add(ascii);
      variants.add(unicodeMinus);
      variants.add(ascii.replace(/\s+/g, ''));
      variants.add(unicodeMinus.replace(/\s+/g, ''));
    });
    return Array.from(variants);
  }

  const PRACTICAL_QUESTS = [
    // =====================================================================
    // NUMBER — FRACTIONS (5 Topics)
    // =====================================================================
    {
      id: 'prac-frac-simp-order',
      topic: 'Fractions',
      domain: 'Number',
      title: 'Simplifying and ordering',
      syllabus: 'Simplify fractions to lowest terms and compare or order fractions by size.',
      generate() {
        const variant = pick(['simplify', 'order', 'compare', 'lowest_terms_mc']);

        if (variant === 'simplify') {
          const pairs = [
            [1, 2], [1, 3], [2, 3], [1, 4], [3, 4],
            [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6],
            [2, 7], [3, 7], [3, 8], [5, 8], [7, 8], [4, 9], [5, 9]
          ];
          const [sn, sd] = pick(pairs);
          const mult = randInt(2, 8);
          const n = sn * mult;
          const d = sd * mult;
          return {
            mode: 'free',
            prompt: `Write ${fracHtml(n, d)} in its <strong>simplest form</strong>.`,
            expected: `${sn}/${sd}`,
            strictFraction: true,
            displayAnswer: `${sn}/${sd}`,
            formatHint: 'Enter as a fraction, e.g. 3/4',
            hint: `Divide both ${n} and ${d} by their highest common factor (${mult}).`,
            solution: `${n} ÷ ${mult} = ${sn} and ${d} ÷ ${mult} = ${sd}, giving ${sn}/${sd}.`
          };
        }

        if (variant === 'compare') {
          const lcd = pick([12, 15, 16, 18, 20, 24]);
          const byDenom = new Map();
          for (let k = 1; k < lcd; k++) {
            const [sn, sd] = simplifyFrac(k, lcd);
            if (!byDenom.has(sd)) byDenom.set(sd, []);
            byDenom.get(sd).push({ raw: k, n: sn, d: sd });
          }
          const denoms = shuffle(Array.from(byDenom.keys()));
          const f1 = pick(byDenom.get(denoms[0]));
          const f2 = pick(byDenom.get(denoms[1]));

          const correctSym = f1.raw > f2.raw ? '>' : '<';
          const options = ['>', '<', '='];
          return {
            mode: 'mc',
            prompt: `Choose the correct symbol to compare these two fractions:<br><div class="mt-2 text-lg">${fracHtml(f1.n, f1.d)} &nbsp; <strong>?</strong> &nbsp; ${fracHtml(f2.n, f2.d)}</div>`,
            options,
            answerIndex: options.indexOf(correctSym),
            displayAnswer: `${f1.n}/${f1.d} ${correctSym} ${f2.n}/${f2.d}`,
            hint: `Convert both fractions to a common denominator of ${lcd}.`,
            solution: `${f1.n}/${f1.d} = ${f1.raw}/${lcd} and ${f2.n}/${f2.d} = ${f2.raw}/${lcd}. Since ${f1.raw} ${correctSym} ${f2.raw}, the correct symbol is ${correctSym}.`
          };
        }

        if (variant === 'lowest_terms_mc') {
          const simplifiedPool = ['2/3', '3/5', '4/7', '5/8', '7/9', '5/12', '7/10', '3/11'];
          const unsimplifiedPool = [
            { raw: '6/9', simp: '2/3', f: 3 },
            { raw: '8/12', simp: '2/3', f: 4 },
            { raw: '10/15', simp: '2/3', f: 5 },
            { raw: '9/12', simp: '3/4', f: 3 },
            { raw: '12/16', simp: '3/4', f: 4 },
            { raw: '14/21', simp: '2/3', f: 7 },
            { raw: '15/25', simp: '3/5', f: 5 }
          ];
          const target = pick(unsimplifiedPool);
          const distractors = shuffle(simplifiedPool).slice(0, 3);
          const options = shuffle([target.raw, ...distractors]);
          return {
            mode: 'mc',
            prompt: `Which of these fractions is <strong>NOT</strong> in its simplest form?`,
            options,
            answerIndex: options.indexOf(target.raw),
            displayAnswer: target.raw,
            hint: 'Look for a fraction whose numerator and denominator can both be divided by the same number greater than 1.',
            solution: `${target.raw} can be divided top and bottom by ${target.f} to simplify to ${target.simp}.`
          };
        }

        const lcd = pick([12, 15, 16, 18, 20, 24]);
        let items = [];
        for (let tries = 0; tries < 25; tries++) {
          const nums = shuffle(Array.from({ length: lcd - 1 }, (_, i) => i + 1)).slice(0, 3);
          const candidate = nums.map(rawN => {
            const [sn, sd] = simplifyFrac(rawN, lcd);
            return { n: sn, d: sd, rawN, v: rawN / lcd };
          });
          if (new Set(candidate.map(f => f.d)).size >= 2) {
            items = candidate;
            break;
          }
        }
        const ascending = Math.random() < 0.5;
        const ordered = [...items].sort((a, b) => ascending ? a.v - b.v : b.v - a.v);
        const fmtList = arr => arr.map(f => fracHtml(f.n, f.d)).join(' , ');

        const perms = [
          [ordered[2], ordered[1], ordered[0]],
          [ordered[1], ordered[0], ordered[2]],
          [ordered[0], ordered[2], ordered[1]]
        ];
        const options = shuffle([fmtList(ordered), ...perms.map(fmtList)]);
        const equivStr = ordered.map(f => `${f.n}/${f.d} = ${f.rawN}/${lcd}`).join(', ');

        return {
          mode: 'mc',
          prompt: `Which list orders these fractions from <strong>${ascending ? 'smallest to largest' : 'largest to smallest'}</strong>?`,
          options,
          answerIndex: options.indexOf(fmtList(ordered)),
          displayAnswer: ordered.map(f => `${f.n}/${f.d}`).join(', '),
          hint: `Rewrite all three fractions over a common denominator of ${lcd}.`,
          solution: `Over ${lcd}: ${equivStr}. Ordering ${ascending ? 'smallest to largest' : 'largest to smallest'} gives ${ordered.map(f => `${f.n}/${f.d}`).join(', ')}.`
        };
      }
    },

    {
      id: 'prac-frac-equiv',
      topic: 'Fractions',
      domain: 'Number',
      title: 'Equivalent fractions',
      syllabus: 'Find missing numerators and denominators by scaling fractions up or down.',
      generate() {
        const bases = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 7], [5, 8], [5, 6]];
        const [a, b] = pick(bases);
        const k = randInt(2, 8);
        const mode = pick(['scale_up_top', 'scale_up_bot', 'scale_down_top', 'scale_down_bot']);

        if (mode === 'scale_up_top') {
          const ans = a * k;
          return {
            mode: 'free',
            prompt: `Find the missing number: ${fracHtml(a, b)} = ${fracHtml('?', b * k)}`,
            expected: ans,
            displayAnswer: String(ans),
            formatHint: 'Enter the missing numerator',
            hint: `Multiply the numerator by the same number you multiply ${b} by to get ${b * k}.`,
            solution: `${b} × ${k} = ${b * k}, so multiply the numerator by ${k}: ${a} × ${k} = ${ans}.`
          };
        }
        if (mode === 'scale_up_bot') {
          const ans = b * k;
          return {
            mode: 'free',
            prompt: `Find the missing number: ${fracHtml(a, b)} = ${fracHtml(a * k, '?')}`,
            expected: ans,
            displayAnswer: String(ans),
            formatHint: 'Enter the missing denominator',
            hint: `Multiply the denominator by the same number you multiply ${a} by to get ${a * k}.`,
            solution: `${a} × ${k} = ${a * k}, so multiply the denominator by ${k}: ${b} × ${k} = ${ans}.`
          };
        }
        if (mode === 'scale_down_top') {
          return {
            mode: 'free',
            prompt: `Find the missing number: ${fracHtml(a * k, b * k)} = ${fracHtml('?', b)}`,
            expected: a,
            displayAnswer: String(a),
            formatHint: 'Enter the missing numerator',
            hint: `Divide ${b * k} by ${b} to see what factor to divide the numerator by.`,
            solution: `${b * k} ÷ ${k} = ${b}, so divide the top by ${k}: ${a * k} ÷ ${k} = ${a}.`
          };
        }
        return {
          mode: 'free',
          prompt: `Find the missing number: ${fracHtml(a * k, b * k)} = ${fracHtml(a, '?')}`,
          expected: b,
          displayAnswer: String(b),
          formatHint: 'Enter the missing denominator',
          hint: `Divide ${a * k} by ${a} to find the common factor, then divide ${b * k} by that same factor.`,
          solution: `${a * k} ÷ ${k} = ${a}, so divide the bottom by ${k}: ${b * k} ÷ ${k} = ${b}.`
        };
      }
    },

    {
      id: 'prac-frac-shading',
      topic: 'Fractions',
      domain: 'Number',
      title: 'Shading fractions',
      syllabus: 'Identify shaded fractions from grids, fraction bars, and circle diagrams in simplest form.',
      generate() {
        const shapeType = pick(['grid', 'bar', 'circle']);

        if (shapeType === 'circle') {
          const total = pick([4, 5, 6, 8, 10, 12]);
          const shaded = randInt(1, total - 1);
          const [sn, sd] = simplifyFrac(shaded, total);
          const g = gcd(shaded, total);

          const cx = 80, cy = 80, r = 64;
          const step = (2 * Math.PI) / total;
          const shadedIndices = new Set(shuffle(Array.from({ length: total }, (_, i) => i)).slice(0, shaded));

          let slices = '';
          for (let i = 0; i < total; i++) {
            const a1 = i * step - Math.PI / 2;
            const a2 = (i + 1) * step - Math.PI / 2;
            const x1 = (cx + r * Math.cos(a1)).toFixed(2);
            const y1 = (cy + r * Math.sin(a1)).toFixed(2);
            const x2 = (cx + r * Math.cos(a2)).toFixed(2);
            const y2 = (cy + r * Math.sin(a2)).toFixed(2);
            const fill = shadedIndices.has(i) ? '#14b8a6' : '#e2e8f0';
            slices += `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z" fill="${fill}" stroke="#334155" stroke-width="2"/>`;
          }
          const svg = `<svg viewBox="0 0 160 160" class="mx-auto h-36 w-auto">${slices}</svg>`;

          return {
            mode: 'free',
            visual: svg,
            prompt: `What fraction of the circle is shaded? Give your answer in <strong>simplest form</strong>.`,
            expected: `${sn}/${sd}`,
            strictFraction: true,
            displayAnswer: `${sn}/${sd}`,
            formatHint: 'Enter a simplified fraction, e.g. 3/4',
            hint: `Count the shaded slices (${shaded}) out of ${total} equal slices, then simplify if possible.`,
            solution: `${shaded} out of ${total} equal slices are shaded (${shaded}/${total}).${g > 1 ? ` Simplifying by ${g} gives ${sn}/${sd}.` : ''}`
          };
        }

        if (shapeType === 'bar') {
          const total = pick([5, 6, 8, 9, 10, 12]);
          const shaded = randInt(1, total - 1);
          const [sn, sd] = simplifyFrac(shaded, total);
          const g = gcd(shaded, total);

          const cellW = 28;
          const cellH = 44;
          const pad = 10;
          const w = total * cellW + pad * 2;
          const h = cellH + pad * 2;
          const shadedSet = new Set(shuffle(Array.from({ length: total }, (_, i) => i)).slice(0, shaded));

          let rects = '';
          for (let c = 0; c < total; c++) {
            const fill = shadedSet.has(c) ? '#0284c7' : '#e2e8f0';
            rects += `<rect x="${pad + c * cellW}" y="${pad}" width="${cellW}" height="${cellH}" fill="${fill}" stroke="#334155" stroke-width="2"/>`;
          }
          const svg = `<svg viewBox="0 0 ${w} ${h}" class="mx-auto h-24 w-auto max-w-full">${rects}</svg>`;

          return {
            mode: 'free',
            visual: svg,
            prompt: `What fraction of the fraction bar is shaded? Write your answer in <strong>simplest form</strong>.`,
            expected: `${sn}/${sd}`,
            strictFraction: true,
            displayAnswer: `${sn}/${sd}`,
            formatHint: 'Enter a simplified fraction, e.g. 2/5',
            hint: `Count the shaded sections (${shaded}) out of ${total} total sections, then simplify.`,
            solution: `${shaded}/${total} of the bar is shaded.${g > 1 ? ` Dividing top and bottom by ${g} gives ${sn}/${sd}.` : ''}`
          };
        }

        const grids = [
          { rows: 2, cols: 4 },
          { rows: 2, cols: 5 },
          { rows: 3, cols: 4 },
          { rows: 2, cols: 6 },
          { rows: 3, cols: 5 }
        ];
        const { rows, cols } = pick(grids);
        const total = rows * cols;
        const shaded = randInt(2, total - 2);
        const [sn, sd] = simplifyFrac(shaded, total);
        const g = gcd(shaded, total);

        const cellW = 38;
        const cellH = 34;
        const pad = 10;
        const w = cols * cellW + pad * 2;
        const h = rows * cellH + pad * 2;
        const shadedSet = new Set(shuffle(Array.from({ length: total }, (_, i) => i)).slice(0, shaded));

        let rects = '';
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const idx = r * cols + c;
            const fill = shadedSet.has(idx) ? '#14b8a6' : '#e2e8f0';
            rects += `<rect x="${pad + c * cellW}" y="${pad + r * cellH}" width="${cellW}" height="${cellH}" fill="${fill}" stroke="#334155" stroke-width="2"/>`;
          }
        }
        const svg = `<svg viewBox="0 0 ${w} ${h}" class="mx-auto h-36 w-auto">${rects}</svg>`;

        return {
          mode: 'free',
          visual: svg,
          prompt: `What fraction of the grid is shaded? Give your answer in <strong>simplest form</strong>.`,
          expected: `${sn}/${sd}`,
          strictFraction: true,
          displayAnswer: `${sn}/${sd}`,
          formatHint: 'Enter a simplified fraction, e.g. 1/3',
          hint: `Count the shaded squares (${shaded}) out of the total squares (${total}), then simplify if possible.`,
          solution: `${shaded} out of ${total} squares are shaded (${shaded}/${total}).${g > 1 ? ` Divide top and bottom by ${g} to get ${sn}/${sd}.` : ''}`
        };
      }
    },

    {
      id: 'prac-frac-amounts',
      topic: 'Fractions',
      domain: 'Number',
      title: 'Fractions of amounts',
      syllabus: 'Calculate unit and non-unit fractions of quantities and solve reverse fraction problems.',
      generate() {
        const d = pick([3, 4, 5, 6, 7, 8, 9, 10]);
        const n = coprimeNumerator(d, 1);
        const unitVal = randInt(3, 14);
        const total = d * unitVal;
        const part = n * unitVal;
        const variant = pick(['direct', 'context', 'reverse']);

        if (variant === 'reverse' && n > 1) {
          return {
            mode: 'free',
            prompt: `${fracHtml(n, d)} of a mystery number is <strong>${part}</strong>. What is the full number?`,
            expected: total,
            displayAnswer: String(total),
            formatHint: 'Enter the number only',
            hint: `If ${n} parts equal ${part}, divide ${part} by ${n} to find 1/${d}, then multiply by ${d}.`,
            solution: `1/${d} of the number = ${part} ÷ ${n} = ${unitVal}. The full number = ${unitVal} × ${d} = ${total}.`
          };
        }

        if (variant === 'context') {
          const contexts = [
            { text: `A book has <strong>${total} pages</strong>. Maya reads ${fracHtml(n, d)} of the book. How many pages did she read?`, unit: 'pages' },
            { text: `A train journey is <strong>${total} km</strong> long. After ${fracHtml(n, d)} of the journey, how many kilometres has the train travelled?`, unit: 'km' },
            { text: `There are <strong>${total} students</strong> in a school year group and ${fracHtml(n, d)} of them play a sport. How many students play a sport?`, unit: 'students' }
          ];
          const ctx = pick(contexts);
          return {
            mode: 'free',
            prompt: ctx.text,
            expected: [part, `${part} ${ctx.unit}`],
            displayAnswer: `${part} ${ctx.unit}`,
            formatHint: 'Enter the number only',
            hint: `Divide ${total} by ${d} first, then multiply by ${n}.`,
            solution: `${total} ÷ ${d} = ${unitVal}, then ${unitVal} × ${n} = ${part} ${ctx.unit}.`
          };
        }

        const u = pick(['$', 'kg', 'm', 'mins']);
        const qtyStr = u === '$' ? `$${total}` : `${total} ${u}`;
        const ansVariants = u === '$' ? [part, `$${part}`] : [part, `${part} ${u}`, `${part}${u}`];

        return {
          mode: 'free',
          prompt: `Calculate ${fracHtml(n, d)} of <strong>${qtyStr}</strong>.`,
          expected: ansVariants,
          displayAnswer: u === '$' ? `$${part}` : `${part} ${u}`,
          formatHint: 'Enter the number only',
          hint: `First find 1/${d} of ${total} by dividing ${total} ÷ ${d}, then multiply by ${n}.`,
          solution: `${total} ÷ ${d} = ${unitVal}, then ${unitVal} × ${n} = ${part}.`
        };
      }
    },

    {
      id: 'prac-frac-imp-mixed',
      topic: 'Fractions',
      domain: 'Number',
      title: 'Improper and mixed fractions',
      syllabus: 'Convert between improper fractions and mixed numbers in lowest terms.',
      generate() {
        const d = pick([3, 4, 5, 6, 7, 8, 9, 10]);
        const whole = randInt(1, 6);
        const rem = coprimeNumerator(d, 1);
        const imp = whole * d + rem;
        const variant = pick(['to_mixed', 'to_improper', 'compare_mixed']);

        if (variant === 'to_mixed') {
          return {
            mode: 'free',
            prompt: `Convert the improper fraction ${fracHtml(imp, d)} into a <strong>mixed number</strong>.`,
            expected: [`${whole} ${rem}/${d}`, `${whole}+${rem}/${d}`, `${whole} and ${rem}/${d}`],
            displayAnswer: `${whole} ${rem}/${d}`,
            formatHint: 'Write whole number, space, fraction (e.g. 2 3/4)',
            hint: `Divide ${imp} by ${d}. The quotient is the whole number and the remainder stays over ${d}.`,
            solution: `${imp} ÷ ${d} = ${whole} remainder ${rem}, which writes as ${whole} ${rem}/${d}.`
          };
        }

        if (variant === 'to_improper') {
          return {
            mode: 'free',
            prompt: `Convert the mixed number <strong>${whole}</strong>${fracHtml(rem, d)} into an <strong>improper fraction</strong>.`,
            expected: `${imp}/${d}`,
            strictFraction: true,
            displayAnswer: `${imp}/${d}`,
            formatHint: 'Enter as an improper fraction, e.g. 11/4',
            hint: `Multiply the whole number (${whole}) by the denominator (${d}), then add the numerator (${rem}).`,
            solution: `(${whole} × ${d}) + ${rem} = ${whole * d} + ${rem} = ${imp}, so the improper fraction is ${imp}/${d}.`
          };
        }

        const otherWhole = whole + pick([-1, 1]);
        const otherImp = otherWhole * d + coprimeNumerator(d, 1);
        const isGreater = imp > otherImp;
        const options = [
          `<strong>${whole}</strong>${fracHtml(rem, d)}`,
          fracHtml(otherImp, d)
        ];
        return {
          mode: 'mc',
          prompt: `Which value is <strong>larger</strong>?`,
          options,
          answerIndex: isGreater ? 0 : 1,
          displayAnswer: isGreater ? `${whole} ${rem}/${d}` : `${otherImp}/${d}`,
          hint: `Convert ${whole} ${rem}/${d} into an improper fraction over ${d} (${imp}/${d}) to compare directly.`,
          solution: `${whole} ${rem}/${d} = ${imp}/${d}. Comparing ${imp}/${d} and ${otherImp}/${d}, the larger value is ${isGreater ? `${whole} ${rem}/${d}` : `${otherImp}/${d}`}.`
        };
      }
    },

    // =====================================================================
    // NUMBER — DECIMALS (3 Topics)
    // =====================================================================
    {
      id: 'prac-dec-place-value',
      topic: 'Decimals',
      domain: 'Number',
      title: 'Place value',
      syllabus: 'Identify digit values and compose decimals from tenths, hundredths, and thousandths.',
      generate() {
        const variant = pick(['digit_value', 'digit_value', 'which_digit', 'compose']);
        const digits = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        const tens = digits[0];
        const ones = digits[1];
        const tenths = digits[2];
        const hundredths = digits[3];
        const thousandths = digits[4];
        const numStr = `${tens}${ones}.${tenths}${hundredths}${thousandths}`;

        if (variant === 'which_digit') {
          const cols = [
            { place: 'tenths', digit: tenths },
            { place: 'hundredths', digit: hundredths },
            { place: 'thousandths', digit: thousandths }
          ];
          const chosen = pick(cols);
          return {
            mode: 'free',
            prompt: `In the number <strong>${numStr}</strong>, which digit is in the <strong>${chosen.place}</strong> column?`,
            expected: chosen.digit,
            displayAnswer: String(chosen.digit),
            formatHint: 'Enter a single digit',
            hint: 'After the decimal point: 1st = tenths, 2nd = hundredths, 3rd = thousandths.',
            solution: `In ${numStr}, the digit in the ${chosen.place} column is ${chosen.digit}.`
          };
        }

        if (variant === 'compose') {
          const ansStr = `${ones}.${tenths}${hundredths}${thousandths}`;
          return {
            mode: 'free',
            prompt: `Write as a decimal: <strong>${ones} ones, ${tenths} tenths, ${hundredths} hundredths, and ${thousandths} thousandths</strong>.`,
            expected: Number(ansStr),
            displayAnswer: ansStr,
            hint: 'Place the ones before the decimal point, followed by tenths, hundredths, and thousandths.',
            solution: `${ones} + ${tenths}/10 + ${hundredths}/100 + ${thousandths}/1000 = ${ansStr}.`
          };
        }

        const choices = [
          { digit: tenths, place: 'tenths', dec: `0.${tenths}`, denom: 10 },
          { digit: hundredths, place: 'hundredths', dec: `0.0${hundredths}`, denom: 100 },
          { digit: thousandths, place: 'thousandths', dec: `0.00${thousandths}`, denom: 1000 }
        ];
        const target = pick(choices);
        const [sn, sd] = simplifyFrac(target.digit, target.denom);
        const rawFrac = `${target.digit}/${target.denom}`;
        const simpFrac = `${sn}/${sd}`;

        return {
          mode: 'free',
          prompt: `In the number <strong>${numStr}</strong>, what is the value of the digit <strong>${target.digit}</strong>?`,
          expected: [target.dec, target.dec.slice(1), rawFrac, simpFrac],
          displayAnswer: `${target.dec} (or ${simpFrac})`,
          formatHint: 'Write as a decimal (e.g. 0.04) or fraction',
          hint: 'Count the columns after the decimal point: 1st is tenths (0.1), 2nd is hundredths (0.01), 3rd is thousandths (0.001).',
          solution: `The digit ${target.digit} is in the ${target.place} column, so its value is ${target.dec} (${rawFrac}${rawFrac !== simpFrac ? ` = ${simpFrac}` : ''}).`
        };
      }
    },

    {
      id: 'prac-dec-ordering',
      topic: 'Decimals',
      domain: 'Number',
      title: 'Ordering decimals',
      syllabus: 'Compare and order decimals with different numbers of decimal places.',
      generate() {
        const base = randInt(1, 9);
        const a = randInt(1, 8);
        let b = randInt(1, 8);
        while (b === a) b = randInt(1, 8);

        const pool = Array.from(new Set([
          Number(`${base}.${a}`),
          Number(`${base}.0${a}`),
          Number(`${base}.${a}${b}`),
          Number(`${base}.0${a}${b}`),
          Number(`${base}.${a}0${b}`),
          Number(`${base}.${b}`)
        ]));
        const chosen = shuffle(pool).slice(0, 4);
        const ascending = Math.random() < 0.5;
        const sorted = [...chosen].sort((x, y) => ascending ? x - y : y - x);
        const fmt = arr => arr.join(' , ');

        const wrong1 = [sorted[3], sorted[2], sorted[1], sorted[0]];
        const wrong2 = [sorted[0], sorted[2], sorted[1], sorted[3]];
        const wrong3 = [sorted[1], sorted[0], sorted[2], sorted[3]];
        const options = shuffle([fmt(sorted), fmt(wrong1), fmt(wrong2), fmt(wrong3)]);

        return {
          mode: 'mc',
          prompt: `Which list orders these decimals from <strong>${ascending ? 'smallest to largest' : 'largest to smallest'}</strong>?`,
          options,
          answerIndex: options.indexOf(fmt(sorted)),
          displayAnswer: fmt(sorted),
          hint: 'Pad every decimal with trailing zeros to 3 decimal places so you can compare them digit by digit.',
          solution: `Padding to 3 decimal places gives ${sorted.map(n => n.toFixed(3)).join(ascending ? ' < ' : ' > ')}, so the order is ${fmt(sorted)}.`
        };
      }
    },

    {
      id: 'prac-dec-four-ops',
      topic: 'Decimals',
      domain: 'Number',
      title: 'The four operations (Decimals)',
      syllabus: 'Add, subtract, multiply, and divide decimal numbers accurately.',
      generate() {
        const op = pick(['add', 'sub', 'mul', 'div']);
        if (op === 'add') {
          const a = roundHalfUp(randInt(25, 165) / 10, 1);
          const b = roundHalfUp(randInt(115, 785) / 100, 2);
          const ans = roundHalfUp(a + b, 2);
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a} + ${b}</strong>`,
            expected: ans,
            displayAnswer: String(ans),
            hint: 'Line up the decimal points vertically before adding.',
            solution: `${a.toFixed(2)} + ${b.toFixed(2)} = ${ans}.`
          };
        }
        if (op === 'sub') {
          const useWhole = Math.random() < 0.35;
          const a = useWhole ? randInt(8, 20) : roundHalfUp(randInt(85, 195) / 10, 1);
          const b = roundHalfUp(randInt(125, 675) / 100, 2);
          const ans = roundHalfUp(a - b, 2);
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a} − ${b}</strong>`,
            expected: ans,
            displayAnswer: String(ans),
            hint: `Write ${a} as ${a.toFixed(2)} and line up the decimal points before subtracting.`,
            solution: `${a.toFixed(2)} − ${b.toFixed(2)} = ${ans}.`
          };
        }
        if (op === 'mul') {
          const twoDecimals = Math.random() < 0.4;
          const a = twoDecimals ? roundHalfUp(randInt(2, 9) / 10, 1) : roundHalfUp(randInt(12, 54) / 10, 1);
          const b = twoDecimals ? roundHalfUp(randInt(2, 9) / 10, 1) : pick([0.2, 0.3, 0.4, 0.5, 2, 3, 4, 6]);
          const ans = roundHalfUp(a * b, 2);
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a} × ${b}</strong>`,
            expected: ans,
            displayAnswer: String(ans),
            hint: 'Multiply ignoring the decimal points first, then count the total decimal places in the question.',
            solution: `${a} × ${b} = ${ans}.`
          };
        }
        const divisor = pick([2, 4, 5, 0.5, 0.2]);
        const ans = roundHalfUp(randInt(14, 72) / 10, 1);
        const dividend = roundHalfUp(ans * divisor, 2);
        return {
          mode: 'free',
          prompt: `Calculate: <strong>${dividend} ÷ ${divisor}</strong>`,
          expected: ans,
          displayAnswer: String(ans),
          hint: divisor === 0.5 ? 'Dividing by 0.5 is the same as multiplying by 2!' : `Divide ${dividend} by ${divisor}, keeping the decimal point aligned.`,
          solution: `${dividend} ÷ ${divisor} = ${ans}.`
        };
      }
    },

    // =====================================================================
    // NUMBER — PERCENTAGES, NEGATIVE NUMBERS, ROUNDING, FACTORS/PRIMES (4 Topics)
    // =====================================================================
    {
      id: 'prac-perc-amounts',
      topic: 'Percentages',
      domain: 'Number',
      title: 'Simple percentages of amounts',
      syllabus: 'Find percentages of amounts and calculate simple discounts or increases.',
      generate() {
        const pct = pick([5, 10, 15, 20, 25, 30, 40, 50, 75]);
        const base = pick([40, 60, 80, 120, 160, 200, 240, 300, 400]);
        const amt = (pct * base) / 100;
        const variant = pick(['direct', 'discount', 'increase']);

        if (variant === 'discount') {
          const salePrice = base - amt;
          return {
            mode: 'free',
            prompt: `A jacket normally costs <strong>$${base}</strong>. In a sale, it is reduced by <strong>${pct}%</strong>. What is the new <strong>sale price</strong>?`,
            expected: [salePrice, `$${salePrice}`],
            displayAnswer: `$${salePrice}`,
            formatHint: 'Enter the number only',
            hint: `First find ${pct}% of $${base} ($${amt}), then subtract it from $${base}.`,
            solution: `${pct}% of $${base} = $${amt}. Sale price = $${base} − $${amt} = $${salePrice}.`
          };
        }

        if (variant === 'increase') {
          const newTotal = base + amt;
          return {
            mode: 'free',
            prompt: `A restaurant bill is <strong>$${base}</strong>. A <strong>${pct}%</strong> service charge is added. What is the <strong>total bill</strong>?`,
            expected: [newTotal, `$${newTotal}`],
            displayAnswer: `$${newTotal}`,
            formatHint: 'Enter the number only',
            hint: `First find ${pct}% of $${base} ($${amt}), then add it to $${base}.`,
            solution: `${pct}% of $${base} = $${amt}. Total bill = $${base} + $${amt} = $${newTotal}.`
          };
        }

        return {
          mode: 'free',
          prompt: `Calculate <strong>${pct}%</strong> of <strong>$${base}</strong>.`,
          expected: [amt, `$${amt}`],
          displayAnswer: `$${amt}`,
          formatHint: 'Enter the number only',
          hint: 'Find 10% (divide by 10) or 25% (divide by 4) as building blocks.',
          solution: `10% of ${base} is ${base / 10}. Therefore ${pct}% of ${base} = $${amt}.`
        };
      }
    },

    {
      id: 'prac-neg-four-ops',
      topic: 'Negative numbers',
      domain: 'Number',
      title: 'The four operations (Negative numbers)',
      syllabus: 'Add, subtract, multiply, and divide positive and negative integers.',
      generate() {
        const op = pick(['add', 'sub_neg', 'neg_sub_pos', 'mul', 'div']);
        if (op === 'add') {
          const a = -randInt(3, 15);
          const b = pick([randInt(4, 18), -randInt(2, 12)]);
          const ans = a + b;
          const bDisp = b < 0 ? `(${b})` : `${b}`;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a} + ${bDisp}</strong>`,
            expected: ans,
            displayAnswer: String(ans),
            hint: `Start at ${a} on a number line and move ${b >= 0 ? `right ${b} steps` : `left ${Math.abs(b)} steps`}.`,
            solution: `${a} + ${bDisp} = ${ans}.`
          };
        }
        if (op === 'neg_sub_pos') {
          const a = -randInt(2, 14);
          const b = randInt(3, 14);
          const ans = a - b;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a} − ${b}</strong>`,
            expected: ans,
            displayAnswer: String(ans),
            hint: `Start at ${a} on a number line and move further left by ${b} steps.`,
            solution: `${a} − ${b} = ${ans}.`
          };
        }
        if (op === 'sub_neg') {
          const a = pick([randInt(2, 12), -randInt(2, 12)]);
          const b = -randInt(3, 14);
          const ans = a - b;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a} − (${b})</strong>`,
            expected: ans,
            displayAnswer: String(ans),
            hint: 'Subtracting a negative number is the same as adding a positive number.',
            solution: `${a} − (${b}) = ${a} + ${Math.abs(b)} = ${ans}.`
          };
        }
        if (op === 'mul') {
          const a = -randInt(2, 9);
          const b = pick([randInt(3, 9), -randInt(2, 9)]);
          const ans = a * b;
          const bDisp = b < 0 ? `(${b})` : `${b}`;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>(${a}) × ${bDisp}</strong>`,
            expected: ans,
            displayAnswer: String(ans),
            hint: 'Same signs multiply to give a positive result; different signs give a negative result.',
            solution: `(${a}) × ${bDisp} = ${ans}.`
          };
        }
        const ans = pick([-randInt(2, 9), randInt(2, 9)]);
        const divisor = pick([-randInt(2, 8), randInt(2, 8)]);
        const dividend = ans * divisor;
        const divDisp = divisor < 0 ? `(${divisor})` : `${divisor}`;
        const topDisp = dividend < 0 ? `(${dividend})` : `${dividend}`;
        return {
          mode: 'free',
          prompt: `Calculate: <strong>${topDisp} ÷ ${divDisp}</strong>`,
          expected: ans,
          displayAnswer: String(ans),
          hint: 'Divide the sizes first, then apply the sign rule: same signs = positive, different signs = negative.',
          solution: `${topDisp} ÷ ${divDisp} = ${ans}.`
        };
      }
    },

    {
      id: 'prac-rounding',
      topic: 'Rounding',
      domain: 'Number',
      title: 'Round to 100, 10, 1 and decimals',
      syllabus: 'Round whole numbers and decimals accurately using standard round-half-up rules.',
      generate() {
        const mode = pick(['100', '10', '1', '1dp', '2dp']);
        if (mode === '100') {
          const n = randInt(1120, 8980);
          const ans = Math.round(n / 100) * 100;
          return {
            mode: 'free',
            prompt: `Round <strong>${n}</strong> to the nearest <strong>100</strong>.`,
            expected: ans,
            displayAnswer: String(ans),
            hint: 'Look at the tens digit: if it is 5 or more, round up; if 4 or less, round down.',
            solution: `Looking at the tens digit of ${n}, rounding to the nearest 100 gives ${ans}.`
          };
        }
        if (mode === '10') {
          const n = randInt(121, 989);
          const ans = Math.round(n / 10) * 10;
          return {
            mode: 'free',
            prompt: `Round <strong>${n}</strong> to the nearest <strong>10</strong>.`,
            expected: ans,
            displayAnswer: String(ans),
            hint: 'Look at the units (ones) digit to decide whether to round up or down.',
            solution: `Looking at the units digit of ${n}, rounding to the nearest 10 gives ${ans}.`
          };
        }
        if (mode === '1') {
          const n = roundHalfUp(randInt(121, 899) / 10, 1);
          const ans = roundHalfUp(n, 0);
          return {
            mode: 'free',
            prompt: `Round <strong>${n}</strong> to the nearest <strong>whole number</strong>.`,
            expected: ans,
            displayAnswer: String(ans),
            hint: 'Look at the first digit after the decimal point (tenths). If 5 or more, round up.',
            solution: `${n} rounds to ${ans} to the nearest whole number.`
          };
        }
        if (mode === '1dp') {
          const n = roundHalfUp(randInt(215, 1895) / 100, 2);
          const ans = roundHalfUp(n, 1);
          return {
            mode: 'free',
            prompt: `Round <strong>${n.toFixed(2)}</strong> to <strong>1 decimal place</strong>.`,
            expected: [ans, ans.toFixed(1)],
            displayAnswer: ans.toFixed(1),
            hint: 'Look at the second decimal digit (hundredths). If it is 5 or more, round up.',
            solution: `${n.toFixed(2)} rounded to 1 decimal place is ${ans.toFixed(1)}.`
          };
        }
        const n = roundHalfUp(randInt(1125, 9875) / 1000, 3);
        const ans = roundHalfUp(n, 2);
        return {
          mode: 'free',
          prompt: `Round <strong>${n.toFixed(3)}</strong> to <strong>2 decimal places</strong>.`,
          expected: [ans, ans.toFixed(2)],
          displayAnswer: ans.toFixed(2),
          hint: 'Look at the third decimal digit (thousandths). If it is 5 or more, round up.',
          solution: `${n.toFixed(3)} rounded to 2 decimal places is ${ans.toFixed(2)}.`
        };
      }
    },

    {
      id: 'prac-factors-primes',
      topic: 'Factors, Multiples and Primes',
      domain: 'Number',
      title: 'Identify factors, multiples and primes',
      syllabus: 'Recognise prime numbers, factors, and multiples.',
      generate() {
        const type = pick(['prime', 'factor', 'multiple', 'count_factors']);
        if (type === 'prime') {
          const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59];
          const composites = [1, 9, 15, 21, 25, 27, 33, 35, 39, 45, 49, 51, 55, 57];
          const p = pick(primes);
          const others = shuffle(composites).slice(0, 3);
          const options = shuffle([String(p), ...others.map(String)]);
          return {
            mode: 'mc',
            prompt: `Which of these numbers is a <strong>prime number</strong>?`,
            options,
            answerIndex: options.indexOf(String(p)),
            displayAnswer: String(p),
            hint: 'A prime number has exactly two distinct factors: 1 and itself (note: 1 is not prime).',
            solution: `${p} has only two factors (1 and ${p}).`
          };
        }
        if (type === 'factor') {
          const target = pick([18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 54, 56, 60, 72]);
          const properFactors = [];
          const nonFactors = [];
          for (let i = 2; i < target; i++) {
            if (target % i === 0) properFactors.push(i);
            else if (i <= 25) nonFactors.push(i);
          }
          const good = String(pick(properFactors));
          const bad = shuffle(nonFactors).slice(0, 3).map(String);
          const options = shuffle([good, ...bad]);
          return {
            mode: 'mc',
            prompt: `Which of these numbers is a <strong>factor of ${target}</strong>?`,
            options,
            answerIndex: options.indexOf(good),
            displayAnswer: good,
            hint: `A factor of ${target} divides into ${target} exactly with no remainder.`,
            solution: `${target} ÷ ${good} = ${target / Number(good)} with no remainder, so ${good} is a factor of ${target}.`
          };
        }
        if (type === 'count_factors') {
          const target = pick([12, 16, 18, 20, 24, 28, 30]);
          const facs = [];
          for (let i = 1; i <= target; i++) {
            if (target % i === 0) facs.push(i);
          }
          return {
            mode: 'free',
            prompt: `How many <strong>factors</strong> does <strong>${target}</strong> have in total (including 1 and ${target})?`,
            expected: facs.length,
            displayAnswer: String(facs.length),
            formatHint: 'Enter the number of factors',
            hint: `List all factor pairs of ${target} starting with 1 × ${target}.`,
            solution: `The factors of ${target} are ${facs.join(', ')} — that is ${facs.length} factors in total.`
          };
        }
        const k = pick([6, 7, 8, 9, 11, 12, 15]);
        const mult = k * randInt(4, 11);
        const nonMults = [mult + 1, mult - 2, mult + 3].map(String);
        const options = shuffle([String(mult), ...nonMults]);
        return {
          mode: 'mc',
          prompt: `Which of these numbers is a <strong>multiple of ${k}</strong>?`,
          options,
          answerIndex: options.indexOf(String(mult)),
          displayAnswer: String(mult),
          hint: `Multiples of ${k} appear in the ${k} times table.`,
          solution: `${mult} = ${k} × ${mult / k}, so ${mult} is a multiple of ${k}.`
        };
      }
    },

    // =====================================================================
    // ALGEBRA (3 Topics)
    // =====================================================================
    {
      id: 'prac-alg-collect-terms',
      topic: 'Simplifying',
      domain: 'Algebra',
      title: 'Collecting like terms',
      syllabus: 'Simplify algebraic expressions by collecting positive and negative like terms.',
      generate() {
        const variant = pick(['two_vars', 'two_vars_neg', 'var_and_const']);

        if (variant === 'var_and_const') {
          const a1 = randInt(3, 9);
          const a2 = pick([-randInt(2, a1 - 1), randInt(2, 6)]);
          const c1 = randInt(3, 10);
          const c2 = pick([-randInt(1, c1 - 1), randInt(2, 8)]);
          const totalX = a1 + a2;
          const totalC = c1 + c2;
          const expr = `${a1}x + ${c1} ${a2 >= 0 ? `+ ${a2}x` : `− ${Math.abs(a2)}x`} ${c2 >= 0 ? `+ ${c2}` : `− ${Math.abs(c2)}`}`;
          const variants = buildPolyVariants({ coeff: totalX, variable: 'x' }, { coeff: totalC, variable: '' });
          return {
            mode: 'free',
            prompt: `Simplify: <strong>${expr}</strong>`,
            expected: variants,
            displayAnswer: variants[0],
            formatHint: 'Write in the form ax + b (e.g. 5x + 3)',
            hint: 'Combine the x terms together and the plain numbers together.',
            solution: `(${a1}x ${a2 >= 0 ? `+ ${a2}x` : `− ${Math.abs(a2)}x`}) + (${c1} ${c2 >= 0 ? `+ ${c2}` : `− ${Math.abs(c2)}`}) = ${variants[0]}.`
          };
        }

        const a1 = randInt(3, 8);
        const a2 = variant === 'two_vars_neg' ? -randInt(2, a1 - 1) : randInt(1, 6);
        const b1 = randInt(2, 8);
        const b2 = variant === 'two_vars_neg' ? -randInt(b1 + 1, b1 + 5) : -randInt(1, b1 - 1);
        const totalX = a1 + a2;
        const totalY = b1 + b2;

        const expr = `${a1}x + ${b1}y ${a2 >= 0 ? `+ ${a2 === 1 ? 'x' : `${a2}x`}` : `− ${Math.abs(a2)}x`} − ${Math.abs(b2) === 1 ? 'y' : `${Math.abs(b2)}y`}`;
        const variants = buildPolyVariants({ coeff: totalX, variable: 'x' }, { coeff: totalY, variable: 'y' });

        return {
          mode: 'free',
          prompt: `Simplify: <strong>${expr}</strong>`,
          expected: variants,
          displayAnswer: variants[0],
          formatHint: 'Write in the form ax + by (e.g. 7x - 2y)',
          hint: 'Group the x terms together and the y terms together, keeping the sign in front of each term.',
          solution: `(${a1}x ${a2 >= 0 ? `+ ${a2}x` : `− ${Math.abs(a2)}x`}) + (${b1}y − ${Math.abs(b2)}y) = ${variants[0]}.`
        };
      }
    },

    {
      id: 'prac-alg-substitution',
      topic: 'Substitution',
      domain: 'Algebra',
      title: 'Substitution',
      syllabus: 'Substitute positive and negative values into linear and quadratic expressions.',
      generate() {
        const variant = pick(['pos_linear', 'neg_linear', 'two_vars', 'quadratic']);

        if (variant === 'neg_linear') {
          const coeff = randInt(2, 6);
          const c = randInt(3, 15);
          const x = -randInt(2, 6);
          const ans = coeff * x + c;
          return {
            mode: 'free',
            prompt: `Find the value of <strong>${coeff}x + ${c}</strong> when <strong>x = ${x}</strong>.`,
            expected: ans,
            displayAnswer: String(ans),
            hint: `Multiply ${coeff} × (${x}) = ${coeff * x} first, then add ${c}.`,
            solution: `${coeff}(${x}) + ${c} = ${coeff * x} + ${c} = ${ans}.`
          };
        }

        if (variant === 'quadratic') {
          const x = pick([randInt(2, 7), -randInt(2, 5)]);
          const c = randInt(1, 9);
          const ans = x * x + c;
          return {
            mode: 'free',
            prompt: `Find the value of <strong>x² + ${c}</strong> when <strong>x = ${x}</strong>.`,
            expected: ans,
            displayAnswer: String(ans),
            hint: `Remember x² means x × x (${x < 0 ? 'a negative squared is positive!' : `${x} × ${x}`}).`,
            solution: `(${x})² + ${c} = ${x * x} + ${c} = ${ans}.`
          };
        }

        if (variant === 'two_vars') {
          const a = randInt(2, 6);
          const b = randInt(2, 5);
          const x = randInt(2, 7);
          const y = randInt(1, 5);
          const ans = a * x - b * y;
          return {
            mode: 'free',
            prompt: `Find the value of <strong>${a}p − ${b}q</strong> when <strong>p = ${x}</strong> and <strong>q = ${y}</strong>.`,
            expected: ans,
            displayAnswer: String(ans),
            hint: `Calculate ${a} × ${x} and ${b} × ${y} separately, then subtract.`,
            solution: `${a}(${x}) − ${b}(${y}) = ${a * x} − ${b * y} = ${ans}.`
          };
        }

        const coeff = randInt(2, 7);
        const c = randInt(1, 12);
        const x = randInt(2, 9);
        const ans = coeff * x + c;
        return {
          mode: 'free',
          prompt: `Find the value of <strong>${coeff}x + ${c}</strong> when <strong>x = ${x}</strong>.`,
          expected: ans,
          displayAnswer: String(ans),
          hint: `${coeff}x means ${coeff} × x. Multiply first, then add ${c}.`,
          solution: `${coeff}(${x}) + ${c} = ${coeff * x} + ${c} = ${ans}.`
        };
      }
    },

    {
      id: 'prac-alg-equations',
      topic: 'Equations',
      domain: 'Algebra',
      title: '1 and 2 step equations',
      syllabus: 'Solve one-step and two-step linear equations.',
      generate() {
        const x = randInt(2, 12);
        const variant = pick(['one_step_mul', 'one_step_add_sub', 'one_step_div', 'two_step', 'two_step_rhs']);

        if (variant === 'one_step_mul') {
          const a = randInt(3, 9);
          const rhs = a * x;
          return {
            mode: 'free',
            prompt: `Solve for x: <strong>${a}x = ${rhs}</strong>`,
            expected: [x, `x=${x}`, `x = ${x}`],
            displayAnswer: `x = ${x}`,
            formatHint: 'Enter the value of x',
            hint: `Divide both sides of the equation by ${a}.`,
            solution: `x = ${rhs} ÷ ${a} = ${x}.`
          };
        }

        if (variant === 'one_step_add_sub') {
          const b = randInt(4, 18);
          const isAdd = Math.random() < 0.5;
          const rhs = isAdd ? x + b : x - b;
          const eqStr = isAdd ? `x + ${b} = ${rhs}` : `x − ${b} = ${rhs}`;
          return {
            mode: 'free',
            prompt: `Solve for x: <strong>${eqStr}</strong>`,
            expected: [x, `x=${x}`, `x = ${x}`],
            displayAnswer: `x = ${x}`,
            formatHint: 'Enter the value of x',
            hint: isAdd ? `Subtract ${b} from both sides.` : `Add ${b} to both sides.`,
            solution: isAdd ? `x = ${rhs} − ${b} = ${x}.` : `x = ${rhs} + ${b} = ${x}.`
          };
        }

        if (variant === 'one_step_div') {
          const d = randInt(2, 7);
          const ans = d * randInt(2, 9);
          const rhs = ans / d;
          return {
            mode: 'free',
            prompt: `Solve for x: ${fracHtml('x', d)} = <strong>${rhs}</strong>`,
            expected: [ans, `x=${ans}`, `x = ${ans}`],
            displayAnswer: `x = ${ans}`,
            formatHint: 'Enter the value of x',
            hint: `Multiply both sides by ${d} to undo dividing by ${d}.`,
            solution: `x = ${rhs} × ${d} = ${ans}.`
          };
        }

        const a = randInt(2, 6);
        const b = randInt(2, 12);
        const isAdd = Math.random() < 0.5;
        const rhs = isAdd ? a * x + b : a * x - b;
        const expr = isAdd ? `${a}x + ${b}` : `${a}x − ${b}`;
        const eqStr = variant === 'two_step_rhs' ? `${rhs} = ${expr}` : `${expr} = ${rhs}`;

        return {
          mode: 'free',
          prompt: `Solve for x: <strong>${eqStr}</strong>`,
          expected: [x, `x=${x}`, `x = ${x}`],
          displayAnswer: `x = ${x}`,
          formatHint: 'Enter the value of x',
          hint: isAdd ? `Subtract ${b} from both sides first, then divide by ${a}.` : `Add ${b} to both sides first, then divide by ${a}.`,
          solution: `${a}x = ${a * x} → x = ${a * x} ÷ ${a} = ${x}.`
        };
      }
    },

    // =====================================================================
    // SHAPE (2 Topics)
    // =====================================================================
    {
      id: 'prac-shape-area',
      topic: 'Area and Perimeter',
      domain: 'Shape',
      title: 'Area of shapes',
      syllabus: 'Calculate the area of rectangles, triangles, parallelograms, and trapeziums.',
      generate() {
        const shape = pick(['rect', 'tri', 'para', 'trap']);
        if (shape === 'rect') {
          const w = randInt(5, 14);
          const h = randInt(3, 10);
          const ans = w * h;
          const svg = `<svg viewBox="0 0 240 130" class="mx-auto h-32 w-auto">
            <rect x="45" y="22" width="140" height="75" fill="#14b8a6" fill-opacity="0.22" stroke="#0d9488" stroke-width="2.5"/>
            <text x="115" y="114" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">${w} cm</text>
            <text x="200" y="64" text-anchor="start" font-size="13" font-weight="800" fill="#0f172a">${h} cm</text>
          </svg>`;
          return {
            mode: 'free',
            visual: svg,
            prompt: `Calculate the <strong>area</strong> of this rectangle (in cm²).`,
            expected: [ans, `${ans} cm²`, `${ans}cm²`],
            displayAnswer: `${ans} cm²`,
            formatHint: 'Enter the number only',
            hint: 'Area of a rectangle = length × width.',
            solution: `Area = ${w} × ${h} = ${ans} cm².`
          };
        }
        if (shape === 'tri') {
          const b = randInt(6, 16);
          const h = randInt(4, 12);
          const ans = (b * h) / 2;
          const svg = `<svg viewBox="0 0 240 135" class="mx-auto h-32 w-auto">
            <polygon points="45,100 185,100 45,25" fill="#0284c7" fill-opacity="0.22" stroke="#0284c7" stroke-width="2.5"/>
            <rect x="45" y="88" width="12" height="12" fill="none" stroke="#0284c7" stroke-width="1.8"/>
            <text x="115" y="118" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">${b} cm</text>
            <text x="24" y="66" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">${h} cm</text>
          </svg>`;
          return {
            mode: 'free',
            visual: svg,
            prompt: `Calculate the <strong>area</strong> of this right-angled triangle (in cm²).`,
            expected: [ans, `${ans} cm²`, `${ans}cm²`],
            displayAnswer: `${ans} cm²`,
            formatHint: 'Enter the number only',
            hint: 'Area of a triangle = ½ × base × height.',
            solution: `Area = ½ × ${b} × ${h} = ${ans} cm².`
          };
        }
        if (shape === 'trap') {
          const a = randInt(4, 9);
          const b = a + randInt(4, 8);
          const h = pick([4, 6, 8, 10]);
          const ans = ((a + b) / 2) * h;
          const svg = `<svg viewBox="0 0 250 135" class="mx-auto h-32 w-auto">
            <polygon points="75,26 165,26 195,98 45,98" fill="#f59e0b" fill-opacity="0.2" stroke="#d97706" stroke-width="2.5"/>
            <line x1="75" y1="26" x2="75" y2="98" stroke="#0f172a" stroke-dasharray="4,3" stroke-width="1.8"/>
            <rect x="75" y="88" width="10" height="10" fill="none" stroke="#0f172a" stroke-width="1.5"/>
            <text x="120" y="19" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">${a} cm</text>
            <text x="120" y="116" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">${b} cm</text>
            <text x="82" y="66" text-anchor="start" font-size="12" font-weight="800" fill="#0f172a">h = ${h} cm</text>
          </svg>`;
          return {
            mode: 'free',
            visual: svg,
            prompt: `Calculate the <strong>area</strong> of this trapezium (in cm²).`,
            expected: [ans, `${ans} cm²`, `${ans}cm²`],
            displayAnswer: `${ans} cm²`,
            formatHint: 'Enter the number only',
            hint: 'Area of a trapezium = ½ × (top + bottom) × height.',
            solution: `Area = ½ × (${a} + ${b}) × ${h} = ${(a + b) / 2} × ${h} = ${ans} cm².`
          };
        }
        const b = randInt(6, 15);
        const h = randInt(4, 10);
        const ans = b * h;
        const svg = `<svg viewBox="0 0 250 130" class="mx-auto h-32 w-auto">
          <polygon points="65,25 205,25 175,98 35,98" fill="#7c3aed" fill-opacity="0.2" stroke="#7c3aed" stroke-width="2.5"/>
          <line x1="65" y1="25" x2="65" y2="98" stroke="#0f172a" stroke-dasharray="4,3" stroke-width="1.8"/>
          <rect x="65" y="88" width="10" height="10" fill="none" stroke="#0f172a" stroke-width="1.5"/>
          <text x="105" y="116" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">base = ${b} cm</text>
          <text x="72" y="65" text-anchor="start" font-size="12" font-weight="800" fill="#0f172a">h = ${h} cm</text>
        </svg>`;
        return {
          mode: 'free',
          visual: svg,
          prompt: `Calculate the <strong>area</strong> of this parallelogram (in cm²).`,
          expected: [ans, `${ans} cm²`, `${ans}cm²`],
          displayAnswer: `${ans} cm²`,
          formatHint: 'Enter the number only',
          hint: 'Area of a parallelogram = base × perpendicular height.',
          solution: `Area = ${b} × ${h} = ${ans} cm².`
        };
      }
    },

    {
      id: 'prac-shape-perimeter',
      topic: 'Area and Perimeter',
      domain: 'Shape',
      title: 'Perimeter',
      syllabus: 'Calculate the perimeter of rectangles, triangles, and regular polygons, or find missing sides.',
      generate() {
        const mode = pick(['rect', 'tri', 'reg', 'reverse_square']);
        if (mode === 'rect') {
          const w = randInt(5, 16);
          const h = randInt(3, 11);
          const ans = 2 * (w + h);
          const svg = `<svg viewBox="0 0 240 130" class="mx-auto h-32 w-auto">
            <rect x="45" y="22" width="140" height="75" fill="#f59e0b" fill-opacity="0.18" stroke="#d97706" stroke-width="2.5"/>
            <text x="115" y="114" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">${w} cm</text>
            <text x="200" y="64" text-anchor="start" font-size="13" font-weight="800" fill="#0f172a">${h} cm</text>
          </svg>`;
          return {
            mode: 'free',
            visual: svg,
            prompt: `Calculate the <strong>perimeter</strong> of this rectangle (in cm).`,
            expected: [ans, `${ans} cm`, `${ans}cm`],
            displayAnswer: `${ans} cm`,
            formatHint: 'Enter the number only',
            hint: 'Add all four sides around the outside: 2 × (length + width).',
            solution: `Perimeter = ${w} + ${h} + ${w} + ${h} = ${ans} cm.`
          };
        }
        if (mode === 'tri') {
          const a = randInt(5, 11);
          const b = randInt(6, 12);
          const minC = Math.max(5, Math.abs(a - b) + 2);
          const maxC = a + b - 2;
          const c = randInt(minC, maxC);
          const ans = a + b + c;
          const svg = `<svg viewBox="0 0 240 130" class="mx-auto h-32 w-auto">
            <polygon points="40,100 195,100 110,24" fill="#10b981" fill-opacity="0.18" stroke="#059669" stroke-width="2.5"/>
            <text x="118" y="117" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">${c} cm</text>
            <text x="64" y="58" text-anchor="end" font-size="12.5" font-weight="800" fill="#0f172a">${a} cm</text>
            <text x="164" y="58" text-anchor="start" font-size="12.5" font-weight="800" fill="#0f172a">${b} cm</text>
          </svg>`;
          return {
            mode: 'free',
            visual: svg,
            prompt: `Calculate the <strong>perimeter</strong> of this triangle (in cm).`,
            expected: [ans, `${ans} cm`, `${ans}cm`],
            displayAnswer: `${ans} cm`,
            formatHint: 'Enter the number only',
            hint: 'Add the lengths of all three outer sides together.',
            solution: `Perimeter = ${a} + ${b} + ${c} = ${ans} cm.`
          };
        }
        if (mode === 'reverse_square') {
          const side = randInt(4, 15);
          const perim = 4 * side;
          return {
            mode: 'free',
            prompt: `A <strong>square</strong> has a perimeter of <strong>${perim} cm</strong>. What is the length of <strong>one side</strong> (in cm)?`,
            expected: [side, `${side} cm`, `${side}cm`],
            displayAnswer: `${side} cm`,
            formatHint: 'Enter the number only',
            hint: 'A square has 4 equal sides, so divide the perimeter by 4.',
            solution: `Side length = ${perim} ÷ 4 = ${side} cm.`
          };
        }
        const sides = pick([5, 6, 8, 10]);
        const name = sides === 5 ? 'pentagon' : sides === 6 ? 'hexagon' : sides === 8 ? 'octagon' : 'decagon';
        const len = randInt(3, 12);
        const ans = sides * len;
        return {
          mode: 'free',
          prompt: `A <strong>regular ${name}</strong> (${sides} equal sides) has a side length of <strong>${len} cm</strong>. What is its <strong>perimeter</strong> (in cm)?`,
          expected: [ans, `${ans} cm`, `${ans}cm`],
          displayAnswer: `${ans} cm`,
          formatHint: 'Enter the number only',
          hint: `Multiply the number of equal sides (${sides}) by the side length (${len} cm).`,
          solution: `Perimeter = ${sides} × ${len} = ${ans} cm.`
        };
      }
    },

    // =====================================================================
    // DATA (1 Topic)
    // =====================================================================
    {
      id: 'prac-data-averages',
      topic: 'Averages',
      domain: 'Data',
      title: 'Averages',
      syllabus: 'Find the mean, median (odd and even lists), mode, range, and reverse mean.',
      generate() {
        const stat = pick(['mean', 'median_odd', 'median_even', 'mode', 'range', 'reverse_mean']);

        if (stat === 'mean') {
          const targetMean = randInt(6, 15);
          const total = targetMean * 5;
          const nums = shuffle([
            targetMean - 4,
            targetMean - 2,
            targetMean + 1,
            targetMean + 2,
            targetMean + 3
          ]);
          return {
            mode: 'free',
            prompt: `Calculate the <strong>mean</strong> of these 5 numbers: <strong>${nums.join(', ')}</strong>`,
            expected: targetMean,
            displayAnswer: String(targetMean),
            hint: 'Add all 5 numbers together, then divide by 5.',
            solution: `Sum = ${nums.join(' + ')} = ${total}. Mean = ${total} ÷ 5 = ${targetMean}.`
          };
        }

        if (stat === 'reverse_mean') {
          const targetMean = randInt(7, 14);
          const total = targetMean * 4;
          const a = targetMean - 3;
          const b = targetMean - 1;
          const c = targetMean + 1;
          const missing = total - (a + b + c);
          return {
            mode: 'free',
            prompt: `The <strong>mean</strong> of 4 numbers is <strong>${targetMean}</strong>. Three of the numbers are <strong>${a}, ${b}, and ${c}</strong>. What is the 4th number?`,
            expected: missing,
            displayAnswer: String(missing),
            hint: `Multiply the mean (${targetMean}) by 4 to find the total sum of all 4 numbers first.`,
            solution: `Total sum = 4 × ${targetMean} = ${total}. The 4th number = ${total} − (${a} + ${b} + ${c}) = ${total} − ${a + b + c} = ${missing}.`
          };
        }

        if (stat === 'median_even') {
          const base = shuffle([2, 4, 5, 7, 8, 10, 11, 13, 14, 16, 18]).slice(0, 6);
          const sorted = [...base].sort((x, y) => x - y);
          const med = (sorted[2] + sorted[3]) / 2;
          return {
            mode: 'free',
            prompt: `Find the <strong>median</strong> of these 6 numbers: <strong>${base.join(', ')}</strong>`,
            expected: med,
            displayAnswer: String(med),
            hint: 'Put the 6 numbers in order from smallest to largest, then find the midpoint between the 3rd and 4th numbers.',
            solution: `Ordered list: ${sorted.join(', ')}. The two middle numbers are ${sorted[2]} and ${sorted[3]}, so the median is (${sorted[2]} + ${sorted[3]}) ÷ 2 = ${med}.`
          };
        }

        if (stat === 'median_odd') {
          const base = shuffle([2, 4, 6, 8, 10, 12, 14, 15, 18, 21]).slice(0, 5);
          const sorted = [...base].sort((x, y) => x - y);
          const med = sorted[2];
          return {
            mode: 'free',
            prompt: `Find the <strong>median</strong> of these 5 numbers: <strong>${base.join(', ')}</strong>`,
            expected: med,
            displayAnswer: String(med),
            hint: 'Put the numbers in order from smallest to largest first, then pick the middle number.',
            solution: `Ordered list: ${sorted.join(', ')}. The middle value is ${med}.`
          };
        }

        if (stat === 'mode') {
          const m = randInt(3, 14);
          const others = shuffle([2, 4, 6, 8, 10, 12, 15, 17].filter(n => n !== m)).slice(0, 4);
          const nums = shuffle([m, m, ...others]);
          return {
            mode: 'free',
            prompt: `What is the <strong>mode</strong> of this list: <strong>${nums.join(', ')}</strong>?`,
            expected: m,
            displayAnswer: String(m),
            hint: 'The mode is the value that appears most frequently.',
            solution: `${m} appears twice while all other numbers appear once, so the mode is ${m}.`
          };
        }

        const nums = shuffle([3, 5, 7, 9, 11, 14, 17, 19, 22, 25]).slice(0, 5);
        const minV = Math.min(...nums);
        const maxV = Math.max(...nums);
        const ans = maxV - minV;
        return {
          mode: 'free',
          prompt: `Calculate the <strong>range</strong> of these numbers: <strong>${nums.join(', ')}</strong>`,
          expected: ans,
          displayAnswer: String(ans),
          hint: 'Range = largest value − smallest value.',
          solution: `Largest = ${maxV}, smallest = ${minV}. Range = ${maxV} − ${minV} = ${ans}.`
        };
      }
    }
  ];

  const TAGGED_PRACTICAL = PRACTICAL_QUESTS.map(q => ({
    ...q,
    tier: 'practical',
    isPractical: true
  }));

  if (typeof window.registerBankQuests === 'function') {
    window.registerBankQuests(TAGGED_PRACTICAL);
  } else {
    TAGGED_PRACTICAL.forEach(q => {
      window.MASTER_QUESTION_BANK[q.id] = q;
    });
  }

  if (typeof window.registerQuests === 'function') {
    window.registerQuests(TAGGED_PRACTICAL);
  } else {
    window.MASTER_QUEST_BANK = window.MASTER_QUEST_BANK || [];
    TAGGED_PRACTICAL.forEach(q => {
      if (!window.MASTER_QUEST_BANK.some(existing => existing.id === q.id)) {
        window.MASTER_QUEST_BANK.push(q);
      }
    });
  }
})();