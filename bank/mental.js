// =========================================================================
// mental.js — Shared Mental Arithmetic Speed Trials & Grand Boss (Years 7+)
// Requires ALL Mental Maths Gold Badges (100%) to unlock the Speed Boss
// =========================================================================

const MENTAL_CONFIG = {
  add: {
    label: '➕ Addition',
    symbol: '+',
    duration: 120,
    items: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    goldTarget: 25
  },
  sub: {
    label: '➖ Subtraction',
    symbol: '−',
    duration: 120,
    items: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    goldTarget: 25
  },
  mul: {
    label: '✖️ Times Tables',
    symbol: '×',
    duration: 120,
    items: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    goldTarget: 25
  },
  div: {
    label: '➗ Division',
    symbol: '÷',
    duration: 120,
    items: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    goldTarget: 25
  }
};

const MENTAL_MIXED_CONFIG = {
  label: '⚡ All 4 Ops • All Levels',
  symbol: '⚡',
  duration: 120,
  goldTarget: 25
};

const MENTAL_BOSS_ID = 'boss-mental';

let currentMentalOp = 'add';
let mentalBossActive = false;
let mentalBossTimerId = null;
let lastMentalPrompt = '';

let mentalTrial = {
  active: false,
  op: 'add',
  num: 1,
  timerId: null,
  remainingSec: 120,
  score: 0,
  attempted: 0,
  streak: 0,
  bestStreak: 0
};

function getMentalConfig(op) {
  if (op === 'all') return MENTAL_MIXED_CONFIG;
  return MENTAL_CONFIG[op] || MENTAL_MIXED_CONFIG;
}

function stopAllMentalTimers() {
  clearInterval(mentalTrial.timerId);
  clearInterval(mentalBossTimerId);
  mentalTrial.active = false;
  mentalBossActive = false;
}

function getMentalKey(op, num) {
  return `${op}_${num}`;
}

function getMentalRecord(op, num) {
  const key = getMentalKey(op, num);
  const rec = (state.mentalStats && state.mentalStats[key]) || { best: 0, gold: false };
  return {
    best: Number(rec.best) || 0,
    gold: Boolean(rec.gold)
  };
}

function isMentalBossDefeated() {
  if (!state.bossesDefeated) return false;
  return Boolean(state.bossesDefeated[MENTAL_BOSS_ID] || state.bossesDefeated['y8-boss-mental']);
}

function countMentalGoldBadges() {
  let goldCount = 0;
  let totalCount = 0;
  Object.entries(MENTAL_CONFIG).forEach(([op, cfg]) => {
    cfg.items.forEach(num => {
      totalCount++;
      if (getMentalRecord(op, num).gold) goldCount++;
    });
  });
  return { goldCount, totalCount };
}

function getMentalBossUnlockStatus() {
  const { goldCount, totalCount } = countMentalGoldBadges();
  const unlocked = totalCount > 0 && goldCount === totalCount;
  return { unlocked, goldCount, totalCount };
}

function setMentalOp(op) {
  if (!MENTAL_CONFIG[op]) return;
  SoundFX.click();
  currentMentalOp = op;
  renderMentalArena();
}

function renderMentalArena() {
  const summaryEl = document.getElementById('mental-gold-summary');
  const mixedBestEl = document.getElementById('mental-all-best-badge');
  const bossBannerEl = document.getElementById('mental-boss-banner');
  const gridEl = document.getElementById('mental-grid');
  if (!gridEl) return;

  const status = getMentalBossUnlockStatus();

  if (summaryEl) {
    summaryEl.textContent = `🏆 ${status.goldCount} / ${status.totalCount} Gold Badges`;
  }

  if (mixedBestEl) {
    const mixedRec = getMentalRecord('all', 'all');
    mixedBestEl.textContent = `⚡ Mixed Best: ${mixedRec.best}`;
  }

  Object.keys(MENTAL_CONFIG).forEach(op => {
    const tab = document.getElementById(`mental-tab-${op}`);
    if (!tab) return;
    tab.className = op === currentMentalOp
      ? 'mental-op-btn rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-black text-white shadow-sm transition sm:text-sm'
      : 'mental-op-btn rounded-xl px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200 hover:text-slate-900 transition sm:text-sm';
  });

  const bossDefeated = isMentalBossDefeated();
  if (bossBannerEl) {
    bossBannerEl.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border ${bossDefeated ? 'border-amber-400 bg-gradient-to-r from-amber-50 via-white to-emerald-50' : status.unlocked ? 'border-rose-300 bg-gradient-to-r from-rose-50 via-white to-amber-50' : 'border-slate-200 bg-slate-50'} px-4 py-3.5 shadow-sm">
        <div class="flex items-center gap-3">
          <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${bossDefeated ? 'bg-amber-100 ring-1 ring-amber-400' : status.unlocked ? 'bg-rose-100 ring-1 ring-rose-300' : 'bg-slate-200 ring-1 ring-slate-300'} text-xl">
            ${status.unlocked ? '⚡' : '🔒'}
          </div>
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-sm font-black text-slate-900">Chronos, The Lightning Calculator</span>
              <span class="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-slate-700 ring-1 ring-slate-200">Speed Arena • 10 HP • 2:00 Timer • +150 🪙 Gold</span>
              ${bossDefeated ? '<span class="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-black text-amber-900 ring-1 ring-amber-400">👑 Speed Crest</span>' : ''}
            </div>
            <p class="mt-0.5 text-xs text-slate-600">
              ${status.unlocked
                ? '100% Mental Mastery Achieved! Defeat 10 rapid-fire mixed mental arithmetic questions before the 2-minute clock hits zero.'
                : `Complete ALL ${status.totalCount} Mental Maths Gold Badges (${status.goldCount}/${status.totalCount} complete) across Addition, Subtraction, Times Tables & Division to unlock this Grand Boss.`}
            </p>
          </div>
        </div>
        <div>
          ${status.unlocked
            ? `<button onclick="startMentalBoss()" class="rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 px-4 py-2 text-xs font-black text-white shadow-sm transition hover:brightness-105">⚡ ${bossDefeated ? 'Rematch Speed Boss' : 'Challenge Speed Boss'}</button>`
            : `<span class="rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-slate-600 ring-1 ring-slate-300">🔒 ${status.goldCount}/${status.totalCount} Gold</span>`}
        </div>
      </div>
    `;
  }

  const cfg = MENTAL_CONFIG[currentMentalOp];
  gridEl.innerHTML = cfg.items.map(num => {
    const rec = getMentalRecord(currentMentalOp, num);
    const pct = Math.min(100, Math.round((rec.best / cfg.goldTarget) * 100));
    const titleLabel = currentMentalOp === 'mul'
      ? `${num}× Table`
      : currentMentalOp === 'div'
        ? `÷ ${num}`
        : `${cfg.symbol} ${num}`;

    return `
      <button type="button" onclick="startMentalTrial('${currentMentalOp}', ${num})"
        class="flex flex-col justify-between rounded-2xl p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md ${rec.gold
          ? 'mental-card-gold border border-amber-400 bg-gradient-to-br from-amber-50 via-yellow-50 to-amber-100/80 shadow-sm'
          : 'border border-slate-200 bg-slate-50 hover:border-teal-400 hover:bg-white'}">
        <div class="flex items-center justify-between gap-2">
          <span class="text-base font-black ${rec.gold ? 'text-amber-950' : 'text-slate-900'}">${titleLabel}</span>
          <span class="rounded-full px-2 py-0.5 text-[11px] font-black ${rec.gold
            ? 'bg-amber-300/80 text-amber-950 ring-1 ring-amber-500'
            : 'bg-slate-200 text-slate-700'}">
            ${rec.gold ? '🏆 GOLD' : `Goal: ${cfg.goldTarget}`}
          </span>
        </div>
        <div class="mt-3 space-y-1.5">
          <div class="flex items-center justify-between text-xs font-bold">
            <span class="${rec.gold ? 'text-amber-900' : 'text-slate-600'}">Best: ${rec.best} / ${cfg.goldTarget}</span>
            <span class="${rec.gold ? 'text-amber-800' : 'text-teal-700'}">2:00 ▶</span>
          </div>
          <div class="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div class="h-full transition-all ${rec.gold ? 'bg-gradient-to-r from-amber-400 to-orange-500' : 'bg-gradient-to-r from-teal-500 to-emerald-500'}" style="width: ${pct}%"></div>
          </div>
        </div>
      </button>
    `;
  }).join('');
}

function generateMentalQuestion(op, num) {
  let candidate = null;
  for (let attempt = 0; attempt < 6; attempt++) {
    if (op === 'add') {
      const a = randInt(1, 50);
      const ans = a + num;
      candidate = {
        mode: 'free',
        prompt: `${a} + ${num} = ?`,
        expected: ans,
        displayAnswer: String(ans),
        solution: `${a} + ${num} = ${ans}`,
        hint: `Count on ${num} from ${a}.`
      };
    } else if (op === 'sub') {
      const ans = randInt(1, 50);
      const a = ans + num;
      candidate = {
        mode: 'free',
        prompt: `${a} − ${num} = ?`,
        expected: ans,
        displayAnswer: String(ans),
        solution: `${a} − ${num} = ${ans}`,
        hint: `Count back ${num} from ${a}.`
      };
    } else if (op === 'mul') {
      const b = randInt(1, 12);
      const swap = Math.random() < 0.5;
      const left = swap ? b : num;
      const right = swap ? num : b;
      const ans = left * right;
      candidate = {
        mode: 'free',
        prompt: `${left} × ${right} = ?`,
        expected: ans,
        displayAnswer: String(ans),
        solution: `${left} × ${right} = ${ans}`,
        hint: `Recall your ${num} times table.`
      };
    } else {
      const ans = randInt(1, 12);
      const dividend = ans * num;
      candidate = {
        mode: 'free',
        prompt: `${dividend} ÷ ${num} = ?`,
        expected: ans,
        displayAnswer: String(ans),
        solution: `${dividend} ÷ ${num} = ${ans} (since ${ans} × ${num} = ${dividend})`,
        hint: `How many ${num}s make ${dividend}?`
      };
    }
    if (candidate.prompt !== lastMentalPrompt) break;
  }
  lastMentalPrompt = candidate.prompt;
  return candidate;
}

function startMentalTrial(op, num) {
  const isMixedAll = op === 'all' || num === 'all';
  const cfg = isMixedAll ? MENTAL_MIXED_CONFIG : MENTAL_CONFIG[op];
  if (!cfg) return;
  if (typeof guardTrialAccess === 'function' && !guardTrialAccess('Mental Maths')) return;

  SoundFX.click();
  clearInterval(sprint.timerId);
  stopAllMentalTimers();
  sprint.active = false;
  bossBattle.active = false;
  fiveADay.active = false;
  lastMentalPrompt = '';

  const prevRec = getMentalRecord(op, num);

  mentalTrial = {
    active: true,
    op,
    num,
    timerId: null,
    remainingSec: cfg.duration,
    score: 0,
    attempted: 0,
    streak: 0,
    bestStreak: 0
  };

  currentQuest = {
    id: isMixedAll ? 'mental_all_levels' : `mental_${op}_${num}`,
    title: isMixedAll
      ? '⚡ Mixed Mental Arena (All 4 Ops • All Levels)'
      : `${cfg.label} (${cfg.symbol}${num}) Speed Trial`,
    blockLabel: 'Mental Arena',
    domain: 'Number'
  };

  document.getElementById('sprint-live-bar').classList.add('hidden');
  document.getElementById('five-a-day-bar').classList.add('hidden');
  document.getElementById('boss-live-bar').classList.add('hidden');
  document.getElementById('q-mastered-banner').classList.add('hidden');
  document.getElementById('sprint-summary-body').classList.add('hidden');
  document.getElementById('boss-summary-body').classList.add('hidden');
  document.getElementById('q-feedback-box').classList.add('hidden');
  document.getElementById('mental-live-bar').classList.remove('hidden');
  document.getElementById('q-active-body').classList.remove('hidden');
  document.getElementById('q-modal-footer').classList.add('hidden');

  document.getElementById('q-title').textContent = currentQuest.title;
  document.getElementById('q-score-label').textContent = `Goal: ${cfg.goldTarget}`;
  document.getElementById('mental-best-display').textContent = `Best: ${prevRec.best}`;
  updateMentalLiveBar();

  document.getElementById('quest-modal').classList.remove('hidden');
  document.getElementById('quest-modal').classList.add('flex');

  loadNextMentalQuestion();

  mentalTrial.timerId = setInterval(() => {
    mentalTrial.remainingSec--;
    updateMentalLiveBar();
    if (mentalTrial.remainingSec <= 0) {
      endMentalTrial();
    }
  }, 1000);
}

function updateMentalLiveBar() {
  const cfg = getMentalConfig(mentalTrial.op);
  document.getElementById('mental-timer-display').textContent = formatClock(mentalTrial.remainingSec);
  document.getElementById('mental-score-display').textContent = `Score: ${mentalTrial.score} / ${cfg.goldTarget}`;
  document.getElementById('q-streak-pill').textContent = `🔥 ${mentalTrial.streak}`;
}

function loadNextMentalQuestion() {
  questionAnswered = false;
  let qOp = mentalTrial.op;
  let qNum = mentalTrial.num;

  if (qOp === 'all' || qNum === 'all') {
    const ops = Object.keys(MENTAL_CONFIG);
    qOp = pick(ops);
    qNum = pick(MENTAL_CONFIG[qOp].items);
  }

  currentQuestion = generateMentalQuestion(qOp, qNum);

  document.getElementById('q-visual').classList.add('hidden');
  document.getElementById('q-visual-wrapper').classList.add('hidden');
  document.getElementById('q-hint-box').classList.add('hidden');
  document.getElementById('q-mc-area').classList.add('hidden');
  document.getElementById('q-next-btn').classList.add('hidden');

  document.getElementById('q-prompt').innerHTML = `<div class="py-3 text-center text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">${currentQuestion.prompt}</div>`;

  const inputArea = document.getElementById('q-input-area');
  inputArea.classList.remove('hidden');
  const inp = document.getElementById('q-free-input');
  inp.value = '';
  inp.disabled = false;
  document.getElementById('q-check-btn').disabled = false;
  document.getElementById('q-format-hint').textContent = 'Type your answer and press Enter!';
  setTimeout(() => inp.focus(), 20);
}

function handleMentalAnswer(rawVal) {
  const isCorrect = checkEquivalentAnswer(rawVal, currentQuestion.expected, 'auto', 0.001);
  const fb = document.getElementById('q-feedback-box');
  fb.classList.remove('hidden');

  if (mentalBossActive) {
    bossBattle.questionsFaced++;
    if (isCorrect) {
      SoundFX.bossHit();
      sessionStreak++;
      if (sessionStreak > state.bestStreak) state.bestStreak = sessionStreak;
      const isCrit = sessionStreak >= 3;
      const dmg = isCrit ? 2 : 1;
      bossBattle.bossHp = Math.max(0, bossBattle.bossHp - dmg);
      bossBattle.hitsLanded++;
      if (isCrit) bossBattle.critsLanded++;
      triggerBossVisualHit(isCrit);
      updateBossLiveBar();
      fb.className = 'rounded-2xl bg-emerald-50 px-4 py-2.5 text-center text-sm font-black text-emerald-900 ring-1 ring-emerald-300';
      fb.textContent = isCrit ? `⚡ CRITICAL HIT (-2 HP)! ${currentQuestion.solution}` : `⚔️ HIT (-1 HP)! ${currentQuestion.solution}`;
      if (bossBattle.bossHp <= 0) {
        stopAllMentalTimers();
        setTimeout(() => finishMentalBoss(true), 350);
        return;
      }
    } else {
      SoundFX.wrong();
      sessionStreak = 0;
      bossBattle.playerHearts = Math.max(0, bossBattle.playerHearts - 1);
      triggerBossCounterAttack();
      updateBossLiveBar();
      fb.className = 'rounded-2xl bg-rose-50 px-4 py-2.5 text-center text-sm font-black text-rose-900 ring-1 ring-rose-300';
      fb.textContent = `💥 Missed! Expected ${currentQuestion.displayAnswer} (−1 ❤️)`;
      if (bossBattle.playerHearts <= 0) {
        stopAllMentalTimers();
        setTimeout(() => finishMentalBoss(false), 350);
        return;
      }
    }
    loadNextMentalBossQuestion();
    return;
  }

  mentalTrial.attempted++;
  if (isCorrect) {
    SoundFX.correct();
    mentalTrial.score++;
    mentalTrial.streak++;
    if (mentalTrial.streak > mentalTrial.bestStreak) mentalTrial.bestStreak = mentalTrial.streak;
    fb.className = 'rounded-2xl bg-emerald-50 px-4 py-2 text-center text-sm font-extrabold text-emerald-900 ring-1 ring-emerald-300';
    fb.textContent = `✓ ${currentQuestion.solution}`;
  } else {
    SoundFX.wrong();
    mentalTrial.streak = 0;
    fb.className = 'rounded-2xl bg-rose-50 px-4 py-2 text-center text-sm font-extrabold text-rose-900 ring-1 ring-rose-300';
    fb.textContent = `✕ Not quite — ${currentQuestion.solution}`;
  }
  updateMentalLiveBar();
  loadNextMentalQuestion();
}

function endMentalTrial() {
  clearInterval(mentalTrial.timerId);
  const { op, num, score, attempted, bestStreak } = mentalTrial;
  mentalTrial.active = false;

  const isMixedAll = op === 'all' || num === 'all';
  const cfg = getMentalConfig(op);
  const key = getMentalKey(op, num);
  const prev = getMentalRecord(op, num);
  const newBest = Math.max(prev.best, score);
  const isNewRecord = score > prev.best && score > 0;
  const hitGold = isMixedAll ? false : (prev.gold || score >= cfg.goldTarget);
  const newlyGold = isMixedAll ? false : (!prev.gold && score >= cfg.goldTarget);

  if (!state.mentalStats) state.mentalStats = {};
  state.mentalStats[key] = { best: newBest, gold: hitGold };

  const baseXp = score * 4 + (newlyGold ? 100 : 0);
  const baseGold = score * 2 + (newlyGold ? 50 : 0);
  if (baseXp > 0 || baseGold > 0) {
    awardXPAndGold(baseXp, baseGold, false);
  }
  saveState();
  renderDashboard();
  renderMentalArena();

  document.getElementById('mental-live-bar').classList.add('hidden');
  document.getElementById('q-active-body').classList.add('hidden');
  document.getElementById('q-modal-footer').classList.add('hidden');
  document.getElementById('sprint-summary-body').classList.remove('hidden');

  const acc = attempted ? Math.round((score / attempted) * 100) : 0;
  document.getElementById('sprint-sum-badge').textContent = newlyGold ? '🏆' : (isNewRecord || hitGold) ? '⭐' : '⚡';
  document.getElementById('sprint-summary-title').textContent = newlyGold
    ? 'NEW GOLD BADGE UNLOCKED!'
    : isMixedAll && isNewRecord
      ? 'NEW MIXED ARENA BEST!'
      : 'Speed Trial Complete!';
  document.getElementById('sprint-summary-sub').textContent = isMixedAll
    ? `Mixed Best: ${newBest} • You scored ${score} and earned +${baseXp} XP & +${baseGold} 🪙 Gold!`
    : newlyGold
      ? `You scored ${score}/${cfg.goldTarget} and earned +${baseXp} XP & +${baseGold} 🪙 Gold!`
      : `You scored ${score} (Gold target: ${cfg.goldTarget}) and earned +${baseXp} XP & +${baseGold} 🪙 Gold!`;
  document.getElementById('sum-score').textContent = isMixedAll ? `${score} (Best ${newBest})` : `${score} / ${cfg.goldTarget}`;
  document.getElementById('sum-acc').textContent = `${acc}%`;
  document.getElementById('sum-streak').textContent = String(bestStreak);
}

function startMentalBoss() {
  const status = getMentalBossUnlockStatus();
  if (!status.unlocked) {
    SoundFX.wrong();
    showToast(`🔒 Complete ALL ${status.totalCount} Mental Maths Gold Badges (${status.goldCount}/${status.totalCount}) first!`);
    return;
  }
  if (typeof guardTrialAccess === 'function' && !guardTrialAccess('Mental Speed Boss')) return;

  SoundFX.click();
  clearInterval(sprint.timerId);
  stopAllMentalTimers();
  sprint.active = false;
  fiveADay.active = false;
  mentalBossActive = true;
  lastMentalPrompt = '';

  let startHearts = 2;
  if ((state.inventory.bossExtraHearts || 0) > 0) {
    state.inventory.bossExtraHearts--;
    startHearts = 3;
    saveState();
    renderDashboard();
    showToast('❤️ Extra Boss Heart active! You enter with 3 Hearts!');
  }

  const speedBoss = {
    id: MENTAL_BOSS_ID,
    blockNum: 0,
    imgKey: 'boss_chronos',
    name: 'Chronos, The Lightning Calculator',
    arena: 'Mental Speed Arena',
    hp: 10,
    icon: '⚡',
    accent: '#f59e0b'
  };

  bossBattle = {
    active: true,
    boss: speedBoss,
    bossHp: 10,
    bossMaxHp: 10,
    playerHearts: startHearts,
    maxHearts: startHearts,
    pool: [],
    hitsLanded: 0,
    critsLanded: 0,
    questionsFaced: 0,
    lastBlockNum: 0
  };

  let bossRemainingSec = 120;
  const timerPill = document.getElementById('boss-timer-pill');
  if (timerPill) {
    timerPill.classList.remove('hidden');
    timerPill.textContent = `⏱️ ${formatClock(bossRemainingSec)}`;
  }

  document.getElementById('sprint-live-bar').classList.add('hidden');
  document.getElementById('five-a-day-bar').classList.add('hidden');
  document.getElementById('mental-live-bar').classList.add('hidden');
  document.getElementById('sprint-summary-body').classList.add('hidden');
  document.getElementById('boss-summary-body').classList.add('hidden');
  document.getElementById('q-feedback-box').classList.add('hidden');
  document.getElementById('boss-live-bar').classList.remove('hidden');
  document.getElementById('q-active-body').classList.remove('hidden');
  document.getElementById('q-modal-footer').classList.add('hidden');
  document.getElementById('q-title').textContent = '⚡ Grand Mental Calculator Boss';

  document.getElementById('quest-modal').classList.remove('hidden');
  document.getElementById('quest-modal').classList.add('flex');
  updateBossLiveBar();
  loadNextMentalBossQuestion();

  mentalBossTimerId = setInterval(() => {
    bossRemainingSec--;
    if (timerPill) timerPill.textContent = `⏱️ ${formatClock(bossRemainingSec)}`;
    if (bossRemainingSec <= 0) {
      stopAllMentalTimers();
      finishMentalBoss(false, true);
    }
  }, 1000);
}

function loadNextMentalBossQuestion() {
  const ops = Object.keys(MENTAL_CONFIG);
  const op = pick(ops);
  const num = pick(MENTAL_CONFIG[op].items);
  currentQuestion = generateMentalQuestion(op, num);

  document.getElementById('q-visual').classList.add('hidden');
  document.getElementById('q-visual-wrapper').classList.add('hidden');
  document.getElementById('q-hint-box').classList.add('hidden');
  document.getElementById('q-mc-area').classList.add('hidden');
  document.getElementById('q-next-btn').classList.add('hidden');
  document.getElementById('q-prompt').innerHTML = `<div class="py-3 text-center text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">${currentQuestion.prompt}</div>`;

  const inputArea = document.getElementById('q-input-area');
  inputArea.classList.remove('hidden');
  const inp = document.getElementById('q-free-input');
  inp.value = '';
  inp.disabled = false;
  document.getElementById('q-check-btn').disabled = false;
  document.getElementById('q-format-hint').textContent = '3+ streak deals 2× Critical Damage!';
  setTimeout(() => inp.focus(), 20);
}

function finishMentalBoss(victory, timedOut = false) {
  stopAllMentalTimers();
  bossBattle.active = false;
  document.getElementById('boss-timer-pill').classList.add('hidden');
  document.getElementById('q-active-body').classList.add('hidden');
  document.getElementById('q-modal-footer').classList.add('hidden');
  document.getElementById('boss-summary-body').classList.remove('hidden');

  if (victory) {
    SoundFX.levelUp();
    state.bossesDefeated[MENTAL_BOSS_ID] = true;
    const res = awardXPAndGold(300, 150, false);
    saveState();
    renderDashboard();
    renderMentalArena();

    document.getElementById('boss-sum-icon').textContent = '⚡';
    document.getElementById('boss-sum-title').textContent = 'Victory! Chronos Defeated!';
    document.getElementById('boss-sum-sub').textContent = `Mental Speed Arena conquered • ${bossBattle.hitsLanded} hits (${bossBattle.critsLanded} crits)`;
    document.getElementById('boss-sum-rewards').innerHTML = `
      <div class="font-extrabold text-amber-800">🏆 Mental Speed Boss Rewards:</div>
      <div>• <strong class="text-sky-800">+${res.gainedXp} XP</strong> &amp; <strong class="text-amber-800">+${res.gainedGold} 🪙 Gold</strong> awarded!</div>
      <div>• <strong class="text-amber-800">Lightning Speed Crest</strong> stamped on your Mental Arithmetic Arena!</div>
    `;
  } else {
    SoundFX.wrong();
    document.getElementById('boss-sum-icon').textContent = timedOut ? '⌛' : '💀';
    document.getElementById('boss-sum-title').textContent = timedOut ? 'Time Expired!' : 'Defeated by Chronos';
    document.getElementById('boss-sum-sub').textContent = `Chronos still had ${bossBattle.bossHp}/${bossBattle.bossMaxHp} HP left.`;
    document.getElementById('boss-sum-rewards').innerHTML = `
      <div class="font-extrabold text-rose-800">Speed Battle Debrief:</div>
      <div>• ${timedOut ? 'The 2-minute timer ran out before Chronos reached 0 HP.' : 'You ran out of Hearts during the speed battle.'}</div>
      <div>• Tip: Build a <strong>3+ answer streak</strong> to deal <strong>2× Critical Damage</strong>!</div>
    `;
  }
}