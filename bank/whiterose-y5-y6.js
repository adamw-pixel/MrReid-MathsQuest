// =========================================================================
// bank/whiterose-y5-y6.js — Complete White Rose Year 5 & Year 6 Objectives
// Covers all Autumn, Spring & Summer content for Year 5 and Year 6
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
    let x = Math.abs(a), y = Math.abs(b);
    while (y !== 0) { const t = y; y = x % y; x = t; }
    return x || 1;
  }
  function simplifyFrac(n, d) {
    const g = gcd(n, d);
    return [n / g, d / g];
  }
  function roundHalfUp(num, dp) {
    const factor = Math.pow(10, dp);
    return Math.round((num + Number.EPSILON) * factor) / factor;
  }
  function fracHtml(n, d) {
    return `<span class="frac"><span>${n}</span><span>${d}</span></span>`;
  }
  function toRoman(num) {
    const map = [
      [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
      [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
      [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
    ];
    let n = num, out = '';
    for (const [val, sym] of map) {
      while (n >= val) { out += sym; n -= val; }
    }
    return out;
  }

  const YEAR5_YEAR6_QUESTS = [
    // =====================================================================
    // YEAR 5 UNIT 1: PLACE VALUE (TO 1,000,000)
    // =====================================================================
    {
      id: 'wr-y5-pv-millions',
      year: 5,
      domain: 'Number',
      unit: 'Unit 1: Place Value (to 1,000,000)',
      topic: 'Place Value to 1,000,000',
      title: 'Numbers to 1,000,000, powers of 10, comparing & rounding',
      syllabus: 'Read, write, partition, compare and order numbers to 1,000,000; powers of 10; round to 10, 100, 1,000, 10,000 or 100,000.',
      generate() {
        const mode = pick(['round1k', 'round10k', 'round100k', 'powers10', 'digitVal', 'compare']);
        if (mode === 'round1k') {
          const n = randInt(125400, 885600);
          const ans = Math.round(n / 1000) * 1000;
          return {
            mode: 'free',
            prompt: `Round <strong>${n.toLocaleString()}</strong> to the nearest <strong>1,000</strong>.`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: 'Look at the hundreds digit: 5 or more rounds up to the next thousand.',
            solution: `${n.toLocaleString()} rounded to the nearest 1,000 is ${ans.toLocaleString()}.`
          };
        }
        if (mode === 'round10k') {
          const n = randInt(125000, 885000);
          const ans = Math.round(n / 10000) * 10000;
          return {
            mode: 'free',
            prompt: `Round <strong>${n.toLocaleString()}</strong> to the nearest <strong>10,000</strong>.`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: 'Look at the thousands digit: 5 or more rounds up to the next ten thousand.',
            solution: `${n.toLocaleString()} rounded to the nearest 10,000 is ${ans.toLocaleString()}.`
          };
        }
        if (mode === 'round100k') {
          const n = randInt(140000, 860000);
          const ans = Math.round(n / 100000) * 100000;
          return {
            mode: 'free',
            prompt: `Round <strong>${n.toLocaleString()}</strong> to the nearest <strong>100,000</strong>.`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: 'Look at the ten-thousands digit: 5 or more rounds up to the next hundred thousand.',
            solution: `${n.toLocaleString()} rounded to the nearest 100,000 is ${ans.toLocaleString()}.`
          };
        }
        if (mode === 'powers10') {
          const base = randInt(24, 89) * 10000 + randInt(1, 9) * 100;
          const step = pick([1000, 10000, 100000]);
          const isAdd = Math.random() < 0.5;
          const ans = isAdd ? base + step : base - step;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${base.toLocaleString()} ${isAdd ? '+' : '−'} ${step.toLocaleString()}</strong>`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: `Add or subtract ${step.toLocaleString()} in the matching place-value column.`,
            solution: `${base.toLocaleString()} ${isAdd ? '+' : '−'} ${step.toLocaleString()} = ${ans.toLocaleString()}.`
          };
        }
        if (mode === 'compare') {
          const base = randInt(4, 8) * 100000;
          const nums = [
            base + 48200,
            base + 42800,
            base + 84200,
            base + 28400
          ];
          const largest = Math.max(...nums);
          const options = shuffle(nums.map(x => x.toLocaleString()));
          return {
            mode: 'mc',
            prompt: 'Which of these numbers is the <strong>largest</strong>?',
            options,
            answerIndex: options.indexOf(largest.toLocaleString()),
            displayAnswer: largest.toLocaleString(),
            hint: 'Compare digits from left to right starting with the hundred-thousands and ten-thousands columns.',
            solution: `Comparing the ten-thousands digits shows <strong>${largest.toLocaleString()}</strong> is largest.`
          };
        }
        const digits = shuffle([2, 3, 4, 5, 6, 7, 8, 9]);
        const num = digits[0] * 100000 + digits[1] * 10000 + digits[2] * 1000 + digits[3] * 100 + digits[4] * 10 + digits[5];
        const ans = digits[1] * 10000;
        return {
          mode: 'free',
          prompt: `In the number <strong>${num.toLocaleString()}</strong>, what is the value of the digit <strong>${digits[1]}</strong>?`,
          expected: [ans, ans.toLocaleString()],
          displayAnswer: ans.toLocaleString(),
          hint: 'Count the columns from the right: ones, tens, hundreds, thousands, ten-thousands, hundred-thousands.',
          solution: `The digit ${digits[1]} is in the ten-thousands column, so its value is ${ans.toLocaleString()}.`
        };
      }
    },

    {
      id: 'wr-y5-roman-1000',
      year: 5,
      domain: 'Number',
      unit: 'Unit 1: Place Value (to 1,000,000)',
      topic: 'Roman Numerals to 1,000',
      title: 'Roman numerals to 1,000 (M) & years',
      syllabus: 'Read and write Roman numerals to 1,000 (M) and recognise years written in Roman numerals.',
      generate() {
        const useYear = Math.random() < 0.3;
        const num = useYear ? randInt(1995, 2026) : randInt(115, 995);
        const rom = toRoman(num);
        if (Math.random() < 0.6) {
          return {
            mode: 'free',
            prompt: `Convert the Roman numeral <strong>${rom}</strong> into a standard number.`,
            expected: num,
            displayAnswer: String(num),
            hint: 'C = 100, D = 500, M = 1,000. Remember CD = 400 and CM = 900.',
            solution: `${rom} = ${num}.`
          };
        }
        return {
          mode: 'free',
          prompt: `Write <strong>${num}</strong> in <strong>Roman numerals</strong>.`,
          expected: [rom, rom.toLowerCase()],
          displayAnswer: rom,
          hint: 'Break into thousands, hundreds, tens, and ones: 400 = CD, 500 = D, 900 = CM, 1,000 = M.',
          solution: `${num} in Roman numerals is ${rom}.`
        };
      }
    },

    // =====================================================================
    // YEAR 5 UNIT 2: ADDITION & SUBTRACTION
    // =====================================================================
    {
      id: 'wr-y5-add-sub-multi',
      year: 5,
      domain: 'Number',
      unit: 'Unit 2: Addition & Subtraction',
      topic: 'Multi-Digit Addition & Subtraction',
      title: 'Add & subtract numbers with more than 4 digits, estimate & inverse',
      syllabus: 'Add and subtract whole numbers with more than 4 digits, estimate by rounding, use inverse operations and solve multi-step problems.',
      generate() {
        const mode = pick(['add', 'sub', 'inverse', 'multiStep']);
        if (mode === 'add') {
          const a = randInt(14500, 48900);
          const b = randInt(12300, 39500);
          const ans = a + b;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a.toLocaleString()} + ${b.toLocaleString()}</strong>`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: 'Align all 5 digits by place value and carry carefully.',
            solution: `${a.toLocaleString()} + ${b.toLocaleString()} = ${ans.toLocaleString()}.`
          };
        }
        if (mode === 'sub') {
          const a = randInt(45000, 89500);
          const b = randInt(12400, 38900);
          const ans = a - b;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a.toLocaleString()} − ${b.toLocaleString()}</strong>`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: 'Use column subtraction, exchanging across columns where needed.',
            solution: `${a.toLocaleString()} − ${b.toLocaleString()} = ${ans.toLocaleString()}.`
          };
        }
        if (mode === 'inverse') {
          const x = randInt(12450, 36850);
          const add = randInt(11350, 24200);
          const total = x + add;
          return {
            mode: 'free',
            prompt: `Use the inverse operation to find the missing number: <strong>? + ${add.toLocaleString()} = ${total.toLocaleString()}</strong>`,
            expected: [x, x.toLocaleString()],
            displayAnswer: x.toLocaleString(),
            hint: `Subtract ${add.toLocaleString()} from ${total.toLocaleString()}.`,
            solution: `${total.toLocaleString()} − ${add.toLocaleString()} = ${x.toLocaleString()}.`
          };
        }
        const start = randInt(25000, 48000);
        const day1 = randInt(8200, 14800);
        const day2 = randInt(6500, 12900);
        const ans = start - day1 - day2;
        return {
          mode: 'free',
          prompt: `A stadium holds <strong>${start.toLocaleString()}</strong> fans. <strong>${day1.toLocaleString()}</strong> tickets sell on Monday and <strong>${day2.toLocaleString()}</strong> sell on Tuesday. How many tickets remain?`,
          expected: [ans, ans.toLocaleString()],
          displayAnswer: ans.toLocaleString(),
          hint: `Add Monday and Tuesday sales (${(day1 + day2).toLocaleString()}), then subtract from ${start.toLocaleString()}.`,
          solution: `${start.toLocaleString()} − (${day1.toLocaleString()} + ${day2.toLocaleString()}) = ${ans.toLocaleString()}.`
        };
      }
    },

    // =====================================================================
    // YEAR 5 UNIT 3: MULTIPLICATION & DIVISION
    // =====================================================================
    {
      id: 'wr-y5-factors-primes-squares',
      year: 5,
      domain: 'Number',
      unit: 'Unit 3: Multiplication & Division',
      topic: 'Multiples, Factors, Primes, Squares & Cubes',
      title: 'Multiples, common factors, primes, square & cube numbers',
      syllabus: 'Identify multiples, common multiples, factors, common factors, prime numbers, square numbers, and cube numbers.',
      generate() {
        const mode = pick(['square', 'cube', 'commonFactor', 'commonMultiple', 'prime']);
        if (mode === 'square') {
          const n = randInt(3, 12);
          return {
            mode: 'free',
            prompt: `Calculate <strong>${n}²</strong> (${n} squared).`,
            expected: n * n,
            displayAnswer: String(n * n),
            hint: `${n}² means ${n} × ${n}.`,
            solution: `${n} × ${n} = ${n * n}.`
          };
        }
        if (mode === 'cube') {
          const n = pick([2, 3, 4, 5, 10]);
          const ans = n * n * n;
          return {
            mode: 'free',
            prompt: `Calculate <strong>${n}³</strong> (${n} cubed).`,
            expected: ans,
            displayAnswer: String(ans),
            hint: `${n}³ means ${n} × ${n} × ${n}.`,
            solution: `${n} × ${n} × ${n} = ${ans}.`
          };
        }
        if (mode === 'commonFactor') {
          const pairs = [
            { a: 12, b: 18, ans: 6 },
            { a: 16, b: 24, ans: 8 },
            { a: 15, b: 25, ans: 5 },
            { a: 20, b: 30, ans: 10 },
            { a: 18, b: 27, ans: 9 },
            { a: 24, b: 36, ans: 12 }
          ];
          const p = pick(pairs);
          return {
            mode: 'free',
            prompt: `What is the <strong>highest common factor</strong> of <strong>${p.a}</strong> and <strong>${p.b}</strong>?`,
            expected: p.ans,
            displayAnswer: String(p.ans),
            hint: `List the factors of ${p.a} and the factors of ${p.b}, then pick the largest number in both lists.`,
            solution: `The highest number that divides into both ${p.a} and ${p.b} is ${p.ans}.`
          };
        }
        if (mode === 'commonMultiple') {
          const pairs = [
            { a: 4, b: 6, ans: 12 },
            { a: 3, b: 5, ans: 15 },
            { a: 6, b: 8, ans: 24 },
            { a: 4, b: 10, ans: 20 },
            { a: 6, b: 9, ans: 18 }
          ];
          const p = pick(pairs);
          return {
            mode: 'free',
            prompt: `What is the <strong>lowest common multiple</strong> of <strong>${p.a}</strong> and <strong>${p.b}</strong>?`,
            expected: p.ans,
            displayAnswer: String(p.ans),
            hint: `List the multiples of ${p.a} and ${p.b} until you find the smallest shared multiple.`,
            solution: `The first multiple shared by ${p.a} and ${p.b} is ${p.ans}.`
          };
        }
        const primes = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53];
        const composites = [9, 12, 14, 15, 18, 21, 22, 24, 25, 27, 33, 35, 39, 45, 49, 51];
        const p = pick(primes);
        const distractors = shuffle(composites).slice(0, 3).map(String);
        const options = shuffle([String(p), ...distractors]);
        return {
          mode: 'mc',
          prompt: 'Which of these is a <strong>prime number</strong>?',
          options,
          answerIndex: options.indexOf(String(p)),
          displayAnswer: String(p),
          hint: 'A prime number has exactly two factors: 1 and itself.',
          solution: `${p} has only two factors (1 and ${p}), so it is prime.`
        };
      }
    },

    {
      id: 'wr-y5-mul-div-written',
      year: 5,
      domain: 'Number',
      unit: 'Unit 3: Multiplication & Division',
      topic: 'Written Multiplication & Short Division',
      title: 'Multiply/divide by 10/100/1000, 4-digit × 2-digit & 4-digit ÷ 1-digit',
      syllabus: 'Multiply and divide whole numbers by 10, 100 and 1,000; multiply up to 4 digits by 1 or 2 digits; divide 4 digits by 1 digit.',
      generate() {
        const mode = pick(['mul1000', 'div1000', '4x2', 'shortDiv4', 'remainder4']);
        if (mode === 'mul1000') {
          const n = randInt(124, 985);
          const mult = pick([10, 100, 1000]);
          const ans = n * mult;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${n} × ${mult.toLocaleString()}</strong>`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: `Move the digits to the left by ${mult === 10 ? 1 : mult === 100 ? 2 : 3} place-value columns.`,
            solution: `${n} × ${mult.toLocaleString()} = ${ans.toLocaleString()}.`
          };
        }
        if (mode === 'div1000') {
          const ans = randInt(24, 385);
          const div = pick([10, 100, 1000]);
          const n = ans * div;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${n.toLocaleString()} ÷ ${div.toLocaleString()}</strong>`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: `Shift the digits ${div === 10 ? 1 : div === 100 ? 2 : 3} columns to the right.`,
            solution: `${n.toLocaleString()} ÷ ${div.toLocaleString()} = ${ans}.`
          };
        }
        if (mode === '4x2') {
          const a = randInt(1124, 2485);
          const b = randInt(13, 26);
          const ans = a * b;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a.toLocaleString()} × ${b}</strong>`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: `Multiply ${a.toLocaleString()} by ${b % 10} and ${a.toLocaleString()} by ${Math.floor(b / 10) * 10}, then add the two rows.`,
            solution: `${a.toLocaleString()} × ${b} = ${ans.toLocaleString()}.`
          };
        }
        if (mode === 'shortDiv4') {
          const d = randInt(3, 8);
          const ans = randInt(345, 985);
          const n = Math.max(1024, d * ans);
          const exactQ = Math.floor(n / d);
          const exactN = exactQ * d;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${exactN.toLocaleString()} ÷ ${d}</strong>`,
            expected: [exactQ, exactQ.toLocaleString()],
            displayAnswer: exactQ.toLocaleString(),
            hint: `Use short division dividing ${exactN.toLocaleString()} by ${d}.`,
            solution: `${exactN.toLocaleString()} ÷ ${d} = ${exactQ.toLocaleString()}.`
          };
        }
        const d = randInt(4, 9);
        const q = randInt(260, 680);
        const r = randInt(1, d - 1);
        const n = d * q + r;
        return {
          mode: 'free',
          prompt: `What is the <strong>remainder</strong> when <strong>${n.toLocaleString()}</strong> is divided by <strong>${d}</strong>?`,
          expected: r,
          displayAnswer: String(r),
          formatHint: 'Enter the remainder only',
          hint: `Use short division on ${n.toLocaleString()} ÷ ${d} and record what is left over.`,
          solution: `${n.toLocaleString()} ÷ ${d} = ${q} remainder ${r}.`
        };
      }
    },

    // =====================================================================
    // YEAR 5 UNIT 4: FRACTIONS, DECIMALS & PERCENTAGES
    // =====================================================================
    {
      id: 'wr-y5-equiv-compare-fractions',
      year: 5,
      domain: 'Number',
      unit: 'Unit 4: Fractions, Decimals & Percentages',
      topic: 'Equivalent Fractions, Mixed Numbers & Comparing',
      title: 'Equivalent fractions, improper/mixed numbers & comparing fractions',
      syllabus: 'Find equivalent fractions of unit and non-unit fractions, convert improper fractions to mixed numbers and vice versa, and compare/order fractions.',
      generate() {
        const mode = pick(['equivUp', 'equivSimplify', 'impToMixed', 'mixedToImp', 'compareFrac']);
        if (mode === 'equivUp') {
          const bases = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8], [5, 8], [7, 10]];
          const [n, d] = pick(bases);
          const k = randInt(3, 8);
          const targetD = d * k;
          const ans = n * k;
          return {
            mode: 'free',
            prompt: `Find the missing numerator in these <strong>equivalent fractions</strong>:<br/>${fracHtml(n, d)} = ${fracHtml('?', targetD)}`,
            expected: ans,
            displayAnswer: String(ans),
            formatHint: 'Enter the missing numerator only',
            hint: `Multiply both numerator and denominator by ${k} because ${d} × ${k} = ${targetD}.`,
            solution: `${n}/${d} = (${n} × ${k})/(${d} × ${k}) = ${ans}/${targetD}.`
          };
        }
        if (mode === 'equivSimplify') {
          const bases = [[2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 7], [5, 8]];
          const [n, d] = pick(bases);
          const k = randInt(3, 6);
          return {
            mode: 'free',
            prompt: `Write ${fracHtml(n * k, d * k)} as an <strong>equivalent fraction in simplest form</strong>.`,
            expected: `${n}/${d}`,
            displayAnswer: `${n}/${d}`,
            formatHint: 'Enter as a fraction, e.g. 3/4',
            hint: `Divide both ${n * k} and ${d * k} by their highest common factor (${k}).`,
            solution: `${n * k} ÷ ${k} = ${n} and ${d * k} ÷ ${k} = ${d}, giving ${n}/${d}.`
          };
        }
        if (mode === 'impToMixed') {
          const d = pick([3, 4, 5, 6, 8]);
          const whole = randInt(2, 5);
          const rem = randInt(1, d - 1);
          const imp = whole * d + rem;
          return {
            mode: 'free',
            prompt: `Convert the improper fraction ${fracHtml(imp, d)} into a <strong>mixed number</strong>.`,
            expected: [`${whole} ${rem}/${d}`, `${whole}${rem}/${d}`],
            displayAnswer: `${whole} ${rem}/${d}`,
            formatHint: 'Write as whole and fraction, e.g. 2 3/4',
            hint: `Divide ${imp} by ${d}: the quotient is the whole number and the remainder stays over ${d}.`,
            solution: `${imp} ÷ ${d} = ${whole} remainder ${rem}, so ${imp}/${d} = ${whole} ${rem}/${d}.`
          };
        }
        if (mode === 'mixedToImp') {
          const whole = randInt(2, 5);
          const d = pick([3, 4, 5, 6]);
          const rem = randInt(1, d - 1);
          const imp = whole * d + rem;
          return {
            mode: 'free',
            prompt: `Convert <strong>${whole}</strong>${fracHtml(rem, d)} into an <strong>improper fraction</strong>.`,
            expected: `${imp}/${d}`,
            displayAnswer: `${imp}/${d}`,
            formatHint: 'Enter as an improper fraction, e.g. 11/4',
            hint: `Multiply ${whole} × ${d}, then add ${rem}.`,
            solution: `(${whole} × ${d}) + ${rem} = ${imp}, giving ${imp}/${d}.`
          };
        }
        const d1 = pick([3, 4, 5, 6]);
        const d2 = d1 * 2;
        const n1 = randInt(1, d1 - 1);
        let n2 = n1 * 2 + pick([-1, 1]);
        if (n2 <= 0) n2 = n1 * 2 + 1;
        if (n2 >= d2) n2 = n1 * 2 - 1;
        const f1 = `${n1}/${d1}`;
        const f2 = `${n2}/${d2}`;
        const larger = n1 * 2 > n2 ? f1 : f2;
        const options = shuffle([f1, f2, 'They are equal']);
        return {
          mode: 'mc',
          prompt: `Which fraction is <strong>larger</strong>: <strong>${f1}</strong> or <strong>${f2}</strong>?`,
          options,
          answerIndex: options.indexOf(larger),
          displayAnswer: larger,
          hint: `Rewrite ${f1} as ${n1 * 2}/${d2} so both fractions share denominator ${d2}.`,
          solution: `${f1} = ${n1 * 2}/${d2}, so <strong>${larger}</strong> is larger.`
        };
      }
    },

    {
      id: 'wr-y5-fractions-ab',
      year: 5,
      domain: 'Number',
      unit: 'Unit 4: Fractions, Decimals & Percentages',
      topic: 'Add/Subtract Fractions, Multiply by Integers & Fractions of Amounts',
      title: 'Add/subtract related fractions & mixed numbers, multiply & fractions of amounts',
      syllabus: 'Add/subtract fractions with related denominators and mixed numbers, multiply fractions/mixed numbers by integers, and find fractions of amounts.',
      generate() {
        const mode = pick(['addRelated', 'subRelated', 'mulInt', 'fracAmount', 'addSubMixed']);
        if (mode === 'addRelated') {
          const d1 = pick([3, 4, 5, 6]);
          const mult = pick([2, 3]);
          const d2 = d1 * mult;
          const n1 = randInt(1, d1 - 1);
          const n2 = randInt(1, mult - 1);
          const top = n1 * mult + n2;
          const [sn, sd] = simplifyFrac(top, d2);
          const exp = [`${top}/${d2}`, `${sn}/${sd}`];
          if (top > d2) {
            const w = Math.floor(sn / sd), r = sn % sd;
            exp.push(`${w} ${r}/${sd}`, `${w}${r}/${sd}`);
          }
          return {
            mode: 'free',
            prompt: `Calculate: ${fracHtml(n1, d1)} + ${fracHtml(n2, d2)}`,
            expected: exp,
            displayAnswer: `${sn}/${sd}`,
            formatHint: 'Enter as a fraction, e.g. 5/6',
            hint: `Convert ${n1}/${d1} to ${n1 * mult}/${d2} so both fractions share denominator ${d2}.`,
            solution: `${n1 * mult}/${d2} + ${n2}/${d2} = ${top}/${d2}${top !== sn ? ` = ${sn}/${sd}` : ''}.`
          };
        }
        if (mode === 'subRelated') {
          const d1 = pick([3, 4, 5, 6]);
          const mult = pick([2, 3]);
          const d2 = d1 * mult;
          const n1 = randInt(2, d1 - 1);
          const n2 = randInt(1, mult);
          const top = n1 * mult - n2;
          const [sn, sd] = simplifyFrac(top, d2);
          return {
            mode: 'free',
            prompt: `Calculate: ${fracHtml(n1, d1)} − ${fracHtml(n2, d2)}`,
            expected: [`${top}/${d2}`, `${sn}/${sd}`],
            displayAnswer: `${sn}/${sd}`,
            formatHint: 'Enter as a fraction, e.g. 3/8',
            hint: `Rewrite ${n1}/${d1} as ${n1 * mult}/${d2} first.`,
            solution: `${n1 * mult}/${d2} − ${n2}/${d2} = ${top}/${d2}${top !== sn ? ` = ${sn}/${sd}` : ''}.`
          };
        }
        if (mode === 'mulInt') {
          const d = pick([5, 7, 8, 9, 10]);
          const n = pick([2, 3]);
          const k = randInt(2, 4);
          const top = n * k;
          const [sn, sd] = simplifyFrac(top, d);
          const exp = [`${top}/${d}`, `${sn}/${sd}`];
          let disp = `${sn}/${sd}`;
          if (sn > sd) {
            const w = Math.floor(sn / sd), r = sn % sd;
            exp.push(`${w} ${r}/${sd}`, `${w}${r}/${sd}`);
            disp = `${w} ${r}/${sd} (or ${sn}/${sd})`;
          }
          return {
            mode: 'free',
            prompt: `Calculate: ${fracHtml(n, d)} × <strong>${k}</strong>`,
            expected: exp,
            displayAnswer: disp,
            formatHint: 'Enter as a fraction or mixed number, e.g. 6/5 or 1 1/5',
            hint: `Multiply the numerator (${n}) by ${k} and keep the denominator (${d}).`,
            solution: `(${n} × ${k})/${d} = ${top}/${d}${sn > sd ? ` = ${Math.floor(sn / sd)} ${sn % sd}/${sd}` : ''}.`
          };
        }
        if (mode === 'fracAmount') {
          const d = pick([4, 5, 6, 8, 10]);
          const n = randInt(2, d - 1);
          const total = d * randInt(6, 15);
          const ans = (total / d) * n;
          return {
            mode: 'free',
            prompt: `Find ${fracHtml(n, d)} of <strong>${total}</strong>.`,
            expected: ans,
            displayAnswer: String(ans),
            hint: `Divide ${total} by ${d} (${total / d}), then multiply by ${n}.`,
            solution: `(${total} ÷ ${d}) × ${n} = ${total / d} × ${n} = ${ans}.`
          };
        }
        const whole = randInt(1, 3);
        const d = pick([4, 5, 6]);
        const isAdd = Math.random() < 0.5;
        if (isAdd) {
          const n1 = d - 1, n2 = 2;
          const totalTop = n1 + n2;
          const newWhole = whole + Math.floor(totalTop / d);
          const rem = totalTop % d;
          const [sn, sd] = simplifyFrac(rem, d);
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${whole}</strong>${fracHtml(n1, d)} + ${fracHtml(n2, d)}`,
            expected: [`${newWhole} ${rem}/${d}`, `${newWhole} ${sn}/${sd}`, `${newWhole * d + rem}/${d}`, `${newWhole * sd + sn}/${sd}`],
            displayAnswer: `${newWhole} ${sn}/${sd}`,
            formatHint: 'Write as a mixed number, e.g. 2 1/4',
            hint: `Add the fractions ${n1}/${d} + ${n2}/${d} = ${totalTop}/${d} = 1 ${rem}/${d}, then add ${whole}.`,
            solution: `${whole} + ${totalTop}/${d} = ${newWhole} ${sn}/${sd}.`
          };
        }
        const n1 = d - 1, n2 = 1;
        const rem = n1 - n2;
        const [sn, sd] = simplifyFrac(rem, d);
        return {
          mode: 'free',
          prompt: `Calculate: <strong>${whole}</strong>${fracHtml(n1, d)} − ${fracHtml(n2, d)}`,
          expected: [`${whole} ${rem}/${d}`, `${whole} ${sn}/${sd}`, `${whole * d + rem}/${d}`, `${whole * sd + sn}/${sd}`],
          displayAnswer: `${whole} ${sn}/${sd}`,
          formatHint: 'Write as a mixed number, e.g. 2 1/2',
          hint: `Keep the whole number ${whole} and subtract ${n1}/${d} − ${n2}/${d}.`,
          solution: `${whole} + (${n1}/${d} − ${n2}/${d}) = ${whole} ${sn}/${sd}.`
        };
      }
    },

    {
      id: 'wr-y5-decimals-place-rounding',
      year: 5,
      domain: 'Number',
      unit: 'Unit 4: Fractions, Decimals & Percentages',
      topic: 'Decimals to 3 d.p., Rounding & ×/÷ 10, 100, 1,000',
      title: 'Thousandths (3 d.p.), rounding decimals & multiply/divide by 10, 100, 1,000',
      syllabus: 'Read and write decimals up to 3 decimal places, round decimals to the nearest whole number or 1 d.p., and multiply/divide decimals by 10, 100 and 1,000.',
      generate() {
        const mode = pick(['thousandths', 'roundWhole', 'round1dp', 'mulDec100', 'divDec100']);
        if (mode === 'thousandths') {
          const n = pick([7, 19, 45, 125, 308, 650]);
          const ans = roundHalfUp(n / 1000, 3);
          return {
            mode: 'free',
            prompt: `Write ${fracHtml(n, 1000)} as a <strong>decimal</strong>.`,
            expected: [ans, (n / 1000).toFixed(3)],
            displayAnswer: String(ans),
            hint: 'Thousandths occupy the 3rd column after the decimal point.',
            solution: `${n}/1,000 = ${ans}.`
          };
        }
        if (mode === 'roundWhole') {
          const n = roundHalfUp(randInt(31, 189) / 10, 1);
          const ans = Math.round(n);
          return {
            mode: 'free',
            prompt: `Round <strong>${n.toFixed(1)}</strong> to the nearest <strong>whole number</strong>.`,
            expected: ans,
            displayAnswer: String(ans),
            hint: 'Look at the tenths digit: 5 or more rounds up.',
            solution: `${n.toFixed(1)} rounded to the nearest whole number is ${ans}.`
          };
        }
        if (mode === 'round1dp') {
          const n = roundHalfUp(randInt(214, 986) / 100, 2);
          const ans = roundHalfUp(n, 1);
          return {
            mode: 'free',
            prompt: `Round <strong>${n.toFixed(2)}</strong> to <strong>1 decimal place</strong>.`,
            expected: [ans, ans.toFixed(1)],
            displayAnswer: ans.toFixed(1),
            hint: 'Look at the hundredths (2nd decimal) digit to decide whether to round up or down.',
            solution: `${n.toFixed(2)} rounded to 1 d.p. is ${ans.toFixed(1)}.`
          };
        }
        if (mode === 'mulDec100') {
          const n = roundHalfUp(randInt(14, 89) / 10, 1);
          const mult = pick([10, 100, 1000]);
          const ans = roundHalfUp(n * mult, 2);
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${n} × ${mult.toLocaleString()}</strong>`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: `Move the digits ${mult === 10 ? 1 : mult === 100 ? 2 : 3} place-value columns to the left.`,
            solution: `${n} × ${mult.toLocaleString()} = ${ans.toLocaleString()}.`
          };
        }
        const n = roundHalfUp(randInt(14, 95) / 10, 1);
        const div = pick([10, 100]);
        const ans = roundHalfUp(n / div, 3);
        return {
          mode: 'free',
          prompt: `Calculate: <strong>${n} ÷ ${div}</strong>`,
          expected: [ans, String(ans)],
          displayAnswer: String(ans),
          hint: `Move the digits ${div === 10 ? 1 : 2} place-value column${div === 10 ? '' : 's'} to the right.`,
          solution: `${n} ÷ ${div} = ${ans}.`
        };
      }
    },

    {
      id: 'wr-y5-dec-pct',
      year: 5,
      domain: 'Number',
      unit: 'Unit 4: Fractions, Decimals & Percentages',
      topic: 'Add/Subtract Decimals, FDP Equivalence & Percentages of Amounts',
      title: 'Add/subtract decimals, complements to 1, FDP equivalence & % of amounts',
      syllabus: 'Add and subtract decimals, find complements to 1, convert between fractions, decimals and percentages, and find simple percentages of amounts.',
      generate() {
        const mode = pick(['comp1', 'pctToDec', 'pctToFrac', 'pctOfAmt', 'decAdd', 'decSub']);
        if (mode === 'comp1') {
          const a = roundHalfUp(randInt(15, 85) / 100, 2);
          const ans = roundHalfUp(1 - a, 2);
          return {
            mode: 'free',
            prompt: `Find the complement to 1: <strong>${a.toFixed(2)} + ? = 1</strong>`,
            expected: [ans, ans.toFixed(2)],
            displayAnswer: ans.toFixed(2),
            hint: 'Think of 1 as 100 hundredths (1.00) and subtract.',
            solution: `1.00 − ${a.toFixed(2)} = ${ans.toFixed(2)}.`
          };
        }
        if (mode === 'pctToDec') {
          const pct = pick([10, 20, 25, 35, 50, 75, 80]);
          const dec = pct / 100;
          return {
            mode: 'free',
            prompt: `Write <strong>${pct}%</strong> as a <strong>decimal</strong>.`,
            expected: [dec, dec.toFixed(2)],
            displayAnswer: String(dec),
            hint: 'Percent means out of 100 — divide by 100.',
            solution: `${pct}% = ${pct}/100 = ${dec}.`
          };
        }
        if (mode === 'pctToFrac') {
          const items = [[50, '1/2'], [25, '1/4'], [75, '3/4'], [20, '1/5'], [10, '1/10'], [40, '2/5'], [60, '3/5']];
          const [pct, frac] = pick(items);
          return {
            mode: 'free',
            prompt: `Write <strong>${pct}%</strong> as a fraction in its <strong>simplest form</strong>.`,
            expected: frac,
            displayAnswer: frac,
            formatHint: 'Enter a simplified fraction, e.g. 1/4',
            hint: `Write ${pct}/100 first, then simplify.`,
            solution: `${pct}% = ${pct}/100 = ${frac}.`
          };
        }
        if (mode === 'pctOfAmt') {
          const pct = pick([10, 20, 25, 50, 75]);
          const base = pick([80, 120, 200, 300, 400]);
          const ans = (pct * base) / 100;
          return {
            mode: 'free',
            prompt: `Calculate <strong>${pct}%</strong> of <strong>${base}</strong>.`,
            expected: ans,
            displayAnswer: String(ans),
            hint: pct === 50 ? 'Divide by 2.' : pct === 25 ? 'Divide by 4.' : pct === 10 ? 'Divide by 10.' : `Use 10% = ${base / 10} or 25% = ${base / 4}.`,
            solution: `${pct}% of ${base} = ${ans}.`
          };
        }
        if (mode === 'decSub') {
          const a = roundHalfUp(randInt(45, 95) / 10, 1);
          const b = roundHalfUp(randInt(115, 365) / 100, 2);
          const ans = roundHalfUp(a - b, 2);
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a.toFixed(1)} − ${b.toFixed(2)}</strong>`,
            expected: [ans, ans.toFixed(2)],
            displayAnswer: ans.toFixed(2),
            hint: `Write ${a.toFixed(1)} as ${a.toFixed(2)} so both numbers have 2 decimal places.`,
            solution: `${a.toFixed(2)} − ${b.toFixed(2)} = ${ans.toFixed(2)}.`
          };
        }
        const a = roundHalfUp(randInt(12, 48) / 10, 1);
        const b = roundHalfUp(randInt(115, 385) / 100, 2);
        const ans = roundHalfUp(a + b, 2);
        return {
          mode: 'free',
          prompt: `Calculate: <strong>${a} + ${b}</strong>`,
          expected: [ans, ans.toFixed(2)],
          displayAnswer: String(ans),
          hint: 'Line up the decimal points before adding.',
          solution: `${a.toFixed(2)} + ${b.toFixed(2)} = ${ans}.`
        };
      }
    },

    // =====================================================================
    // YEAR 5 UNIT 5: PERIMETER, AREA, CONVERTING UNITS & VOLUME
    // =====================================================================
    {
      id: 'wr-y5-perim-area-vol',
      year: 5,
      domain: 'Shape',
      unit: 'Unit 5: Perimeter, Area, Converting Units & Volume',
      topic: 'Perimeter, Compound Area & Volume',
      title: 'Perimeter of polygons/rectilinear shapes, compound area & volume',
      syllabus: 'Calculate perimeter of regular polygons & rectilinear shapes, area of rectangles & compound shapes, and estimate volume.',
      generate() {
        const mode = pick(['compoundArea', 'rectilinearPerim', 'regPolygonPerim', 'cubeVolume']);
        if (mode === 'compoundArea') {
          const a1 = randInt(4, 8), b1 = randInt(3, 6);
          const a2 = randInt(3, 6), b2 = randInt(2, 5);
          const ans = a1 * b1 + a2 * b2;
          return {
            mode: 'free',
            prompt: `An L-shaped compound shape is split into two rectangles: one measuring <strong>${a1} cm by ${b1} cm</strong>, and the other measuring <strong>${a2} cm by ${b2} cm</strong>. What is the <strong>total area</strong> (in cm²)?`,
            expected: [ans, `${ans} cm²`],
            displayAnswer: `${ans} cm²`,
            formatHint: 'Enter the number only',
            hint: 'Find the area of each rectangle separately and add them together.',
            solution: `(${a1} × ${b1}) + (${a2} × ${b2}) = ${a1 * b1} + ${a2 * b2} = ${ans} cm².`
          };
        }
        if (mode === 'rectilinearPerim') {
          const w = randInt(7, 14);
          const h = randInt(5, 11);
          const ans = 2 * (w + h);
          return {
            mode: 'free',
            prompt: `A rectilinear L-shape fits inside a bounding rectangle of width <strong>${w} cm</strong> and height <strong>${h} cm</strong> with no inward caves. What is its <strong>perimeter</strong> (in cm)?`,
            expected: [ans, `${ans} cm`],
            displayAnswer: `${ans} cm`,
            formatHint: 'Enter the number only',
            hint: 'The horizontal steps add up to the full width, and the vertical steps add up to the full height.',
            solution: `Perimeter = 2 × (${w} + ${h}) = ${ans} cm.`
          };
        }
        if (mode === 'regPolygonPerim') {
          const poly = pick([
            { name: 'regular pentagon', sides: 5 },
            { name: 'regular hexagon', sides: 6 },
            { name: 'regular octagon', sides: 8 }
          ]);
          const side = randInt(4, 13);
          const ans = poly.sides * side;
          return {
            mode: 'free',
            prompt: `Each side of a <strong>${poly.name}</strong> measures <strong>${side} cm</strong>. What is its <strong>perimeter</strong> (in cm)?`,
            expected: [ans, `${ans} cm`],
            displayAnswer: `${ans} cm`,
            formatHint: 'Enter the number only',
            hint: `A ${poly.name} has ${poly.sides} equal sides.`,
            solution: `${poly.sides} × ${side} cm = ${ans} cm.`
          };
        }
        const l = randInt(3, 6), w = randInt(2, 4), h = randInt(2, 4);
        const ans = l * w * h;
        return {
          mode: 'free',
          prompt: `A cuboid is built from 1 cm³ cubes: <strong>${l} cubes long</strong>, <strong>${w} cubes wide</strong>, and <strong>${h} layers high</strong>. What is its <strong>volume</strong> (in cm³)?`,
          expected: [ans, `${ans} cm³`],
          displayAnswer: `${ans} cm³`,
          formatHint: 'Enter the number only',
          hint: 'Count the cubes in one layer (length × width), then multiply by the number of layers.',
          solution: `Volume = ${l} × ${w} × ${h} = ${ans} cm³.`
        };
      }
    },

    {
      id: 'wr-y5-converting-units-time',
      year: 5,
      domain: 'Shape',
      unit: 'Unit 5: Perimeter, Area, Converting Units & Volume',
      topic: 'Converting Metric, Imperial & Time Units',
      title: 'Convert metric units (kg/g, km/m, l/ml), imperial units & time',
      syllabus: 'Convert between different units of metric measure, understand approximate imperial equivalences (1 inch ≈ 2.5 cm, 1 kg ≈ 2.2 lbs), and convert units of time.',
      generate() {
        const mode = pick(['metric', 'imperial', 'timeConv']);
        if (mode === 'metric') {
          const sub = randInt(1, 4);
          if (sub === 1) {
            const km = roundHalfUp(randInt(15, 85) / 10, 1);
            const m = Math.round(km * 1000);
            return {
              mode: 'free',
              prompt: `Convert <strong>${km} km</strong> into <strong>metres</strong>.`,
              expected: [m, m.toLocaleString(), `${m} m`, `${m.toLocaleString()} m`],
              displayAnswer: `${m.toLocaleString()} m`,
              formatHint: 'Enter the number only',
              hint: '1 km = 1,000 m.',
              solution: `${km} × 1,000 = ${m.toLocaleString()} m.`
            };
          }
          if (sub === 2) {
            const kg = roundHalfUp(randInt(125, 675) / 100, 2);
            const g = Math.round(kg * 1000);
            return {
              mode: 'free',
              prompt: `Convert <strong>${g.toLocaleString()} g</strong> into <strong>kilograms</strong>.`,
              expected: [kg, `${kg} kg`],
              displayAnswer: `${kg} kg`,
              formatHint: 'Enter the number only',
              hint: '1,000 g = 1 kg.',
              solution: `${g.toLocaleString()} ÷ 1,000 = ${kg} kg.`
            };
          }
          if (sub === 3) {
            const l = roundHalfUp(randInt(15, 75) / 10, 1);
            const ml = Math.round(l * 1000);
            return {
              mode: 'free',
              prompt: `Convert <strong>${l} litres</strong> into <strong>millilitres</strong>.`,
              expected: [ml, ml.toLocaleString(), `${ml} ml`, `${ml.toLocaleString()} ml`],
              displayAnswer: `${ml.toLocaleString()} ml`,
              formatHint: 'Enter the number only',
              hint: '1 litre = 1,000 ml.',
              solution: `${l} × 1,000 = ${ml.toLocaleString()} ml.`
            };
          }
          const cm = randInt(25, 95);
          const mm = cm * 10;
          return {
            mode: 'free',
            prompt: `Convert <strong>${cm} cm</strong> into <strong>millimetres</strong>.`,
            expected: [mm, `${mm} mm`],
            displayAnswer: `${mm} mm`,
            formatHint: 'Enter the number only',
            hint: '1 cm = 10 mm.',
            solution: `${cm} × 10 = ${mm} mm.`
          };
        }
        if (mode === 'imperial') {
          if (Math.random() < 0.5) {
            const inches = pick([4, 6, 8, 10, 12, 14]);
            const cm = roundHalfUp(inches * 2.5, 1);
            return {
              mode: 'free',
              prompt: `Using <strong>1 inch ≈ 2.5 cm</strong>, approximately how many centimetres is <strong>${inches} inches</strong>?`,
              expected: [cm, `${cm} cm`],
              displayAnswer: `${cm} cm`,
              formatHint: 'Enter the number only',
              hint: `Multiply ${inches} × 2.5.`,
              solution: `${inches} × 2.5 = ${cm} cm.`
            };
          }
          const kg = pick([2, 3, 4, 5, 10]);
          const lbs = roundHalfUp(kg * 2.2, 1);
          return {
            mode: 'free',
            prompt: `Using <strong>1 kg ≈ 2.2 lbs</strong>, approximately how many pounds (lbs) is <strong>${kg} kg</strong>?`,
            expected: [lbs, `${lbs} lbs`],
            displayAnswer: `${lbs} lbs`,
            formatHint: 'Enter the number only',
            hint: `Multiply ${kg} × 2.2.`,
            solution: `${kg} × 2.2 = ${lbs} lbs.`
          };
        }
        const hrs = randInt(2, 5);
        const extraMins = pick([15, 20, 30, 45]);
        const ans = hrs * 60 + extraMins;
        return {
          mode: 'free',
          prompt: `Convert <strong>${hrs} hours and ${extraMins} minutes</strong> into <strong>minutes</strong>.`,
          expected: ans,
          displayAnswer: `${ans} minutes`,
          formatHint: 'Enter the number of minutes only',
          hint: `1 hour = 60 minutes. Multiply ${hrs} × 60, then add ${extraMins}.`,
          solution: `(${hrs} × 60) + ${extraMins} = ${hrs * 60} + ${extraMins} = ${ans} minutes.`
        };
      }
    },

    // =====================================================================
    // YEAR 5 UNIT 6: ANGLES, SHAPE & POSITION
    // =====================================================================
    {
      id: 'wr-y5-angles-pos',
      year: 5,
      domain: 'Shape',
      unit: 'Unit 6: Angles, Shape & Position',
      topic: 'Angles on a Line, Around a Point & Translations',
      title: 'Angles on a straight line, around a point, reflex angles & translations',
      syllabus: 'Classify acute, obtuse and reflex angles; calculate missing angles on a straight line (180°), around a point (360°) & right angles (90°); translate coordinates.',
      generate() {
        const mode = pick(['straightLine', 'aroundPoint', 'rightAngle', 'reflexClassify', 'translate']);
        if (mode === 'straightLine') {
          const a = randInt(35, 145);
          const ans = 180 - a;
          return {
            mode: 'free',
            prompt: `Two angles lie on a <strong>straight line</strong>. One angle is <strong>${a}°</strong>. What is the size of the other angle (in degrees)?`,
            expected: [ans, `${ans}°`],
            displayAnswer: `${ans}°`,
            formatHint: 'Enter the number only',
            hint: 'Angles on a straight line add up to 180°.',
            solution: `180° − ${a}° = ${ans}°.`
          };
        }
        if (mode === 'aroundPoint') {
          const a = randInt(80, 150);
          const b = randInt(70, 140);
          const ans = 360 - a - b;
          return {
            mode: 'free',
            prompt: `Three angles meet <strong>around a point</strong>. Two of them are <strong>${a}°</strong> and <strong>${b}°</strong>. Find the third angle (in degrees).`,
            expected: [ans, `${ans}°`],
            displayAnswer: `${ans}°`,
            formatHint: 'Enter the number only',
            hint: 'Angles around a full turn (point) add up to 360°.',
            solution: `360° − (${a}° + ${b}°) = ${ans}°.`
          };
        }
        if (mode === 'rightAngle') {
          const a = randInt(22, 68);
          const ans = 90 - a;
          return {
            mode: 'free',
            prompt: `Two angles together form a <strong>right angle (90°)</strong>. One angle is <strong>${a}°</strong>. What is the other angle (in degrees)?`,
            expected: [ans, `${ans}°`],
            displayAnswer: `${ans}°`,
            formatHint: 'Enter the number only',
            hint: 'A right angle equals 90°.',
            solution: `90° − ${a}° = ${ans}°.`
          };
        }
        if (mode === 'reflexClassify') {
          const deg = randInt(195, 335);
          const options = ['Acute', 'Obtuse', 'Reflex', 'Right angle'];
          return {
            mode: 'mc',
            prompt: `An angle measures <strong>${deg}°</strong>. What type of angle is it?`,
            options,
            answerIndex: options.indexOf('Reflex'),
            displayAnswer: 'Reflex',
            hint: 'A reflex angle is greater than 180° and less than 360°.',
            solution: `Since ${deg}° is between 180° and 360°, it is a <strong>reflex</strong> angle.`
          };
        }
        const x = randInt(1, 5), y = randInt(1, 5);
        const dx = randInt(2, 4), dy = randInt(1, 4);
        return {
          mode: 'free',
          prompt: `A point at <strong>(${x}, ${y})</strong> is translated <strong>${dx} units right</strong> and <strong>${dy} units up</strong>. What are its new coordinates?`,
          expected: [`(${x + dx},${y + dy})`, `(${x + dx}, ${y + dy})`, `${x + dx},${y + dy}`, `${x + dx}, ${y + dy}`],
          displayAnswer: `(${x + dx}, ${y + dy})`,
          formatHint: 'Write as (x, y)',
          hint: 'Add the right movement to x and the up movement to y.',
          solution: `(${x} + ${dx}, ${y} + ${dy}) = (${x + dx}, ${y + dy}).`
        };
      }
    },

    {
      id: 'wr-y5-polygons-3d-reflection',
      year: 5,
      domain: 'Shape',
      unit: 'Unit 6: Angles, Shape & Position',
      topic: 'Polygons, 3-D Shapes & Reflection',
      title: 'Regular/irregular polygons, 3-D shapes & reflection in the first quadrant',
      syllabus: 'Distinguish between regular and irregular polygons, identify faces/edges/vertices of 3-D shapes, and reflect coordinates in horizontal/vertical mirror lines.',
      generate() {
        const mode = pick(['reflectVert', 'reflectHoriz', 'polygonProp', 'shape3d']);
        if (mode === 'reflectVert') {
          const mirrorX = pick([5, 6]);
          const x = randInt(1, mirrorX - 1);
          const y = randInt(2, 8);
          const ansX = mirrorX + (mirrorX - x);
          return {
            mode: 'free',
            prompt: `Point A is at <strong>(${x}, ${y})</strong>. It is reflected across the vertical mirror line <strong>x = ${mirrorX}</strong>. What are the coordinates of the reflected point?`,
            expected: [`(${ansX},${y})`, `(${ansX}, ${y})`, `${ansX},${y}`, `${ansX}, ${y}`],
            displayAnswer: `(${ansX}, ${y})`,
            formatHint: 'Write as (x, y)',
            hint: `Point A is ${mirrorX - x} units to the left of x = ${mirrorX}, so its reflection is ${mirrorX - x} units to the right of x = ${mirrorX}.`,
            solution: `x = ${mirrorX} + ${mirrorX - x} = ${ansX}, while y stays ${y} → (${ansX}, ${y}).`
          };
        }
        if (mode === 'reflectHoriz') {
          const mirrorY = pick([5, 6]);
          const x = randInt(2, 8);
          const y = randInt(1, mirrorY - 1);
          const ansY = mirrorY + (mirrorY - y);
          return {
            mode: 'free',
            prompt: `Point B is at <strong>(${x}, ${y})</strong>. It is reflected across the horizontal mirror line <strong>y = ${mirrorY}</strong>. What are the coordinates of the reflected point?`,
            expected: [`(${x},${ansY})`, `(${x}, ${ansY})`, `${x},${ansY}`, `${x}, ${ansY}`],
            displayAnswer: `(${x}, ${ansY})`,
            formatHint: 'Write as (x, y)',
            hint: `Point B is ${mirrorY - y} units below y = ${mirrorY}, so its reflection is ${mirrorY - y} units above y = ${mirrorY}.`,
            solution: `x stays ${x}, while y = ${mirrorY} + ${mirrorY - y} = ${ansY} → (${x}, ${ansY}).`
          };
        }
        if (mode === 'polygonProp') {
          const questions = [
            {
              q: 'What makes a polygon a <strong>regular polygon</strong>?',
              ans: 'All its sides are equal in length AND all its interior angles are equal',
              opts: [
                'All its sides are equal in length AND all its interior angles are equal',
                'It has at least one right angle',
                'Its sides are equal in length, even if its angles are different',
                'It has 4 or more sides'
              ],
              h: 'Think of a square vs a rhombus: a rhombus has equal sides, but only a square is regular.',
              s: 'A regular polygon must have both equal sides and equal interior angles.'
            },
            {
              q: 'Which of these quadrilaterals has 4 equal sides, <strong>but is NOT a regular polygon</strong>?',
              ans: 'A rhombus (without right angles)',
              opts: [
                'A square',
                'A rhombus (without right angles)',
                'An equilateral triangle',
                'A regular pentagon'
              ],
              h: 'A regular polygon needs equal sides AND equal angles.',
              s: 'A non-square rhombus has 4 equal sides, but two acute and two obtuse angles, so it is irregular.'
            }
          ];
          const item = pick(questions);
          const opts = shuffle(item.opts);
          return {
            mode: 'mc',
            prompt: item.q,
            options: opts,
            answerIndex: opts.indexOf(item.ans),
            displayAnswer: item.ans,
            hint: item.h,
            solution: item.s
          };
        }
        const shapes = [
          { name: 'Hexagonal prism', faces: 8, edges: 18, vertices: 12 },
          { name: 'Pentagonal prism', faces: 7, edges: 15, vertices: 10 },
          { name: 'Square-based pyramid', faces: 5, edges: 8, vertices: 5 },
          { name: 'Triangular prism', faces: 5, edges: 9, vertices: 6 },
          { name: 'Cube', faces: 6, edges: 12, vertices: 8 },
          { name: 'Octahedron', faces: 8, edges: 12, vertices: 6 }
        ];
        const s = pick(shapes);
        const prop = pick(['edges', 'faces', 'vertices']);
        return {
          mode: 'free',
          prompt: `How many <strong>${prop}</strong> does a <strong>${s.name.toLowerCase()}</strong> have?`,
          expected: s[prop],
          displayAnswer: String(s[prop]),
          hint: `Use Euler’s rule: Faces + Vertices − 2 = Edges.`,
          solution: `A ${s.name.toLowerCase()} has ${s.faces} faces, ${s.edges} edges, and ${s.vertices} vertices.`
        };
      }
    },

    // =====================================================================
    // YEAR 5 UNIT 7: STATISTICS & NEGATIVE NUMBERS
    // =====================================================================
    {
      id: 'wr-y5-stats-units-neg',
      year: 5,
      domain: 'Data',
      unit: 'Unit 7: Statistics & Negative Numbers',
      topic: 'Timetables, Two-Way Tables & Negative Numbers',
      title: 'Two-way tables, timetables & counting through zero with negative numbers',
      syllabus: 'Interpret two-way tables & timetables, and count forwards and backwards with positive and negative whole numbers through zero.',
      generate() {
        const mode = pick(['timetable', 'twoWayTotal', 'twoWayMissing', 'negCount', 'negSteps', 'negCompare']);
        if (mode === 'timetable') {
          const startMin = pick([15, 20, 25, 35, 40]);
          const dur = pick([35, 45, 50, 55]);
          const totalMin = startMin + dur;
          const endHr = 9 + Math.floor(totalMin / 60);
          const endMin = String(totalMin % 60).padStart(2, '0');
          const ans = `${endHr}:${endMin}`;
          return {
            mode: 'free',
            prompt: `A bus leaves at <strong>09:${startMin}</strong> and the journey takes <strong>${dur} minutes</strong>. What time does it arrive?`,
            expected: [ans, `0${ans}`],
            displayAnswer: ans,
            formatHint: 'Write as HH:MM (e.g. 10:15)',
            hint: 'Add minutes up to 10:00 first, then add the remaining minutes.',
            solution: `09:${startMin} + ${dur} mins = ${ans}.`
          };
        }
        if (mode === 'twoWayTotal') {
          const boysWalk = randInt(12, 20);
          const girlsWalk = randInt(14, 22);
          const totalWalk = boysWalk + girlsWalk;
          return {
            mode: 'free',
            prompt: `In a two-way table, <strong>${boysWalk} boys</strong> and <strong>${girlsWalk} girls</strong> walk to school. What is the <strong>total</strong> number of students who walk?`,
            expected: totalWalk,
            displayAnswer: String(totalWalk),
            hint: 'Add the boys and girls rows together.',
            solution: `${boysWalk} + ${girlsWalk} = ${totalWalk}.`
          };
        }
        if (mode === 'twoWayMissing') {
          const totalClub = randInt(32, 48);
          const boysClub = randInt(14, 22);
          const girlsClub = totalClub - boysClub;
          return {
            mode: 'free',
            prompt: `In a two-way table, <strong>${totalClub} students</strong> attend chess club in total. If <strong>${boysClub} are boys</strong>, how many are <strong>girls</strong>?`,
            expected: girlsClub,
            displayAnswer: String(girlsClub),
            hint: `Subtract the boys (${boysClub}) from the row total (${totalClub}).`,
            solution: `${totalClub} − ${boysClub} = ${girlsClub} girls.`
          };
        }
        if (mode === 'negCompare') {
          const a = -randInt(2, 6);
          const b = -randInt(8, 15);
          const ans = `${a}°C`;
          const options = shuffle([`${a}°C`, `${b}°C`, `${b - 2}°C`, `${b - 5}°C`]);
          return {
            mode: 'mc',
            prompt: 'Which temperature is the <strong>warmest</strong>?',
            options,
            answerIndex: options.indexOf(ans),
            displayAnswer: ans,
            hint: 'On a thermometer, higher (closer to 0°C) means warmer.',
            solution: `${a}°C is closest to 0°C, so it is the warmest temperature.`
          };
        }
        if (mode === 'negSteps') {
          const step = pick([3, 4, 5]);
          const start = step + randInt(1, step - 1);
          const t1 = start;
          const t2 = start - step;
          const t3 = start - step * 2;
          const ans = start - step * 3;
          return {
            mode: 'free',
            prompt: `Count backwards in steps of <strong>${step}</strong> through zero: <strong>${t1}, ${t2}, ${t3}, ?</strong>`,
            expected: ans,
            displayAnswer: String(ans),
            formatHint: 'Enter the next number (include − sign)',
            hint: `Subtract ${step} from ${t3}.`,
            solution: `${t3} − ${step} = ${ans}.`
          };
        }
        const temp = randInt(3, 8);
        const drop = temp + randInt(2, 7);
        const ans = temp - drop;
        return {
          mode: 'free',
          prompt: `The temperature is <strong>${temp}°C</strong> and drops by <strong>${drop}°C</strong> overnight. What is the new temperature (in °C)?`,
          expected: [ans, `${ans}°C`],
          displayAnswer: `${ans}°C`,
          formatHint: 'Enter the number only (include − sign)',
          hint: `Count down ${temp}°C to reach 0°C, then keep going down below zero.`,
          solution: `${temp} − ${drop} = ${ans}°C.`
        };
      }
    },

    {
      id: 'wr-y5-line-graphs-negatives',
      year: 5,
      domain: 'Data',
      unit: 'Unit 7: Statistics & Negative Numbers',
      topic: 'Read & Interpret Line Graphs',
      title: 'Read & interpret line graphs (differences, increases & drops)',
      syllabus: 'Solve comparison, sum and difference problems using information presented in a line graph.',
      generate() {
        const t9 = randInt(10, 14);
        const t11 = t9 + randInt(2, 4);
        const t1 = t11 + randInt(3, 6);
        const t3 = t1 + randInt(1, 3);
        const t5 = t1 - randInt(2, 4);
        const temps = [t9, t11, t1, t3, t5];
        const times = ['9am', '11am', '1pm', '3pm', '5pm'];
        const xs = [60, 115, 170, 225, 280];
        const minT = Math.min(...temps) - 2;
        const maxT = Math.max(...temps) + 2;
        const scaleY = 132 / Math.max(8, maxT - minT);
        const ys = temps.map(t => Math.round(162 - (t - minT) * scaleY));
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

        const mode = pick(['range', 'increase', 'drop']);
        if (mode === 'range') {
          const ans = t3 - t9;
          return {
            mode: 'free',
            visual: svg,
            prompt: 'The line graph shows daytime temperatures. What is the <strong>difference</strong> between the warmest and coolest temperatures (in °C)?',
            expected: [ans, `${ans}°C`],
            displayAnswer: `${ans}°C`,
            formatHint: 'Enter the number only',
            hint: `Warmest = ${t3}°C (at 3pm); coolest = ${t9}°C (at 9am).`,
            solution: `${t3}°C − ${t9}°C = ${ans}°C.`
          };
        }
        if (mode === 'increase') {
          const ans = t1 - t9;
          return {
            mode: 'free',
            visual: svg,
            prompt: 'By how many degrees did the temperature <strong>increase</strong> between <strong>9am</strong> and <strong>1pm</strong>?',
            expected: [ans, `${ans}°C`],
            displayAnswer: `${ans}°C`,
            formatHint: 'Enter the number only',
            hint: `At 9am it was ${t9}°C and at 1pm it reached ${t1}°C.`,
            solution: `${t1}°C − ${t9}°C = ${ans}°C.`
          };
        }
        const ans = t3 - t5;
        return {
          mode: 'free',
          visual: svg,
          prompt: 'By how many degrees did the temperature <strong>drop</strong> between <strong>3pm</strong> and <strong>5pm</strong>?',
          expected: [ans, `${ans}°C`],
          displayAnswer: `${ans}°C`,
          formatHint: 'Enter the number only',
          hint: `At 3pm it was ${t3}°C and at 5pm it fell to ${t5}°C.`,
          solution: `${t3}°C − ${t5}°C = ${ans}°C.`
        };
      }
    },

    // =====================================================================
    // YEAR 5 EXTENDED OBJECTIVES (5 SEPARATE QUESTS ACROSS UNITS)
    // =====================================================================
    {
      id: 'wr-y5-ext-pv-rounding',
      year: 5,
      tier: 'extension',
      isExtension: true,
      domain: 'Number',
      unit: 'Unit 1: Place Value (to 1,000,000)',
      topic: 'Place Value & Rounding Reasoning',
      title: 'Reverse rounding bounds & multi-digit puzzles',
      syllabus: 'Year 5 Extended: Find the largest or smallest whole number that rounds to a given multiple of 1,000 or 10,000.',
      generate() {
        const isLargest = Math.random() < 0.5;
        const base = randInt(3, 8) * 10000;
        const ans = isLargest ? base + 4999 : base - 5000;
        return {
          mode: 'free',
          prompt: `A whole number rounded to the nearest <strong>10,000</strong> gives <strong>${base.toLocaleString()}</strong>. What is the <strong>${isLargest ? 'largest' : 'smallest'}</strong> possible value of this number?`,
          expected: [ans, ans.toLocaleString()],
          displayAnswer: ans.toLocaleString(),
          hint: isLargest
            ? 'To still round down to the target, the thousands digit can be at most 4 (followed by 999).'
            : 'Halfway between the previous 10,000 and the target rounds up.',
          solution: `The ${isLargest ? 'largest' : 'smallest'} whole number that rounds to ${base.toLocaleString()} is ${ans.toLocaleString()}.`
        };
      }
    },

    {
      id: 'wr-y5-ext-primes-squares-cubes',
      year: 5,
      tier: 'extension',
      isExtension: true,
      domain: 'Number',
      unit: 'Unit 3: Multiplication & Division',
      topic: 'Squares, Cubes & Primes Reasoning',
      title: 'Combine square, cube & prime number properties',
      syllabus: 'Year 5 Extended: Solve multi-step problems combining square numbers, cube numbers, and prime numbers.',
      generate() {
        if (Math.random() < 0.5) {
          const sq = pick([4, 5, 6, 7, 8, 9]);
          const cb = pick([2, 3, 4]);
          const ans = sq * sq + cb * cb * cb;
          return {
            mode: 'free',
            prompt: `Calculate the sum of <strong>${sq}²</strong> and <strong>${cb}³</strong>.`,
            expected: ans,
            displayAnswer: String(ans),
            hint: `First work out ${sq}² (${sq} × ${sq}) and ${cb}³ (${cb} × ${cb} × ${cb}), then add them.`,
            solution: `${sq}² + ${cb}³ = ${sq * sq} + ${cb * cb * cb} = ${ans}.`
          };
        }
        const pairs = [
          { p1: 11, p2: 13 },
          { p1: 17, p2: 19 },
          { p1: 29, p2: 31 },
          { p1: 41, p2: 43 }
        ];
        const { p1, p2 } = pick(pairs);
        const prod = p1 * p2;
        return {
          mode: 'free',
          prompt: `Two prime numbers have a sum of <strong>${p1 + p2}</strong> and a product of <strong>${prod}</strong>. What is the <strong>larger</strong> prime number?`,
          expected: p2,
          displayAnswer: String(p2),
          hint: `Look for twin primes near half of ${p1 + p2} (${(p1 + p2) / 2}).`,
          solution: `The two prime numbers are ${p1} and ${p2} (${p1} + ${p2} = ${p1 + p2}, ${p1} × ${p2} = ${prod}). The larger prime is ${p2}.`
        };
      }
    },

    {
      id: 'wr-y5-ext-fdp-multistep',
      year: 5,
      tier: 'extension',
      isExtension: true,
      domain: 'Number',
      unit: 'Unit 4: Fractions, Decimals & Percentages',
      topic: 'Multi-Step FDP Problems',
      title: 'Multi-step fraction, decimal & percentage word problems',
      syllabus: 'Year 5 Extended: Solve multi-step problems combining fractions, decimals, and percentages of quantities.',
      generate() {
        const scenarios = [
          { total: 80, pct: 25, fNum: 1, fDen: 10 },
          { total: 120, pct: 20, fNum: 1, fDen: 4 },
          { total: 200, pct: 15, fNum: 1, fDen: 5 },
          { total: 100, pct: 35, fNum: 1, fDen: 4 },
          { total: 160, pct: 25, fNum: 3, fDen: 8 }
        ];
        const s = pick(scenarios);
        const pctAmt = (s.pct / 100) * s.total;
        const fracAmt = (s.total / s.fDen) * s.fNum;
        const left = s.total - pctAmt - fracAmt;
        return {
          mode: 'free',
          prompt: `Liam has <strong>$${s.total}</strong>. He spends <strong>${s.pct}%</strong> on a book and <strong>${s.fNum}/${s.fDen}</strong> on lunch. How much money does he have <strong>left</strong>?`,
          expected: [left, `$${left}`],
          displayAnswer: `$${left}`,
          formatHint: 'Enter the number only',
          hint: `Find ${s.pct}% of $${s.total} ($${pctAmt}) and ${s.fNum}/${s.fDen} of $${s.total} ($${fracAmt}), add them, and subtract from $${s.total}.`,
          solution: `${s.pct}% = $${pctAmt}, ${s.fNum}/${s.fDen} = $${fracAmt}. Left = $${s.total} − $${pctAmt + fracAmt} = $${left}.`
        };
      }
    },

    {
      id: 'wr-y5-ext-compound-area-perim',
      year: 5,
      tier: 'extension',
      isExtension: true,
      domain: 'Shape',
      unit: 'Unit 5: Perimeter, Area, Converting Units & Volume',
      topic: 'Reverse Perimeter & Missing Sides',
      title: 'Find missing side lengths from perimeter or area',
      syllabus: 'Year 5 Extended: Work backwards from a given perimeter or area to find unknown side lengths of rectangles and squares.',
      generate() {
        if (Math.random() < 0.5) {
          const side = randInt(5, 13);
          const perim = side * 4;
          const area = side * side;
          return {
            mode: 'free',
            prompt: `A square has a <strong>perimeter of ${perim} cm</strong>. What is its <strong>area</strong> (in cm²)?`,
            expected: [area, `${area} cm²`],
            displayAnswer: `${area} cm²`,
            formatHint: 'Enter the number only',
            hint: `Divide the perimeter (${perim} cm) by 4 to find one side, then multiply side × side.`,
            solution: `Side = ${perim} ÷ 4 = ${side} cm. Area = ${side} × ${side} = ${area} cm².`
          };
        }
        const l = randInt(8, 16);
        const w = randInt(4, 9);
        const perim = 2 * (l + w);
        return {
          mode: 'free',
          prompt: `A rectangle has a <strong>perimeter of ${perim} cm</strong> and a length of <strong>${l} cm</strong>. What is its <strong>width</strong> (in cm)?`,
          expected: [w, `${w} cm`],
          displayAnswer: `${w} cm`,
          formatHint: 'Enter the number only',
          hint: `Half of the perimeter (${perim / 2} cm) equals length + width.`,
          solution: `Length + width = ${perim} ÷ 2 = ${perim / 2} cm, so width = ${perim / 2} − ${l} = ${w} cm.`
        };
      }
    },

    {
      id: 'wr-y5-ext-polygon-angles',
      year: 5,
      tier: 'extension',
      isExtension: true,
      domain: 'Shape',
      unit: 'Unit 6: Angles, Shape & Position',
      topic: 'Regular Polygon Angle Reasoning',
      title: 'Regular polygon turning & exterior angle reasoning',
      syllabus: 'Year 5 Extended: Use full-turn (360°) angle reasoning to find the number of sides or turning angle of regular polygons.',
      generate() {
        const extAngle = pick([36, 40, 45, 60, 72]);
        const sides = 360 / extAngle;
        if (Math.random() < 0.5) {
          return {
            mode: 'free',
            prompt: `A regular polygon turns through an exterior angle of <strong>${extAngle}°</strong> at each vertex. How many <strong>sides</strong> does the polygon have?`,
            expected: sides,
            displayAnswer: `${sides} sides`,
            formatHint: 'Enter the number only',
            hint: 'A full turn around any polygon is 360°. Divide 360° by the exterior angle.',
            solution: `360° ÷ ${extAngle}° = ${sides} sides.`
          };
        }
        return {
          mode: 'free',
          prompt: `A regular <strong>${sides}-sided polygon</strong> is drawn. Through how many <strong>degrees</strong> does it turn at each vertex to complete a full 360° loop?`,
          expected: [extAngle, `${extAngle}°`],
          displayAnswer: `${extAngle}°`,
          formatHint: 'Enter the number only',
          hint: `Divide a full turn (360°) equally among the ${sides} vertices.`,
          solution: `360° ÷ ${sides} = ${extAngle}°.`
        };
      }
    },

    // =====================================================================
    // YEAR 6 BLOCKS
    // =====================================================================
    {
      id: 'wr-y6-pv-ten-million',
      year: 6,
      domain: 'Number',
      unit: 'Unit 1: Place Value & Four Operations',
      topic: 'Place Value to 10,000,000',
      title: 'Numbers to 10,000,000, rounding & negative numbers in context',
      syllabus: 'Read, write, compare and round numbers up to 10,000,000 and calculate intervals across zero.',
      generate() {
        const mode = pick(['roundMil', 'round100k', 'negInterval', 'digitVal']);
        if (mode === 'roundMil') {
          const n = randInt(2150000, 8850000);
          const ans = Math.round(n / 1000000) * 1000000;
          return {
            mode: 'free',
            prompt: `Round <strong>${n.toLocaleString()}</strong> to the nearest <strong>1,000,000</strong> (million).`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: 'Look at the hundred-thousands digit: 5 or more rounds up.',
            solution: `${n.toLocaleString()} rounded to the nearest million is ${ans.toLocaleString()}.`
          };
        }
        if (mode === 'round100k') {
          const n = randInt(2140000, 8860000);
          const ans = Math.round(n / 100000) * 100000;
          return {
            mode: 'free',
            prompt: `Round <strong>${n.toLocaleString()}</strong> to the nearest <strong>100,000</strong>.`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: 'Look at the ten-thousands digit: 5 or more rounds up.',
            solution: `${n.toLocaleString()} rounded to the nearest 100,000 is ${ans.toLocaleString()}.`
          };
        }
        if (mode === 'negInterval') {
          const low = -randInt(3, 12);
          const high = randInt(4, 15);
          const diff = high - low;
          return {
            mode: 'free',
            prompt: `Find the difference in temperature between <strong>${low}°C</strong> and <strong>${high}°C</strong>.`,
            expected: [diff, `${diff}°C`],
            displayAnswer: `${diff}°C`,
            formatHint: 'Enter the number only',
            hint: `Add the distance from ${low} to 0 (${Math.abs(low)}) and from 0 to ${high} (${high}).`,
            solution: `${Math.abs(low)} + ${high} = ${diff}°C.`
          };
        }
        const digits = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        const num = digits[0] * 1000000 + digits[1] * 100000 + digits[2] * 10000 + digits[3] * 1000 + digits[4] * 100 + digits[5] * 10 + digits[6];
        const ans = digits[0] * 1000000;
        return {
          mode: 'free',
          prompt: `In <strong>${num.toLocaleString()}</strong>, what is the value of the digit <strong>${digits[0]}</strong>?`,
          expected: [ans, ans.toLocaleString()],
          displayAnswer: ans.toLocaleString(),
          hint: 'The 7th digit from the right represents millions.',
          solution: `${digits[0]} × 1,000,000 = ${ans.toLocaleString()}.`
        };
      }
    },

    {
      id: 'wr-y6-four-ops-bidmas',
      year: 6,
      domain: 'Number',
      unit: 'Unit 1: Place Value & Four Operations',
      topic: 'Long Multiplication, Long Division, Factors & BIDMAS',
      title: '4-digit × 2-digit, long division, common factors/primes & BIDMAS',
      syllabus: 'Multiply 4 digits by 2 digits, divide by 2-digit divisors, identify common factors/multiples/primes, and apply order of operations (BIDMAS).',
      generate() {
        const mode = pick(['bidmas', 'bidmasBrackets', 'longDiv', 'longMul', 'commonFactor']);
        if (mode === 'bidmas') {
          const a = randInt(4, 15);
          const b = randInt(2, 6);
          const c = randInt(3, 8);
          const ans = a + b * c;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a} + ${b} × ${c}</strong>`,
            expected: ans,
            displayAnswer: String(ans),
            hint: 'Remember BIDMAS: multiply before you add.',
            solution: `${b} × ${c} = ${b * c}, then ${a} + ${b * c} = ${ans}.`
          };
        }
        if (mode === 'bidmasBrackets') {
          const a = randInt(3, 7);
          const b = randInt(2, 5);
          const sq = pick([2, 3, 4]);
          const ans = (a + b) * sq;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>(${a} + ${b}) × ${sq}</strong>`,
            expected: ans,
            displayAnswer: String(ans),
            hint: 'Calculate inside the brackets first, then multiply.',
            solution: `(${a} + ${b}) = ${a + b}, then ${a + b} × ${sq} = ${ans}.`
          };
        }
        if (mode === 'longDiv') {
          const div = pick([12, 14, 15, 16, 18, 24, 25]);
          const ans = randInt(42, 145);
          const total = div * ans;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${total.toLocaleString()} ÷ ${div}</strong>`,
            expected: ans,
            displayAnswer: String(ans),
            hint: `Use long division or known multiples of ${div}.`,
            solution: `${total.toLocaleString()} ÷ ${div} = ${ans}.`
          };
        }
        if (mode === 'commonFactor') {
          const pairs = [
            { a: 24, b: 36, ans: 12 },
            { a: 28, b: 42, ans: 14 },
            { a: 30, b: 45, ans: 15 },
            { a: 32, b: 48, ans: 16 }
          ];
          const p = pick(pairs);
          return {
            mode: 'free',
            prompt: `What is the <strong>highest common factor</strong> of <strong>${p.a}</strong> and <strong>${p.b}</strong>?`,
            expected: p.ans,
            displayAnswer: String(p.ans),
            hint: `Find the largest number that divides evenly into both ${p.a} and ${p.b}.`,
            solution: `The highest common factor of ${p.a} and ${p.b} is ${p.ans}.`
          };
        }
        const a = randInt(1125, 2345);
        const b = randInt(14, 28);
        const ans = a * b;
        return {
          mode: 'free',
          prompt: `Calculate: <strong>${a.toLocaleString()} × ${b}</strong>`,
          expected: [ans, ans.toLocaleString()],
          displayAnswer: ans.toLocaleString(),
          hint: `Multiply ${a.toLocaleString()} by ${b % 10} and ${a.toLocaleString()} by ${Math.floor(b / 10) * 10}, then add.`,
          solution: `${a.toLocaleString()} × ${b} = ${ans.toLocaleString()}.`
        };
      }
    },

    {
      id: 'wr-y6-fractions-ab',
      year: 6,
      domain: 'Number',
      unit: 'Unit 2: Fractions, Decimals & Percentages',
      topic: 'Fractions Operations (Year 6)',
      title: 'Add/subtract unlike fractions, multiply/divide fractions & find the whole',
      syllabus: 'Add/subtract fractions with different denominators, multiply fractions by fractions, divide fractions by integers, and find the whole from a fraction.',
      generate() {
        const mode = pick(['addUnlike', 'subUnlike', 'mulFrac', 'divInt', 'findWhole']);
        if (mode === 'addUnlike') {
          const pairs = [[1, 3, 1, 4], [2, 3, 1, 4], [1, 2, 1, 5], [2, 5, 1, 3], [3, 4, 1, 6], [2, 3, 1, 5]];
          const [n1, d1, n2, d2] = pick(pairs);
          const lcm = (d1 * d2) / gcd(d1, d2);
          const top = n1 * (lcm / d1) + n2 * (lcm / d2);
          const [sn, sd] = simplifyFrac(top, lcm);
          return {
            mode: 'free',
            prompt: `Calculate: ${fracHtml(n1, d1)} + ${fracHtml(n2, d2)}`,
            expected: [`${top}/${lcm}`, `${sn}/${sd}`],
            displayAnswer: `${sn}/${sd}`,
            formatHint: 'Enter as a fraction, e.g. 7/12',
            hint: `Find the lowest common multiple of ${d1} and ${d2} (${lcm}).`,
            solution: `${n1}/${d1} + ${n2}/${d2} = ${sn}/${sd}.`
          };
        }
        if (mode === 'subUnlike') {
          const pairs = [[3, 4, 1, 3], [2, 3, 1, 4], [4, 5, 1, 2], [5, 6, 1, 4], [3, 5, 1, 3]];
          const [n1, d1, n2, d2] = pick(pairs);
          const lcm = (d1 * d2) / gcd(d1, d2);
          const top = n1 * (lcm / d1) - n2 * (lcm / d2);
          const [sn, sd] = simplifyFrac(top, lcm);
          return {
            mode: 'free',
            prompt: `Calculate: ${fracHtml(n1, d1)} − ${fracHtml(n2, d2)}`,
            expected: [`${top}/${lcm}`, `${sn}/${sd}`],
            displayAnswer: `${sn}/${sd}`,
            formatHint: 'Enter as a fraction, e.g. 5/12',
            hint: `Convert both fractions to a common denominator of ${lcm}.`,
            solution: `${n1}/${d1} − ${n2}/${d2} = ${sn}/${sd}.`
          };
        }
        if (mode === 'mulFrac') {
          const n1 = pick([1, 2, 3]), d1 = pick([4, 5]);
          const n2 = pick([1, 3]), d2 = pick([2, 7]);
          const [sn, sd] = simplifyFrac(n1 * n2, d1 * d2);
          return {
            mode: 'free',
            prompt: `Calculate: ${fracHtml(n1, d1)} × ${fracHtml(n2, d2)}`,
            expected: [`${n1 * n2}/${d1 * d2}`, `${sn}/${sd}`],
            displayAnswer: `${sn}/${sd}`,
            formatHint: 'Enter as a fraction, e.g. 3/8',
            hint: 'Multiply numerators together and multiply denominators together.',
            solution: `(${n1} × ${n2}) / (${d1} × ${d2}) = ${sn}/${sd}.`
          };
        }
        if (mode === 'divInt') {
          const n = pick([2, 3, 4]);
          const d = pick([5, 7]);
          const k = pick([2, 3]);
          const [sn, sd] = simplifyFrac(n, d * k);
          return {
            mode: 'free',
            prompt: `Calculate: ${fracHtml(n, d)} ÷ <strong>${k}</strong>`,
            expected: [`${sn}/${sd}`, `${n}/${d * k}`],
            displayAnswer: `${sn}/${sd}`,
            formatHint: 'Enter as a simplified fraction, e.g. 2/15',
            hint: `Multiply the denominator (${d}) by ${k} (or divide the numerator by ${k} if it divides evenly).`,
            solution: `${n}/${d} ÷ ${k} = ${n}/(${d} × ${k}) = ${sn}/${sd}.`
          };
        }
        const d = pick([4, 5, 6, 8]);
        const n = randInt(2, d - 1);
        const unitVal = randInt(5, 14);
        const part = n * unitVal;
        const whole = d * unitVal;
        return {
          mode: 'free',
          prompt: `${fracHtml(n, d)} of a number is <strong>${part}</strong>. What is the <strong>whole number</strong>?`,
          expected: whole,
          displayAnswer: String(whole),
          hint: `Divide ${part} by ${n} to find 1/${d} (${unitVal}), then multiply by ${d}.`,
          solution: `1/${d} = ${part} ÷ ${n} = ${unitVal}, so the whole number is ${unitVal} × ${d} = ${whole}.`
        };
      }
    },

    {
      id: 'wr-y6-fdp-pct',
      year: 6,
      domain: 'Number',
      unit: 'Unit 2: Fractions, Decimals & Percentages',
      topic: 'Decimals & Percentages (Year 6)',
      title: 'Multiply/divide decimals, percentages of amounts & find the whole',
      syllabus: 'Multiply/divide decimals by integers, convert fractions to decimals/percentages, find percentages of amounts, and find the whole from a percentage.',
      generate() {
        const mode = pick(['pctAny', 'pctWhole', 'decMul', 'decDiv', 'fracToPct']);
        if (mode === 'pctAny') {
          const pct = pick([15, 30, 35, 45, 60, 65, 85]);
          const base = pick([120, 160, 200, 240, 300, 400]);
          const ans = (pct * base) / 100;
          return {
            mode: 'free',
            prompt: `Calculate <strong>${pct}%</strong> of <strong>${base}</strong>.`,
            expected: ans,
            displayAnswer: String(ans),
            hint: `Find 10% (${base / 10}) and 5% (${base / 20}), then combine them to make ${pct}%.`,
            solution: `${pct}% of ${base} = ${ans}.`
          };
        }
        if (mode === 'pctWhole') {
          const pct = pick([20, 25, 30, 40, 60, 75]);
          const whole = pick([60, 80, 120, 160, 200]);
          const part = (pct * whole) / 100;
          return {
            mode: 'free',
            prompt: `<strong>${pct}%</strong> of a number is <strong>${part}</strong>. What is the number?`,
            expected: whole,
            displayAnswer: String(whole),
            hint: `Find 10% (or 25%) first, then scale up to 100%.`,
            solution: `${pct}% = ${part} → 100% = ${whole}.`
          };
        }
        if (mode === 'decMul') {
          const a = roundHalfUp(randInt(114, 486) / 100, 2);
          const b = randInt(3, 8);
          const ans = roundHalfUp(a * b, 2);
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a.toFixed(2)} × ${b}</strong>`,
            expected: [ans, ans.toFixed(2)],
            displayAnswer: String(ans),
            hint: `Multiply ${Math.round(a * 100)} × ${b} and divide by 100.`,
            solution: `${a.toFixed(2)} × ${b} = ${ans}.`
          };
        }
        if (mode === 'decDiv') {
          const b = randInt(3, 8);
          const ans = roundHalfUp(randInt(105, 345) / 100, 2);
          const a = roundHalfUp(ans * b, 2);
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a.toFixed(2)} ÷ ${b}</strong>`,
            expected: [ans, ans.toFixed(2)],
            displayAnswer: ans.toFixed(2),
            hint: `Use short division and keep the decimal point lined up.`,
            solution: `${a.toFixed(2)} ÷ ${b} = ${ans.toFixed(2)}.`
          };
        }
        const items = [[3, 5, 60], [7, 20, 35], [9, 25, 36], [3, 8, 37.5], [17, 50, 34]];
        const [n, d, pct] = pick(items);
        return {
          mode: 'free',
          prompt: `Convert ${fracHtml(n, d)} into a <strong>percentage</strong>.`,
          expected: [pct, `${pct}%`],
          displayAnswer: `${pct}%`,
          formatHint: 'Enter the number only',
          hint: 'Scale the fraction to an equivalent fraction out of 100 (or divide numerator ÷ denominator × 100).',
          solution: `${n}/${d} = ${pct}%.`
        };
      }
    },

    {
      id: 'wr-y6-ratio',
      year: 6,
      domain: 'Number',
      unit: 'Unit 3: Ratio & Algebra',
      topic: 'Ratio & Scale Factors',
      title: 'Ratio language, simplifying ratios, sharing, difference & scale factors',
      syllabus: 'Use ratio notation, simplify ratios, share quantities in a given ratio, solve difference-given ratio problems, and use scale factors.',
      generate() {
        const mode = pick(['share', 'diffRatio', 'simplify', 'scale']);
        if (mode === 'share') {
          const r1 = pick([2, 3, 4]);
          const r2 = pick([3, 5, 7]);
          const partVal = randInt(4, 12);
          const total = (r1 + r2) * partVal;
          const askLarger = Math.random() < 0.5;
          const ans = (askLarger ? Math.max(r1, r2) : Math.min(r1, r2)) * partVal;
          return {
            mode: 'free',
            prompt: `Share <strong>$${total}</strong> in the ratio <strong>${r1} : ${r2}</strong>. What is the <strong>${askLarger ? 'larger' : 'smaller'}</strong> share?`,
            expected: [ans, `$${ans}`],
            displayAnswer: `$${ans}`,
            formatHint: 'Enter the number only',
            hint: `Add the ratio parts (${r1} + ${r2} = ${r1 + r2}), divide $${total} by ${r1 + r2} to find 1 part, then multiply.`,
            solution: `1 part = $${total} ÷ ${r1 + r2} = $${partVal}. The ${askLarger ? 'larger' : 'smaller'} share = $${ans}.`
          };
        }
        if (mode === 'diffRatio') {
          const r1 = pick([2, 3]);
          const r2 = r1 + pick([2, 3]);
          const partVal = randInt(4, 11);
          const diff = (r2 - r1) * partVal;
          const ans = r1 * partVal;
          return {
            mode: 'free',
            prompt: `The ratio of red to blue counters is <strong>${r1} : ${r2}</strong>. There are <strong>${diff} more blue counters</strong> than red counters. How many <strong>red</strong> counters are there?`,
            expected: ans,
            displayAnswer: String(ans),
            hint: `The difference in parts is ${r2} − ${r1} = ${r2 - r1} parts, which equals ${diff}.`,
            solution: `1 part = ${diff} ÷ ${r2 - r1} = ${partVal}. Red counters = ${r1} × ${partVal} = ${ans}.`
          };
        }
        if (mode === 'simplify') {
          const a = pick([2, 3, 4]), b = pick([3, 5, 7]);
          const k = randInt(3, 8);
          return {
            mode: 'free',
            prompt: `Write the ratio <strong>${a * k} : ${b * k}</strong> in its <strong>simplest form</strong>.`,
            expected: [`${a}:${b}`, `${a} : ${b}`],
            displayAnswer: `${a} : ${b}`,
            formatHint: 'Write as a : b',
            hint: `Divide both numbers by their highest common factor (${k}).`,
            solution: `${a * k} ÷ ${k} : ${b * k} ÷ ${k} = ${a} : ${b}.`
          };
        }
        const sf = randInt(2, 5);
        const side = randInt(4, 11);
        return {
          mode: 'free',
          prompt: `A rectangle has a side of <strong>${side} cm</strong>. It is enlarged by a <strong>scale factor of ${sf}</strong>. What is the new side length (in cm)?`,
          expected: [side * sf, `${side * sf} cm`],
          displayAnswer: `${side * sf} cm`,
          formatHint: 'Enter the number only',
          hint: `Multiply the original length by the scale factor (${sf}).`,
          solution: `${side} × ${sf} = ${side * sf} cm.`
        };
      }
    },

    {
      id: 'wr-y6-algebra',
      year: 6,
      domain: 'Algebra',
      unit: 'Unit 3: Ratio & Algebra',
      topic: 'Algebra Expressions & Equations (Year 6)',
      title: 'Function machines, forming expressions, substitution & 1/2-step equations',
      syllabus: 'Use 1-step & 2-step function machines, form expressions/formulae, substitute, and solve 1-step & 2-step equations.',
      generate() {
        const mode = pick(['funcMachine', 'formExpr', 'twoStepEq', 'formula']);
        if (mode === 'funcMachine') {
          const x = randInt(3, 12);
          const m = randInt(2, 5);
          const add = randInt(3, 11);
          const ans = x * m + add;
          return {
            mode: 'free',
            prompt: `A 2-step function machine takes input <strong>${x}</strong>, applies <strong>× ${m}</strong>, and then <strong>+ ${add}</strong>. What is the <strong>output</strong>?`,
            expected: ans,
            displayAnswer: String(ans),
            hint: `First multiply ${x} × ${m}, then add ${add}.`,
            solution: `${x} × ${m} = ${x * m}, then ${x * m} + ${add} = ${ans}.`
          };
        }
        if (mode === 'formExpr') {
          const cost = randInt(3, 7);
          const fee = randInt(2, 9);
          const correct = `${cost}n + ${fee}`;
          const options = shuffle([correct, `${fee}n + ${cost}`, `${cost + fee}n`, `n + ${cost + fee}`]);
          return {
            mode: 'mc',
            prompt: `Notebooks cost <strong>$${cost} each</strong> and delivery costs a flat <strong>$${fee}</strong>. Which expression represents the total cost of <strong>n notebooks</strong>?`,
            options,
            answerIndex: options.indexOf(correct),
            displayAnswer: correct,
            hint: `Multiply the cost per notebook ($${cost}) by n, then add the fixed delivery fee ($${fee}).`,
            solution: `${cost} × n + ${fee} = <strong>${correct}</strong>.`
          };
        }
        if (mode === 'twoStepEq') {
          const x = randInt(2, 11);
          const a = randInt(2, 6);
          const b = randInt(3, 12);
          const rhs = a * x + b;
          return {
            mode: 'free',
            prompt: `Solve for x: <strong>${a}x + ${b} = ${rhs}</strong>`,
            expected: [x, `x=${x}`, `x = ${x}`],
            displayAnswer: `x = ${x}`,
            formatHint: 'Enter the value of x',
            hint: `Subtract ${b} from both sides first, then divide by ${a}.`,
            solution: `${a}x = ${rhs - b} → x = ${x}.`
          };
        }
        const n = randInt(4, 15);
        const cost = 5 + 3 * n;
        return {
          mode: 'free',
          prompt: `The cost C (in $) to hire a bike for h hours is given by <strong>C = 3h + 5</strong>. Find C when <strong>h = ${n}</strong>.`,
          expected: [cost, `$${cost}`],
          displayAnswer: `$${cost}`,
          formatHint: 'Enter the number only',
          hint: `Substitute h = ${n} into 3h + 5.`,
          solution: `C = 3(${n}) + 5 = ${3 * n} + 5 = ${cost}.`
        };
      }
    },

    {
      id: 'wr-y6-area-vol-units',
      year: 6,
      domain: 'Shape',
      unit: 'Unit 4: Area, Perimeter, Volume & Units',
      topic: 'Area of Triangles/Parallelograms, Volume & Imperial Units',
      title: 'Area of triangles & parallelograms, volume of cuboids & miles/km',
      syllabus: 'Calculate area of triangles and parallelograms, volume of cuboids, and convert metric/imperial units (5 miles ≈ 8 km).',
      generate() {
        const mode = pick(['triArea', 'paraArea', 'cuboidVol', 'milesKm']);
        if (mode === 'triArea') {
          const b = randInt(6, 16);
          const h = randInt(4, 12);
          const slant = h + randInt(2, 4);
          const ans = (b * h) / 2;
          return {
            mode: 'free',
            prompt: `A triangle has base <strong>${b} cm</strong>, perpendicular height <strong>${h} cm</strong>, and slant side <strong>${slant} cm</strong>. Calculate its <strong>area</strong> (in cm²).`,
            expected: [ans, `${ans} cm²`],
            displayAnswer: `${ans} cm²`,
            formatHint: 'Enter the number only',
            hint: 'Use the perpendicular height, not the slant side: Area = ½ × base × height.',
            solution: `½ × ${b} × ${h} = ${ans} cm².`
          };
        }
        if (mode === 'paraArea') {
          const b = randInt(6, 15);
          const h = randInt(4, 11);
          const slant = h + randInt(2, 4);
          const ans = b * h;
          return {
            mode: 'free',
            prompt: `A parallelogram has base <strong>${b} cm</strong>, perpendicular height <strong>${h} cm</strong>, and slant side <strong>${slant} cm</strong>. What is its <strong>area</strong> (in cm²)?`,
            expected: [ans, `${ans} cm²`],
            displayAnswer: `${ans} cm²`,
            formatHint: 'Enter the number only',
            hint: 'Multiply base by perpendicular height (ignore the slant side).',
            solution: `${b} × ${h} = ${ans} cm².`
          };
        }
        if (mode === 'cuboidVol') {
          const l = randInt(4, 9), w = randInt(3, 6), h = randInt(2, 5);
          const ans = l * w * h;
          return {
            mode: 'free',
            prompt: `A cuboid measures <strong>${l} cm × ${w} cm × ${h} cm</strong>. Calculate its <strong>volume</strong> (in cm³).`,
            expected: [ans, `${ans} cm³`],
            displayAnswer: `${ans} cm³`,
            formatHint: 'Enter the number only',
            hint: 'Volume = length × width × height.',
            solution: `${l} × ${w} × ${h} = ${ans} cm³.`
          };
        }
        const mult = randInt(2, 8);
        if (Math.random() < 0.5) {
          return {
            mode: 'free',
            prompt: `Using <strong>5 miles ≈ 8 km</strong>, approximately how many kilometres is <strong>${5 * mult} miles</strong>?`,
            expected: [8 * mult, `${8 * mult} km`],
            displayAnswer: `${8 * mult} km`,
            formatHint: 'Enter the number only',
            hint: `Multiply 8 km by ${mult}.`,
            solution: `${5 * mult} miles = ${mult} × 5 miles ≈ ${mult} × 8 km = ${8 * mult} km.`
          };
        }
        return {
          mode: 'free',
          prompt: `Using <strong>5 miles ≈ 8 km</strong>, approximately how many miles is <strong>${8 * mult} km</strong>?`,
          expected: [5 * mult, `${5 * mult} miles`],
          displayAnswer: `${5 * mult} miles`,
          formatHint: 'Enter the number only',
          hint: `Divide ${8 * mult} km by 8 (${mult}), then multiply by 5 miles.`,
          solution: `${8 * mult} km = ${mult} × 8 km ≈ ${mult} × 5 miles = ${5 * mult} miles.`
        };
      }
    },

    {
      id: 'wr-y6-angles-coords-stats',
      year: 6,
      domain: 'Shape',
      unit: 'Unit 5: Shape, Coordinates & Statistics',
      topic: 'Angles in Polygons, 4 Quadrants & Mean/Pie Charts',
      title: 'Angles in triangles/quadrilaterals, vertically opposite, 4 quadrants, pie charts & mean',
      syllabus: 'Calculate angles in triangles, quadrilaterals & vertically opposite angles; plot in 4 quadrants; interpret pie charts & calculate the mean.',
      generate() {
        const mode = pick(['triAngle', 'isoTri', 'quadAngle', 'vertOpp', 'fourQuad', 'pieChart', 'meanCalc']);
        if (mode === 'triAngle') {
          const a = randInt(35, 75);
          const b = randInt(40, 75);
          const ans = 180 - a - b;
          return {
            mode: 'free',
            prompt: `Two angles inside a triangle are <strong>${a}°</strong> and <strong>${b}°</strong>. Find the third angle (in degrees).`,
            expected: [ans, `${ans}°`],
            displayAnswer: `${ans}°`,
            formatHint: 'Enter the number only',
            hint: 'Angles in a triangle add up to 180°.',
            solution: `180° − (${a}° + ${b}°) = ${ans}°.`
          };
        }
        if (mode === 'isoTri') {
          const baseAngle = randInt(35, 75);
          const apex = 180 - 2 * baseAngle;
          return {
            mode: 'free',
            prompt: `In an <strong>isosceles triangle</strong>, each of the two equal base angles is <strong>${baseAngle}°</strong>. Find the third angle (in degrees).`,
            expected: [apex, `${apex}°`],
            displayAnswer: `${apex}°`,
            formatHint: 'Enter the number only',
            hint: `Subtract both equal angles (${baseAngle}° + ${baseAngle}°) from 180°.`,
            solution: `180° − (2 × ${baseAngle}°) = 180° − ${2 * baseAngle}° = ${apex}°.`
          };
        }
        if (mode === 'quadAngle') {
          const a = randInt(70, 110), b = randInt(75, 115), c = randInt(65, 105);
          const ans = 360 - a - b - c;
          return {
            mode: 'free',
            prompt: `Three interior angles of a quadrilateral are <strong>${a}°</strong>, <strong>${b}°</strong>, and <strong>${c}°</strong>. Find the 4th angle (in degrees).`,
            expected: [ans, `${ans}°`],
            displayAnswer: `${ans}°`,
            formatHint: 'Enter the number only',
            hint: 'Interior angles in a quadrilateral add up to 360°.',
            solution: `360° − (${a}° + ${b}° + ${c}°) = ${ans}°.`
          };
        }
        if (mode === 'vertOpp') {
          const a = randInt(32, 148);
          return {
            mode: 'free',
            prompt: `Two straight lines intersect. One angle is <strong>${a}°</strong>. What is the size of the <strong>vertically opposite</strong> angle (in degrees)?`,
            expected: [a, `${a}°`],
            displayAnswer: `${a}°`,
            formatHint: 'Enter the number only',
            hint: 'Vertically opposite angles formed by intersecting straight lines are equal.',
            solution: `Vertically opposite angles are equal, so the angle is ${a}°.`
          };
        }
        if (mode === 'fourQuad') {
          const x = -randInt(2, 7);
          const y = randInt(2, 7);
          const ansX = -x;
          return {
            mode: 'free',
            prompt: `Point A is at <strong>(${x}, ${y})</strong>. It is reflected across the <strong>y-axis</strong>. What are the new coordinates?`,
            expected: [`(${ansX},${y})`, `(${ansX}, ${y})`, `${ansX},${y}`, `${ansX}, ${y}`],
            displayAnswer: `(${ansX}, ${y})`,
            formatHint: 'Write as (x, y)',
            hint: 'Reflecting in the y-axis flips the sign of the x-coordinate while y stays the same.',
            solution: `Reflecting (${x}, ${y}) in the y-axis gives (${ansX}, ${y}).`
          };
        }
        if (mode === 'pieChart') {
          const total = pick([80, 120, 160, 200]);
          const deg = pick([45, 90, 135, 180]);
          const ans = (deg / 360) * total;
          return {
            mode: 'free',
            prompt: `A pie chart represents <strong>${total} students</strong>. A sector of <strong>${deg}°</strong> shows students who cycle. How many students cycle?`,
            expected: ans,
            displayAnswer: `${ans} students`,
            formatHint: 'Enter the number only',
            hint: `Find what fraction ${deg}° is of 360°, then multiply by ${total}.`,
            solution: `(${deg} ÷ 360) × ${total} = ${ans} students.`
          };
        }
        const mean = randInt(8, 18);
        const d1 = randInt(2, 5), d2 = randInt(1, 4);
        const nums = shuffle([mean - d1, mean - d2, mean + d2, mean + d1]);
        const sum = nums.reduce((acc, v) => acc + v, 0);
        return {
          mode: 'free',
          prompt: `Calculate the <strong>mean</strong> of these four numbers: <strong>${nums.join(', ')}</strong>`,
          expected: mean,
          displayAnswer: String(mean),
          hint: 'Add all 4 numbers together, then divide by 4.',
          solution: `(${nums.join(' + ')}) ÷ 4 = ${sum} ÷ 4 = ${mean}.`
        };
      }
    },

    // =====================================================================
    // YEAR 6 EXTENDED OBJECTIVES (5 SEPARATE QUESTS ACROSS UNITS)
    // =====================================================================
    {
      id: 'wr-y6-ext-challenge',
      year: 6,
      tier: 'extension',
      isExtension: true,
      domain: 'Number',
      unit: 'Unit 3: Ratio & Algebra',
      topic: 'Reverse Percentages & Missing Dimensions',
      title: 'Reverse percentage & missing-dimension volume',
      syllabus: 'Year 6 Extended: Find original values after percentage discounts and find missing cuboid dimensions from volume.',
      generate() {
        const mode = pick(['revPct', 'volMissing']);
        if (mode === 'revPct') {
          const orig = pick([80, 120, 160, 200]);
          const sale = orig * 0.75;
          return {
            mode: 'free',
            prompt: `After a <strong>25% discount</strong>, a bike costs <strong>$${sale}</strong>. What was the <strong>original price</strong>?`,
            expected: [orig, `$${orig}`],
            displayAnswer: `$${orig}`,
            formatHint: 'Enter the number only',
            hint: `$${sale} represents 75% (3/4) of the original price. Divide by 3 and multiply by 4.`,
            solution: `$${sale} ÷ 3 = $${sale / 3} (25%), so 100% = $${sale / 3} × 4 = $${orig}.`
          };
        }
        const l = randInt(5, 9), w = randInt(3, 6), h = randInt(3, 7);
        const vol = l * w * h;
        return {
          mode: 'free',
          prompt: `A cuboid has volume <strong>${vol} cm³</strong>, length <strong>${l} cm</strong>, and width <strong>${w} cm</strong>. Find its <strong>height</strong> (in cm).`,
          expected: [h, `${h} cm`],
          displayAnswer: `${h} cm`,
          formatHint: 'Enter the number only',
          hint: `Divide the volume (${vol}) by the base area (${l} × ${w} = ${l * w}).`,
          solution: `Height = ${vol} ÷ (${l} × ${w}) = ${vol} ÷ ${l * w} = ${h} cm.`
        };
      }
    },

    {
      id: 'wr-y6-ext-fdp-ratio',
      year: 6,
      tier: 'extension',
      isExtension: true,
      domain: 'Number',
      unit: 'Unit 2: Fractions, Decimals & Percentages',
      topic: 'Combined Ratio & Percentage Problems',
      title: 'Multi-step ratio, fractions & percentage reasoning',
      syllabus: 'Year 6 Extended: Solve multi-step problems linking ratios, fractions, and percentages of quantities.',
      generate() {
        const total = pick([100, 150, 200, 250]);
        const pct = 20;
        const afterPct = total * 0.8;
        const r1 = 3, r2 = 1;
        const ans = (afterPct / (r1 + r2)) * r1;
        return {
          mode: 'free',
          prompt: `A shop has <strong>${total} apples</strong>. <strong>${pct}%</strong> are sold in the morning, and the remaining apples are packed into red and green boxes in the ratio <strong>${r1} : ${r2}</strong>. How many apples go into <strong>red</strong> boxes?`,
          expected: ans,
          displayAnswer: String(ans),
          hint: `Subtract ${pct}% of ${total} (${total * 0.2}) to leave ${afterPct}, then share ${afterPct} in the ratio ${r1} : ${r2}.`,
          solution: `Remaining = ${afterPct}. 1 part = ${afterPct} ÷ 4 = ${afterPct / 4}. Red boxes = 3 × ${afterPct / 4} = ${ans}.`
        };
      }
    },

    {
      id: 'wr-y6-ext-algebra-sequences',
      year: 6,
      tier: 'extension',
      isExtension: true,
      domain: 'Algebra',
      unit: 'Unit 3: Ratio & Algebra',
      topic: 'Linear Sequences & Two-Step Equations',
      title: 'nth term of linear sequences & equations with unknowns',
      syllabus: 'Year 6 Extended: Generate terms of a linear sequence from an algebraic rule and solve equations with brackets.',
      generate() {
        if (Math.random() < 0.5) {
          const step = randInt(3, 7);
          const shift = randInt(1, 9);
          const n = randInt(10, 20);
          const ans = step * n + shift;
          return {
            mode: 'free',
            prompt: `The <strong>n</strong>th term of a sequence is given by <strong>${step}n + ${shift}</strong>. What is the <strong>${n}th term</strong>?`,
            expected: ans,
            displayAnswer: String(ans),
            hint: `Substitute n = ${n} into ${step}n + ${shift}.`,
            solution: `${step}(${n}) + ${shift} = ${step * n} + ${shift} = ${ans}.`
          };
        }
        const x = randInt(3, 9);
        const a = randInt(2, 5);
        const b = randInt(2, 6);
        const rhs = a * (x + b);
        return {
          mode: 'free',
          prompt: `Solve for x: <strong>${a}(x + ${b}) = ${rhs}</strong>`,
          expected: [x, `x=${x}`, `x = ${x}`],
          displayAnswer: `x = ${x}`,
          formatHint: 'Enter the value of x',
          hint: `Divide both sides by ${a} first to get x + ${b} = ${rhs / a}.`,
          solution: `x + ${b} = ${rhs} ÷ ${a} = ${rhs / a} → x = ${x}.`
        };
      }
    },

    {
      id: 'wr-y6-ext-angles-polygons',
      year: 6,
      tier: 'extension',
      isExtension: true,
      domain: 'Shape',
      unit: 'Unit 5: Shape, Coordinates & Statistics',
      topic: 'Interior Angles in Regular Polygons',
      title: 'Interior angle sum & single interior angle of regular polygons',
      syllabus: 'Year 6 Extended: Use triangle decomposition to find the interior angle sum and single interior angle of regular polygons.',
      generate() {
        const polys = [
          { name: 'regular pentagon', sides: 5, sum: 540, each: 108 },
          { name: 'regular hexagon', sides: 6, sum: 720, each: 120 },
          { name: 'regular octagon', sides: 8, sum: 1080, each: 135 },
          { name: 'regular decagon', sides: 10, sum: 1440, each: 144 }
        ];
        const p = pick(polys);
        return {
          mode: 'free',
          prompt: `What is the size of <strong>one interior angle</strong> of a <strong>${p.name}</strong> (in degrees)?`,
          expected: [p.each, `${p.each}°`],
          displayAnswer: `${p.each}°`,
          formatHint: 'Enter the number only',
          hint: `Exterior angle = 360° ÷ ${p.sides} = ${360 / p.sides}°, and Interior + Exterior = 180°.`,
          solution: `Exterior angle = 360° ÷ ${p.sides} = ${360 / p.sides}°. Interior angle = 180° − ${360 / p.sides}° = ${p.each}°.`
        };
      }
    },

    {
      id: 'wr-y6-ext-mean-reverse',
      year: 6,
      tier: 'extension',
      isExtension: true,
      domain: 'Shape',
      unit: 'Unit 5: Shape, Coordinates & Statistics',
      topic: 'Reverse Mean Reasoning',
      title: 'Find a missing data value from a given mean',
      syllabus: 'Year 6 Extended: Work backwards from a given mean to find a missing value in a dataset.',
      generate() {
        const targetMean = randInt(11, 18);
        const a = targetMean - randInt(2, 5);
        const b = targetMean + randInt(1, 4);
        const c = targetMean - randInt(1, 3);
        const total = targetMean * 4;
        const ans = total - (a + b + c);
        return {
          mode: 'free',
          prompt: `Four numbers have a <strong>mean of ${targetMean}</strong>. Three of the numbers are <strong>${a}, ${b}, and ${c}</strong>. What is the <strong>fourth number</strong>?`,
          expected: ans,
          displayAnswer: String(ans),
          hint: `Multiply the mean (${targetMean}) by 4 to find the total sum of all four numbers.`,
          solution: `Total = ${targetMean} × 4 = ${total}. Fourth number = ${total} − (${a} + ${b} + ${c}) = ${ans}.`
        };
      }
    }
  ];

  YEAR5_YEAR6_QUESTS.forEach(q => { window.MASTER_QUESTION_BANK[q.id] = q; });
  if (typeof window.registerQuests === 'function') window.registerQuests(YEAR5_YEAR6_QUESTS);
})();