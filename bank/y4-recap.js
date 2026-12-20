// =========================================================================
// bank/y4-recap.js — Year 4 Prerequisite Recap Objectives
// Covers Number, Algebra, Shape & Data warm-up skills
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

  function fracHtml(n, d) {
    return `<span class="frac"><span>${n}</span><span>${d}</span></span>`;
  }

  function toRoman100(num) {
    const map = [
      [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
      [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
    ];
    let n = num;
    let out = '';
    for (const [val, sym] of map) {
      while (n >= val) {
        out += sym;
        n -= val;
      }
    }
    return out;
  }

  const Y4_RECAP_QUESTS = [
    // =====================================================================
    // NUMBER RECAP
    // =====================================================================
    {
      id: 'y4-recap-pv-rounding',
      year: 4,
      gradeNum: 0,
      isRecap: true,
      domain: 'Number',
      unit: 'Year 4 Recap',
      topic: 'Place Value & Rounding to 10,000',
      title: 'Place value to 10,000, 1,000 more/less & rounding',
      syllabus: 'Recognise place value in 4-digit numbers, find 1,000 more or less, and round to the nearest 10, 100 or 1,000.',
      generate() {
        const mode = pick(['round10', 'round100', 'round1000', 'moreLess1000', 'digitVal']);
        if (mode === 'round10') {
          const n = randInt(124, 9876);
          const ans = Math.round(n / 10) * 10;
          return {
            mode: 'free',
            prompt: `Round <strong>${n.toLocaleString()}</strong> to the nearest <strong>10</strong>.`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: 'Look at the ones digit: 5 or more rounds up to the next ten.',
            solution: `${n.toLocaleString()} rounded to the nearest 10 is ${ans.toLocaleString()}.`
          };
        }
        if (mode === 'round100') {
          const n = randInt(1150, 9850);
          const ans = Math.round(n / 100) * 100;
          return {
            mode: 'free',
            prompt: `Round <strong>${n.toLocaleString()}</strong> to the nearest <strong>100</strong>.`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: 'Look at the tens digit: 5 or more rounds up to the next hundred.',
            solution: `${n.toLocaleString()} rounded to the nearest 100 is ${ans.toLocaleString()}.`
          };
        }
        if (mode === 'round1000') {
          const n = randInt(1400, 9400);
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
        if (mode === 'moreLess1000') {
          const n = randInt(1500, 8500);
          const isMore = Math.random() < 0.5;
          const ans = isMore ? n + 1000 : n - 1000;
          return {
            mode: 'free',
            prompt: `What is <strong>1,000 ${isMore ? 'more' : 'less'}</strong> than <strong>${n.toLocaleString()}</strong>?`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: `${isMore ? 'Add 1 to' : 'Subtract 1 from'} the thousands digit.`,
            solution: `${n.toLocaleString()} ${isMore ? '+' : '−'} 1,000 = ${ans.toLocaleString()}.`
          };
        }
        const digits = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        const num = digits[0] * 1000 + digits[1] * 100 + digits[2] * 10 + digits[3];
        const ans = digits[1] * 100;
        return {
          mode: 'free',
          prompt: `In the number <strong>${num.toLocaleString()}</strong>, what is the value of the digit <strong>${digits[1]}</strong>?`,
          expected: [ans, ans.toLocaleString()],
          displayAnswer: ans.toLocaleString(),
          hint: 'Count the columns from the right: ones, tens, hundreds, thousands.',
          solution: `The digit ${digits[1]} is in the hundreds column, so its value is ${ans.toLocaleString()}.`
        };
      }
    },

    {
      id: 'y4-recap-add-sub-4digit',
      year: 4,
      gradeNum: 0,
      isRecap: true,
      domain: 'Number',
      unit: 'Year 4 Recap',
      topic: '4-Digit Addition, Subtraction & Roman Numerals',
      title: 'Add & subtract 4-digit numbers and Roman numerals to 100',
      syllabus: 'Add and subtract numbers with up to 4 digits using formal written methods; read Roman numerals to 100 (I to C).',
      generate() {
        const mode = pick(['add', 'sub', 'roman']);
        if (mode === 'add') {
          const a = randInt(1450, 4890);
          const b = randInt(1230, 4650);
          const ans = a + b;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a.toLocaleString()} + ${b.toLocaleString()}</strong>`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: 'Line up the thousands, hundreds, tens and ones columns carefully.',
            solution: `${a.toLocaleString()} + ${b.toLocaleString()} = ${ans.toLocaleString()}.`
          };
        }
        if (mode === 'sub') {
          const a = randInt(5200, 9450);
          const b = randInt(1450, 4890);
          const ans = a - b;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a.toLocaleString()} − ${b.toLocaleString()}</strong>`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: 'Subtract column by column from right to left, exchanging when needed.',
            solution: `${a.toLocaleString()} − ${b.toLocaleString()} = ${ans.toLocaleString()}.`
          };
        }
        const num = randInt(14, 99);
        const rom = toRoman100(num);
        return {
          mode: 'free',
          prompt: `Convert the Roman numeral <strong>${rom}</strong> into a standard number.`,
          expected: num,
          displayAnswer: String(num),
          hint: 'I = 1, V = 5, X = 10, L = 50, C = 100 (XL = 40, XC = 90).',
          solution: `${rom} = ${num}.`
        };
      }
    },

    {
      id: 'y4-recap-times-tables',
      year: 4,
      gradeNum: 0,
      isRecap: true,
      domain: 'Number',
      unit: 'Year 4 Recap',
      topic: 'Multiplication & Division Facts',
      title: 'Times tables to 12×12 & multiplying/dividing by 10 and 100',
      syllabus: 'Recall multiplication and division facts up to 12 × 12; multiply and divide whole numbers by 10 and 100.',
      generate() {
        const mode = pick(['mul', 'div', 'scale10', 'div10']);
        if (mode === 'mul') {
          const a = randInt(6, 12);
          const b = randInt(6, 12);
          const ans = a * b;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${a} × ${b}</strong>`,
            expected: ans,
            displayAnswer: String(ans),
            hint: `Use your ${a} or ${b} times table.`,
            solution: `${a} × ${b} = ${ans}.`
          };
        }
        if (mode === 'div') {
          const a = randInt(6, 12);
          const b = randInt(6, 12);
          const prod = a * b;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${prod} ÷ ${a}</strong>`,
            expected: b,
            displayAnswer: String(b),
            hint: `Ask yourself: ${a} × ? = ${prod}.`,
            solution: `Since ${a} × ${b} = ${prod}, ${prod} ÷ ${a} = ${b}.`
          };
        }
        if (mode === 'scale10') {
          const n = randInt(14, 89);
          const mult = pick([10, 100]);
          const ans = n * mult;
          return {
            mode: 'free',
            prompt: `Calculate: <strong>${n} × ${mult}</strong>`,
            expected: [ans, ans.toLocaleString()],
            displayAnswer: ans.toLocaleString(),
            hint: `Shift every digit ${mult === 10 ? '1 place' : '2 places'} to the left.`,
            solution: `${n} × ${mult} = ${ans.toLocaleString()}.`
          };
        }
        const ans = randInt(12, 85);
        const mult = pick([10, 100]);
        const start = ans * mult;
        return {
          mode: 'free',
          prompt: `Calculate: <strong>${start.toLocaleString()} ÷ ${mult}</strong>`,
          expected: ans,
          displayAnswer: String(ans),
          hint: `Shift every digit ${mult === 10 ? '1 place' : '2 places'} to the right.`,
          solution: `${start.toLocaleString()} ÷ ${mult} = ${ans}.`
        };
      }
    },

    {
      id: 'y4-recap-fractions-decimals',
      year: 4,
      gradeNum: 0,
      isRecap: true,
      domain: 'Number',
      unit: 'Year 4 Recap',
      topic: 'Fractions & Decimals (Tenths & Hundredths)',
      title: 'Fractions of amounts, equivalent fractions & tenths/hundredths',
      syllabus: 'Find fractions of quantities, recognise equivalent fractions, and write tenths and hundredths as decimals.',
      generate() {
        const mode = pick(['fracOf', 'tenthsDec', 'hundredthsDec', 'equiv']);
        if (mode === 'fracOf') {
          const d = pick([3, 4, 5, 6, 8]);
          const n = randInt(2, d - 1);
          const whole = d * randInt(4, 12);
          const ans = (whole / d) * n;
          return {
            mode: 'free',
            prompt: `Find ${fracHtml(n, d)} of <strong>${whole}</strong>.`,
            expected: ans,
            displayAnswer: String(ans),
            hint: `First divide ${whole} by ${d} to find 1/${d}, then multiply by ${n}.`,
            solution: `${whole} ÷ ${d} = ${whole / d}, and ${whole / d} × ${n} = ${ans}.`
          };
        }
        if (mode === 'tenthsDec') {
          const k = randInt(1, 9);
          const dec = `0.${k}`;
          return {
            mode: 'free',
            prompt: `Write ${fracHtml(k, 10)} as a <strong>decimal</strong>.`,
            expected: [k / 10, dec],
            displayAnswer: dec,
            hint: 'Tenths sit in the first column after the decimal point.',
            solution: `${k}/10 = ${dec}.`
          };
        }
        if (mode === 'hundredthsDec') {
          const k = pick([3, 7, 9, 13, 25, 45, 75, 82]);
          const dec = (k / 100).toFixed(2);
          return {
            mode: 'free',
            prompt: `Write ${fracHtml(k, 100)} as a <strong>decimal</strong>.`,
            expected: [k / 100, dec],
            displayAnswer: dec,
            hint: 'Divide the numerator by 100 (two decimal places).',
            solution: `${k}/100 = ${dec}.`
          };
        }
        const d = pick([2, 3, 4, 5]);
        const n = randInt(1, d - 1);
        const mult = randInt(2, 5);
        const ans = n * mult;
        return {
          mode: 'free',
          prompt: `Find the missing numerator: ${fracHtml(n, d)} = ${fracHtml('?', d * mult)}`,
          expected: ans,
          displayAnswer: String(ans),
          hint: `The denominator was multiplied by ${mult}. Multiply the numerator by ${mult} too.`,
          solution: `${n} × ${mult} = ${ans}, so ${n}/${d} = ${ans}/${d * mult}.`
        };
      }
    },

    // =====================================================================
    // ALGEBRA RECAP
    // =====================================================================
    {
      id: 'y4-recap-patterns-missing',
      year: 4,
      gradeNum: 0,
      isRecap: true,
      domain: 'Algebra',
      unit: 'Year 4 Recap',
      topic: 'Number Sequences & Missing-Number Equations',
      title: 'Continue linear sequences & solve missing-number problems',
      syllabus: 'Count in multiples (6, 7, 9, 25, 50) and use inverse operations to solve missing-number equations.',
      generate() {
        const mode = pick(['seq', 'missingAdd', 'missingMul']);
        if (mode === 'seq') {
          const step = pick([6, 7, 8, 9, 25, 50]);
          const start = randInt(12, 65);
          const terms = [start, start + step, start + 2 * step, start + 3 * step];
          const ans = start + 4 * step;
          return {
            mode: 'free',
            prompt: `Find the next number in the sequence: <strong>${terms.join(', ')}, ?</strong>`,
            expected: ans,
            displayAnswer: String(ans),
            hint: `Find the difference between consecutive terms (+${step}).`,
            solution: `Each term increases by ${step}: ${terms[3]} + ${step} = ${ans}.`
          };
        }
        if (mode === 'missingAdd') {
          const x = randInt(18, 95);
          const b = randInt(25, 120);
          const total = x + b;
          return {
            mode: 'free',
            prompt: `Find the missing number: <strong>□ + ${b} = ${total}</strong>`,
            expected: x,
            displayAnswer: String(x),
            hint: `Use the inverse operation: subtract ${b} from ${total}.`,
            solution: `${total} − ${b} = ${x}.`
          };
        }
        const x = randInt(6, 12);
        const b = randInt(4, 9);
        const prod = x * b;
        return {
          mode: 'free',
          prompt: `Find the missing number: <strong>□ × ${b} = ${prod}</strong>`,
          expected: x,
          displayAnswer: String(x),
          hint: `Use the inverse operation: divide ${prod} by ${b}.`,
          solution: `${prod} ÷ ${b} = ${x}.`
        };
      }
    },

    // =====================================================================
    // SHAPE RECAP
    // =====================================================================
    {
      id: 'y4-recap-perimeter-area',
      year: 4,
      gradeNum: 0,
      isRecap: true,
      domain: 'Shape',
      unit: 'Year 4 Recap',
      topic: 'Perimeter & Area of Rectangles',
      title: 'Calculate perimeter and area of rectangles & squares',
      syllabus: 'Measure and calculate the perimeter of rectilinear figures in cm and m; find the area of rectilinear shapes by counting squares.',
      generate() {
        const mode = pick(['perimRect', 'areaRect', 'perimSquare']);
        if (mode === 'perimRect') {
          const l = randInt(7, 18);
          const w = randInt(3, l - 1);
          const ans = 2 * (l + w);
          return {
            mode: 'free',
            prompt: `A rectangle has length <strong>${l} cm</strong> and width <strong>${w} cm</strong>. Find its <strong>perimeter</strong> in cm.`,
            expected: [ans, `${ans} cm`, `${ans}cm`],
            displayAnswer: `${ans} cm`,
            hint: 'Add all four sides: length + width + length + width.',
            solution: `Perimeter = 2 × (${l} + ${w}) = ${ans} cm.`
          };
        }
        if (mode === 'areaRect') {
          const l = randInt(5, 14);
          const w = randInt(3, 11);
          const ans = l * w;
          return {
            mode: 'free',
            prompt: `A rectangle measures <strong>${l} cm</strong> by <strong>${w} cm</strong>. Find its <strong>area</strong> in cm².`,
            expected: [ans, `${ans} cm²`, `${ans} cm2`, `${ans}cm2`],
            displayAnswer: `${ans} cm²`,
            hint: 'Multiply the length by the width.',
            solution: `Area = ${l} × ${w} = ${ans} cm².`
          };
        }
        const s = randInt(6, 19);
        const ans = 4 * s;
        return {
          mode: 'free',
          prompt: `A square has side length <strong>${s} cm</strong>. What is its <strong>perimeter</strong> in cm?`,
          expected: [ans, `${ans} cm`, `${ans}cm`],
          displayAnswer: `${ans} cm`,
          hint: 'A square has 4 equal sides.',
          solution: `Perimeter = 4 × ${s} = ${ans} cm.`
        };
      }
    },

    {
      id: 'y4-recap-angles-coords',
      year: 4,
      gradeNum: 0,
      isRecap: true,
      domain: 'Shape',
      unit: 'Year 4 Recap',
      topic: 'Angles & First-Quadrant Coordinates',
      title: 'Identify acute/obtuse angles & read coordinates (x, y)',
      syllabus: 'Identify acute and obtuse angles and compare angles up to two right angles; describe positions on a 2D grid as coordinates in the first quadrant.',
      generate() {
        const mode = pick(['angleType', 'coords', 'rightAngles']);
        if (mode === 'angleType') {
          const isAcute = Math.random() < 0.5;
          const deg = isAcute ? randInt(25, 84) : randInt(96, 168);
          const correct = isAcute ? 'Acute angle' : 'Obtuse angle';
          const options = ['Acute angle', 'Right angle', 'Obtuse angle', 'Straight line (180°)'];
          return {
            mode: 'mc',
            prompt: `An angle measures <strong>${deg}°</strong>. What type of angle is it?`,
            options,
            answerIndex: options.indexOf(correct),
            displayAnswer: correct,
            hint: 'Acute angles are less than 90°; obtuse angles are between 90° and 180°.',
            solution: `${deg}° is ${isAcute ? 'less than 90°' : 'between 90° and 180°'}, so it is an <strong>${correct}</strong>.`
          };
        }
        if (mode === 'rightAngles') {
          const isFull = Math.random() < 0.5;
          const ans = isFull ? 4 : 2;
          return {
            mode: 'free',
            prompt: `How many <strong>right angles</strong> make a <strong>${isFull ? 'full turn (360°)' : 'half turn (180°)'}</strong>?`,
            expected: ans,
            displayAnswer: String(ans),
            hint: 'One right angle is 90°.',
            solution: `${isFull ? '360°' : '180°'} ÷ 90° = ${ans} right angles.`
          };
        }
        const x = randInt(1, 9);
        const y = randInt(1, 9);
        const askX = Math.random() < 0.5;
        const ans = askX ? x : y;
        return {
          mode: 'free',
          prompt: `A point is plotted at coordinates <strong>(${x}, ${y})</strong>. What is its <strong>${askX ? 'x-coordinate (across)' : 'y-coordinate (up)'}</strong>?`,
          expected: ans,
          displayAnswer: String(ans),
          hint: 'In (x, y), the first number goes along the corridor (x) and the second goes up the stairs (y).',
          solution: `In (${x}, ${y}), the ${askX ? 'x-coordinate is ' + x : 'y-coordinate is ' + y}.`
        };
      }
    },

    // =====================================================================
    // DATA RECAP
    // =====================================================================
    {
      id: 'y4-recap-time-data',
      year: 4,
      gradeNum: 0,
      isRecap: true,
      domain: 'Data',
      unit: 'Year 4 Recap',
      topic: 'Time Conversions & Pictograms / Bar Charts',
      title: 'Convert hours/minutes, 24-hour clock & scaled pictograms',
      syllabus: 'Convert between different units of time (hours to minutes) and 12-hour/24-hour clocks; interpret scaled pictograms and bar charts.',
      generate() {
        const mode = pick(['minsToHours', 'clock24', 'pictogram']);
        if (mode === 'minsToHours') {
          const h = randInt(1, 3);
          const m = pick([15, 20, 30, 40, 45]);
          const tot = h * 60 + m;
          return {
            mode: 'free',
            prompt: `Convert <strong>${h} ${h === 1 ? 'hour' : 'hours'} ${m} minutes</strong> into <strong>minutes</strong>.`,
            expected: [tot, `${tot} mins`, `${tot} minutes`],
            displayAnswer: `${tot} minutes`,
            hint: '1 hour = 60 minutes.',
            solution: `(${h} × 60) + ${m} = ${h * 60} + ${m} = ${tot} minutes.`
          };
        }
        if (mode === 'clock24') {
          const pmHour = randInt(1, 11);
          const mins = pick(['00', '15', '30', '45']);
          const ans = `${pmHour + 12}:${mins}`;
          return {
            mode: 'free',
            prompt: `Write <strong>${pmHour}:${mins} pm</strong> in <strong>24-hour clock</strong> format (HH:MM).`,
            expected: [ans, `${pmHour + 12}${mins}`],
            displayAnswer: ans,
            hint: 'For pm times after 12:59 pm, add 12 to the hours.',
            solution: `${pmHour} + 12 = ${pmHour + 12}, so ${pmHour}:${mins} pm is ${ans}.`
          };
        }
        const scale = pick([2, 4, 5, 10]);
        const symbols = randInt(3, 8);
        const ans = scale * symbols;
        return {
          mode: 'free',
          prompt: `In a pictogram, each star symbol represents <strong>${scale} students</strong>. How many students are represented by <strong>${symbols} stars</strong>?`,
          expected: ans,
          displayAnswer: String(ans),
          hint: `Multiply the number of symbols (${symbols}) by the key (${scale}).`,
          solution: `${symbols} × ${scale} = ${ans} students.`
        };
      }
    }
  ];

  Y4_RECAP_QUESTS.forEach(q => {
    window.MASTER_QUESTION_BANK[q.id] = q;
  });
})();