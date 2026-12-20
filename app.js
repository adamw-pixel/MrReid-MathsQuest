// =========================================================================
// app.js — Master Maths Quest RPG Engine (Year 5 – IGCSE & Custom Schools)
// Reads active curriculum settings from window.CURRICULUM_CONFIG
// =========================================================================
const ACTIVE_CFG = window.CURRICULUM_CONFIG || {};

const YEAR_CONFIG = {
  storageKey: ACTIVE_CFG.storageKey || 'mr_reid_maths_y8_v1',
  yearBadge: ACTIVE_CFG.yearBadge || 'Year 8',
  subtitle: ACTIVE_CFG.subtitle || 'Practical, Recap, Core & Extended Objectives',
  upgradeUrl: ACTIVE_CFG.upgradeUrl || 'https://gumroad.com'
};

const TEACHER_SYNC_CONFIG = {
  sheetWebhookUrl: ACTIVE_CFG.sheetWebhookUrl || 'https://script.google.com/macros/s/AKfycbzsx181JyEth90Mm_VdskpIlMcndR7CP9y9LSJYxGRAoSZ8k0u7d81OdgQ_X2RvihDU/exec',
  minIntervalMs: 20000
};

let lastTeacherSyncAt = 0;

const MASTERY_TARGET = Number(ACTIVE_CFG.masteryTarget) || 10;

window.IGCSE_QUESTS = Array.isArray(window.IGCSE_QUESTS) ? window.IGCSE_QUESTS : [];

const STORAGE_KEY = YEAR_CONFIG.storageKey;
const MS_PER_DAY = 86400000;
const TRIAL_DAYS = 14;
const TRIAL_MS = TRIAL_DAYS * MS_PER_DAY;
const YEAR_MS = 365 * MS_PER_DAY;

const LICENSE_CODES = {
  'REID-Y5-1YR': { plan: '1year', label: '1-Year Student / School License (250 / 2,000 HKD)' },
  'REID-Y5-LIFE': { plan: 'lifetime', label: 'Lifetime License (2× Annual Price)' },
  'REID-Y6-1YR': { plan: '1year', label: '1-Year Student / School License (250 / 2,000 HKD)' },
  'REID-Y6-LIFE': { plan: 'lifetime', label: 'Lifetime License (2× Annual Price)' },
  'REID-Y7-1YR': { plan: '1year', label: '1-Year Student / School License (250 / 2,000 HKD)' },
  'REID-Y7-LIFE': { plan: 'lifetime', label: 'Lifetime License (2× Annual Price)' },
  'REID-Y8-1YR': { plan: '1year', label: '1-Year Student / School License (250 / 2,000 HKD)' },
  'REID-Y8-LIFE': { plan: 'lifetime', label: 'Lifetime License (2× Annual Price)' },
  'REID-Y9-1YR': { plan: '1year', label: '1-Year Student / School License (250 / 2,000 HKD)' },
  'REID-Y9-LIFE': { plan: 'lifetime', label: 'Lifetime License (2× Annual Price)' },
  'REID-IGCSE-1YR': { plan: '1year', label: '1-Year Student / School License (250 / 2,000 HKD)' },
  'REID-IGCSE-LIFE': { plan: 'lifetime', label: 'Lifetime License (2× Annual Price)' },
  'REID-SCHOOL-VIP': { plan: 'lifetime', label: 'Home School Unlimited License' }
};

const UNIT_BADGE_STYLES = {
  0: 'background-color:#cffafe;color:#155e75;border:1px solid #67e8f9;',
  1: 'background-color:#ccfbf1;color:#115e59;border:1px solid #5eead4;',
  2: 'background-color:#e0e7ff;color:#3730a3;border:1px solid #a5b4fc;',
  3: 'background-color:#e0f2fe;color:#075985;border:1px solid #7dd3fc;',
  4: 'background-color:#d1fae5;color:#065f46;border:1px solid #6ee7b7;',
  5: 'background-color:#ede9fe;color:#5b21b6;border:1px solid #c4b5fd;',
  6: 'background-color:#ffe4e6;color:#9f1239;border:1px solid #fda4af;',
  7: 'background-color:#fef3c7;color:#92400e;border:1px solid #fcd34d;',
  8: 'background-color:#fce7f3;color:#9d174d;border:1px solid #f9a8d4;',
  9: 'background-color:#f3e8ff;color:#6b21a8;border:1px solid #d8b4fe;'
};

function isGradeBasedCourse() {
  return Boolean(window.CURRICULUM_CONFIG && window.CURRICULUM_CONFIG.useGrades);
}

function getUnitBadgeStyle(unitNum) {
  return UNIT_BADGE_STYLES[unitNum] || 'background-color:#f1f5f9;color:#1e293b;border:1px solid #cbd5e1;';
}

function getQuestTier(q) {
  if (q.isPractical) return 'practical';
  if (q.isRecap) return 'recap';
  if (q.isExtension) return 'extension';
  return 'core';
}

const BOSS_ASSET_BASE = 'https://raw.githubusercontent.com/adamw-pixel/igcse-game-assets/main/';

const DEFAULT_UNIT_BOSS_META = [
  { name: 'Arithmos, Warden of Number', title: 'Guardian of Unit 1', accent: '#0d9488', symbol: '∑', image: `${BOSS_ASSET_BASE}unit-boss-1.jpeg` },
  { name: 'Sequentia, Oracle of Patterns', title: 'Guardian of Unit 2', accent: '#4f46e5', symbol: 'uₙ', image: `${BOSS_ASSET_BASE}unit-boss-2.jpeg` },
  { name: 'Vectoris, Architect of Graphs', title: 'Guardian of Unit 3', accent: '#0284c7', symbol: 'y=mx+c', image: `${BOSS_ASSET_BASE}unit-boss-3.jpeg` },
  { name: 'Algebron, Sovereign of Equations', title: 'Guardian of Unit 4', accent: '#059669', symbol: 'x²', image: `${BOSS_ASSET_BASE}unit-boss-4.jpeg` },
  { name: 'Pythagor, Titan of Triangles', title: 'Guardian of Unit 5', accent: '#7c3aed', symbol: 'a²+b²', image: `${BOSS_ASSET_BASE}unit-boss-5.jpeg` },
  { name: 'Statistica, Seer of Data', title: 'Guardian of Unit 6', accent: '#e11d48', symbol: 'σ', image: `${BOSS_ASSET_BASE}unit-boss-6.jpeg` },
  { name: 'Chronos, Arbiter of Measure', title: 'Guardian of Unit 7', accent: '#d97706', symbol: 'Δt', image: `${BOSS_ASSET_BASE}unit-boss-7.jpeg` },
  { name: 'Trigonos, Weaver of Angles', title: 'Guardian of Unit 8', accent: '#db2777', symbol: 'sin θ', image: `${BOSS_ASSET_BASE}unit-boss-8.jpeg` },
  { name: 'Infinitus, Apex of Mastery', title: 'Guardian of Unit 9', accent: '#9333ea', symbol: '∞', image: `${BOSS_ASSET_BASE}unit-boss-9.jpeg` }
];

const HERO_COMBAT_STYLE = {
  wizard: { label: 'Arcane Bolt', accent: '#38bdf8', badge: '⚡ Arcane' },
  dragon: { label: 'Void Breath', accent: '#c084fc', badge: '🐉 Void' },
  knight: { label: 'Radiant Cleave', accent: '#fbbf24', badge: '🛡️ Aegis' },
  ninja: { label: 'Shadow Strike', accent: '#2dd4bf', badge: '🗡️ Swift' },
  archer: { label: 'Piercing Volley', accent: '#34d399', badge: '🏹 Deadeye' },
  necromancer: { label: 'Soul Lance', accent: '#f472b6', badge: '💀 Hex' }
};

function resolveCourseUnitList() {
  if (Array.isArray(ACTIVE_CFG.units) && ACTIVE_CFG.units.length > 0) {
    return ACTIVE_CFG.units;
  }
  const allQuests = Array.isArray(window.IGCSE_QUESTS) ? window.IGCSE_QUESTS : [];
  if (isGradeBasedCourse()) {
    const grades = [...new Set(
      allQuests
        .filter(q => !q.isPractical && Number(q.gradeNum) > 0)
        .map(q => Number(q.gradeNum))
    )].sort((a, b) => a - b);
    const list = grades.length > 0 ? grades : [1, 2, 3, 4, 5, 6, 7, 8, 9];
    return list.map(g => ({ id: `Grade ${g}`, label: `Grade ${g}`, unitNum: g }));
  }
  const seenUnits = new Set();
  const inferred = [];
  allQuests.forEach(q => {
    if (!q || q.isPractical || q.isRecap || !q.unit || seenUnits.has(q.unit)) return;
    seenUnits.add(q.unit);
    inferred.push({ id: q.unit, label: q.unit });
  });
  return inferred;
}

const UNIT_BOSSES = Array.isArray(ACTIVE_CFG.unitBosses) && ACTIVE_CFG.unitBosses.length > 0
  ? ACTIVE_CFG.unitBosses
  : resolveCourseUnitList().map((u, idx) => {
      const unitNum = Number(u.unitNum) || (idx + 1);
      const meta = DEFAULT_UNIT_BOSS_META[(unitNum - 1) % DEFAULT_UNIT_BOSS_META.length];
      const isGrade = Boolean(ACTIVE_CFG.useGrades);
      const labelName = u.label || u.id || (isGrade ? `Grade ${unitNum}` : `Unit ${unitNum}`);
      return {
        id: `${(ACTIVE_CFG.id || YEAR_CONFIG.yearBadge || 'course').toLowerCase().replace(/[^a-z0-9]/g, '')}-boss-u${unitNum}`,
        unitNum,
        unitName: labelName,
        name: meta.name,
        title: isGrade ? `Guardian of ${labelName}` : `Guardian of Unit ${unitNum}`,
        hp: 15,
        xpReward: 300 + idx * 50,
        goldReward: 150 + idx * 25,
        crest: `🏅 ${labelName} Champion`,
        accent: meta.accent,
        symbol: meta.symbol,
        image: meta.image
      };
    });

const ARMOURY_GOLD_PER_HOUR = 250;

function getArmouryItemCost(item) {
  const hours = Number(item?.targetHours) || 1;
  const raw = hours * ARMOURY_GOLD_PER_HOUR;
  return Math.max(25, Math.round(raw / 25) * 25);
}

const ARMOURY_ITEMS = [
  { id: 'hint-pack', type: 'consumable', icon: '💡', name: 'Hint Token (×3)', targetHours: 1.0, desc: 'Grants 3 Hint Tokens to unlock step-by-step clues during Boss Battles.' },
  { id: 'rust-scroll', type: 'consumable', icon: '🛡️', name: 'Rust Repair Scroll', targetHours: 2.8, desc: 'Instantly repairs all decayed ("rusty") points across every objective.' },
  { id: 'streak-freeze', type: 'consumable', icon: '🔥', name: 'Streak Freeze Charm', targetHours: 4.5, desc: 'Protects your active combo streak from resetting on your next wrong answer.' },
  { id: 'boss-heart', type: 'consumable', icon: '❤️', name: 'Boss Raid Extra Heart', targetHours: 6.2, desc: 'Enter any first-time Boss Battle with 3 Hearts instead of 2 (not active in Mythic Flawless mode).' },
  { id: 'title-pattern-seeker', type: 'title', titleText: '🔍 Pattern Seeker', icon: '🏷️', name: 'Hero Title: Pattern Seeker', targetHours: 8.0, desc: 'Permanent prestige title displayed on your hero card.' },
  { id: 'frame-arcane-cyan', type: 'frame', frameClass: 'ring-4 ring-cyan-400 shadow-lg shadow-cyan-500/35', icon: '🖼️', name: 'Avatar Frame: Arcane Cyan', targetHours: 9.8, desc: 'Surrounds your hero portrait with a glowing cyan border.' },
  { id: 'character-reroll', type: 'consumable', icon: '🎭', name: 'Hero Re-Roll: Change Hero', targetHours: 11.5, desc: 'Switch your Hero Class while keeping all XP, Level, Gold, and mastery!' },
  { id: 'title-myp-scholar', type: 'title', titleText: '👑 Maths Quest Scholar', icon: '👑', name: 'Prestige Title: Maths Quest Scholar', targetHours: 13.2, desc: 'Ultimate collector title for dedicated problem solvers.' },
  { id: 'frame-royal-gold', type: 'frame', frameClass: 'ring-4 ring-amber-400 shadow-xl shadow-amber-500/45', icon: '✨', name: 'Prestige Frame: Royal Gold', targetHours: 15.0, desc: 'Radiant golden aura around your hero avatar.' }
];

function createDefaultState() {
  return {
    heroClass: 'wizard',
    heroChosen: false,
    questSetupComplete: false,
    selectedQuestIds: [],
    theme: 'dark',
    soundEnabled: true,
    licenseType: 'trial',
    trialStart: null,
    licenseActivatedAt: null,
    tierFilter: 'all',
    domainFilter: 'All',
    unitFilter: 'all',
    repairOnly: false,
    bestStreak: 0,
    xp: 0,
    gold: 0,
    level: 1,
    inventory: { hintTokens: 0, streakFreezes: 0, bossExtraHearts: 0 },
    unlockedCosmetics: {},
    equippedTitle: '',
    equippedFrame: '',
    bossesDefeated: {},
    bossPrestige: {},
    bossBestTimes: {},
    weeklyBossDefeated: {},
    weeklyBossBestTimes: {},
    mentalStats: {},
    quests: {},
    mistakes: [],
    exitChecks: [],
    teacherTracking: { classCode: '', studentKey: '', displayLabel: '' }
  };
}

let state = createDefaultState();

function normalizeImportedState(parsed) {
  const base = createDefaultState();
  if (!parsed || typeof parsed !== 'object') return base;
  const hasProgress = (parsed.xp || 0) > 0 || Object.keys(parsed.quests || {}).length > 0;
  const merged = {
    ...base,
    ...parsed,
    heroClass: HERO_CLASSES[parsed.heroClass] ? parsed.heroClass : 'wizard',
    heroChosen: parsed.heroChosen !== undefined ? Boolean(parsed.heroChosen) : hasProgress,
    questSetupComplete: parsed.questSetupComplete !== undefined ? Boolean(parsed.questSetupComplete) : hasProgress,
    selectedQuestIds: Array.isArray(parsed.selectedQuestIds) ? parsed.selectedQuestIds.filter(Boolean) : [],
    theme: parsed.theme === 'light' ? 'light' : 'dark',
    soundEnabled: parsed.soundEnabled !== undefined ? Boolean(parsed.soundEnabled) : true,
    xp: Math.max(0, Number(parsed.xp) || 0),
    gold: Math.max(0, Number(parsed.gold) || 0),
    level: Math.max(1, Math.min(50, Number(parsed.level) || 1)),
    bestStreak: Math.max(0, Number(parsed.bestStreak) || 0),
    quests: (parsed.quests && typeof parsed.quests === 'object') ? { ...parsed.quests } : {},
    mentalStats: (parsed.mentalStats && typeof parsed.mentalStats === 'object') ? { ...parsed.mentalStats } : {},
    mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes.slice(0, 30) : [],
    exitChecks: Array.isArray(parsed.exitChecks) ? parsed.exitChecks.slice(0, 20) : [],
    inventory: {
      hintTokens: Math.max(0, Number(parsed.inventory?.hintTokens) || 0),
      streakFreezes: Math.max(0, Number(parsed.inventory?.streakFreezes) || 0),
      bossExtraHearts: Math.max(0, Number(parsed.inventory?.bossExtraHearts) || 0)
    },
    unlockedCosmetics: (parsed.unlockedCosmetics && typeof parsed.unlockedCosmetics === 'object') ? { ...parsed.unlockedCosmetics } : {},
    bossesDefeated: (parsed.bossesDefeated && typeof parsed.bossesDefeated === 'object') ? { ...parsed.bossesDefeated } : {},
    bossPrestige: (parsed.bossPrestige && typeof parsed.bossPrestige === 'object') ? { ...parsed.bossPrestige } : {},
    bossBestTimes: (parsed.bossBestTimes && typeof parsed.bossBestTimes === 'object') ? { ...parsed.bossBestTimes } : {},
    weeklyBossDefeated: (parsed.weeklyBossDefeated && typeof parsed.weeklyBossDefeated === 'object') ? { ...parsed.weeklyBossDefeated } : {},
    weeklyBossBestTimes: (parsed.weeklyBossBestTimes && typeof parsed.weeklyBossBestTimes === 'object') ? { ...parsed.weeklyBossBestTimes } : {},
    teacherTracking: {
      classCode: String(parsed.teacherTracking?.classCode || '').trim().toUpperCase(),
      studentKey: String(parsed.teacherTracking?.studentKey || '').trim(),
      displayLabel: String(parsed.teacherTracking?.displayLabel || '').trim()
    }
  };
  return merged;
}

function encodeSaveString(obj) {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function decodeSaveString(code) {
  const bin = atob(String(code || '').trim());
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const json = new TextDecoder().decode(bytes);
  return JSON.parse(json);
}

let currentQuest = null;
let currentQuestion = null;
let questionAnswered = false;
let sessionStreak = 0;
let resetConfirmPending = false;
let lastGeneratedPrompt = '';
let pendingHeroClass = 'wizard';
let heroPickerFromArmoury = false;
let pendingSelectedIds = new Set();

let sprint = { active: false, timerId: null, remainingSec: 0, pool: [], attempted: 0, correct: 0, streak: 0, bestStreak: 0 };
let fiveADay = { active: false, queue: [], index: 0, correct: 0, bestStreak: 0, label: '🌟 5-a-Day', isMistakeDrill: false, isExitTicket: false };
let bossBattle = {
  active: false,
  boss: null,
  isMythic: false,
  isWeekly: false,
  weekKey: null,
  bossHp: 15,
  bossMaxHp: 15,
  playerHearts: 2,
  maxHearts: 2,
  pool: [],
  hitsLanded: 0,
  questionsFaced: 0,
  startTime: 0,
  timerId: null,
  elapsedSec: 0,
  nextIntent: null
};

const preloadedImages = new Set();
function preloadImageUrl(url) {
  if (!url || preloadedImages.has(url)) return;
  preloadedImages.add(url);
  const img = new Image();
  img.decoding = 'async';
  img.src = url;
}

function getComboMultiplier(streak = sessionStreak) {
  if (streak >= 8) return 2.0;
  if (streak >= 5) return 1.5;
  if (streak >= 3) return 1.25;
  return 1.0;
}

function rollBossIntent(isMythic, hpRatio) {
  const r = Math.random();
  if (isMythic) {
    return { type: 'lethal', label: '⚡ Mythic Judgment: -1 ❤️', dmg: 1, shield: false };
  }
  if (hpRatio <= 0.5 && r < 0.45) {
    return { type: 'charged', label: '🔥 Enraged Strike: -2 ❤️', dmg: 2, shield: false };
  }
  if (r < 0.25) {
    return { type: 'guard', label: '🛡️ Hex Ward (Armor)', dmg: 1, shield: true };
  }
  return { type: 'strike', label: '⚔️ Boss Strike: -1 ❤️', dmg: 1, shield: false };
}

function ensureStudentTrackingIdentity() {
  if (!state.teacherTracking) {
    state.teacherTracking = { classCode: '', studentKey: '', displayLabel: '' };
  }
  if (!state.teacherTracking.studentKey) {
    const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
    state.teacherTracking.studentKey = `STU-${rand}`;
    saveState();
  }
  return state.teacherTracking;
}

function setStudentClassInfo(classCode, displayLabel) {
  const id = ensureStudentTrackingIdentity();
  id.classCode = String(classCode || '').trim().toUpperCase();
  id.displayLabel = String(displayLabel || '').trim() || id.studentKey;
  saveState();
  syncProgressToTeacherSheet(true);
}

function buildTeacherSyncPayload() {
  const id = ensureStudentTrackingIdentity();
  const stats = computeDomainStats();
  const activeQuests = getActiveQuests();

  let totalActive = 0;
  let totalRusty = 0;
  let masteredCount = 0;

  activeQuests.forEach(q => {
    const p = getQuestProgress(q.id);
    totalActive += p.active;
    totalRusty += p.decayedPts;
    if (p.achieved) masteredCount++;
  });

  const maxActive = Math.max(1, activeQuests.length * MASTERY_TARGET);
  const overallMasteryPct = Math.round((totalActive / maxActive) * 100);
  const unitBossesDefeated = UNIT_BOSSES.filter(b => state.bossesDefeated?.[b.id]).length;
  const totalPrestige = Object.values(state.bossPrestige || {}).reduce((sum, n) => sum + (Number(n) || 0), 0);
  const latestExit = Array.isArray(state.exitChecks) && state.exitChecks.length > 0 ? state.exitChecks[0] : null;

  return {
    course: YEAR_CONFIG.yearBadge,
    class_code: id.classCode || 'UNASSIGNED',
    student_key: id.studentKey,
    display_label: id.displayLabel || id.studentKey,
    hero_class: state.heroClass || 'wizard',
    level: state.level || 1,
    xp: state.xp || 0,
    gold: state.gold || 0,
    best_streak: state.bestStreak || 0,
    overall_mastery_pct: overallMasteryPct,
    mastered_count: masteredCount,
    total_active_quests: activeQuests.length,
    rusty_points_total: totalRusty,
    number_pct: stats.Number.activePct,
    algebra_pct: stats.Algebra.activePct,
    shape_pct: stats.Shape.activePct,
    data_pct: stats.Data.activePct,
    bosses_defeated: unitBossesDefeated,
    prestige_stars: totalPrestige,
    latest_exit_check: latestExit ? `${latestExit.score}/${latestExit.total}` : 'NONE',
    last_active_at: new Date().toISOString()
  };
}

function syncProgressToTeacherSheet(force = false) {
  const url = TEACHER_SYNC_CONFIG.sheetWebhookUrl;
  if (!url || url.startsWith('PASTE_')) return;

  const now = Date.now();
  if (!force && now - lastTeacherSyncAt < TEACHER_SYNC_CONFIG.minIntervalMs) return;
  lastTeacherSyncAt = now;

  const payload = buildTeacherSyncPayload();
  fetch(url, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  }).catch(() => {});
}

function setQuestModalGoldState(isMastered) {
  const panel = document.getElementById('quest-modal-panel');
  const banner = document.getElementById('q-mastered-banner');
  if (panel) {
    panel.classList.toggle('ring-4', isMastered);
    panel.classList.toggle('ring-amber-400', isMastered);
    panel.classList.toggle('border-2', isMastered);
    panel.classList.toggle('border-amber-400', isMastered);
    panel.style.boxShadow = isMastered
      ? '0 0 0 3px rgba(251, 191, 36, 0.55), 0 20px 40px -12px rgba(245, 158, 11, 0.35)'
      : '';
    panel.style.backgroundColor = isMastered && state.theme === 'light' ? '#fffbeb' : '';
  }
  if (banner) {
    banner.classList.toggle('hidden', !isMastered);
    if (isMastered) {
      banner.innerHTML = `🏆 <strong>${MASTERY_TARGET}/${MASTERY_TARGET} Mastered!</strong> You have answered enough questions for this section — close when ready or keep practicing for bonus XP.`;
    }
  }
}

function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function formatPromptForMistakeLog(html) {
  return String(html ?? '')
    .replace(/<span[^>]*class=["'][^"']* frac [^"']*["'][^>]*>\s*<span[^>]*>(.*?)<\/span>\s*<span[^>]*>(.*?)<\/span>\s*<\/span>/gi, '($1/$2)')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function showToast(msg) {
  const el = document.getElementById('toast-banner');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add('hidden'), 3400);
}

function ensureTrialInitialized() {
  if (state.licenseType === 'trial' && !state.trialStart) {
    state.trialStart = Date.now();
    saveState();
  }
}

function getAccessInfo() {
  if (state.licenseType === 'lifetime') {
    return { plan: 'lifetime', expired: false, daysLeft: null, label: 'Lifetime License' };
  }
  if (state.licenseType === '1year') {
    const start = Number(state.licenseActivatedAt) || Date.now();
    const elapsed = Math.max(0, Date.now() - start);
    const daysLeft = Math.max(0, Math.ceil((YEAR_MS - elapsed) / MS_PER_DAY));
    return { plan: '1year', expired: elapsed >= YEAR_MS, daysLeft, label: `1-Year License (${daysLeft}d left)` };
  }
  const startedAt = Number(state.trialStart) || Date.now();
  const elapsedMs = Math.max(0, Date.now() - startedAt);
  const daysLeft = Math.max(0, Math.ceil((TRIAL_MS - elapsedMs) / MS_PER_DAY));
  return {
    plan: 'trial',
    expired: elapsedMs >= TRIAL_MS,
    daysLeft,
    label: elapsedMs >= TRIAL_MS ? '14-Day Trial Expired' : `14-Day Trial: ${daysLeft}d left`
  };
}

function guardTrialAccess(featureLabel = 'practice') {
  const info = getAccessInfo();
  if (!info.expired) return true;
  SoundFX.wrong();
  showToast(`⏳ Your ${info.plan === '1year' ? '1-year license' : '14-day trial'} has ended. Enter a license code or upgrade to continue ${featureLabel}.`);
  openParentPortal();
  return false;
}

function redeemLicenseCode() {
  const inp = document.getElementById('license-code-input');
  if (!inp) return;
  const code = inp.value.trim().toUpperCase();
  const entry = LICENSE_CODES[code];
  if (!entry) {
    SoundFX.wrong();
    showToast('❌ Invalid license code. Check your receipt or contact Mr Reid.');
    return;
  }
  state.licenseType = entry.plan;
  state.licenseActivatedAt = Date.now();
  saveState();
  SoundFX.levelUp();
  renderDashboard();
  openParentPortal();
  showToast(`🎉 Activated: ${entry.label}!`);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      state = normalizeImportedState(JSON.parse(raw));
    }
  } catch (e) {}
  ensureTrialInitialized();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
  syncProgressToTeacherSheet(false);
}

function applyTheme() {
  const isDark = state.theme !== 'light';
  document.documentElement.classList.toggle('dark-mode', isDark);
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) btn.textContent = isDark ? '☀️ Light' : '🌙 Dark';
}

function toggleTheme() {
  SoundFX.click();
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  saveState();
  applyTheme();
  const pickerModal = document.getElementById('quest-picker-modal');
  if (pickerModal && !pickerModal.classList.contains('hidden')) {
    renderQuestPickerList();
  }
  const questMod = document.getElementById('quest-modal');
  if (questMod && !questMod.classList.contains('hidden') && currentQuest && !sprint.active && !fiveADay.active && !bossBattle.active) {
    setQuestModalGoldState(getQuestProgress(currentQuest.id).achieved);
  }
}

function getActiveQuests() {
  const all = window.IGCSE_QUESTS || [];
  if (!state.questSetupComplete || !Array.isArray(state.selectedQuestIds) || state.selectedQuestIds.length === 0) {
    return all;
  }
  const allowed = new Set(state.selectedQuestIds);
  const filtered = all.filter(q => allowed.has(q.id));
  return filtered.length > 0 ? filtered : all;
}

const PRESET_BUTTON_STYLES = {
  grades_1_5: {
    dark: { bg: '#0f3632', color: '#6ee7b7', border: '#34d399', ring: 'rgba(52, 211, 153, 0.55)' },
    light: { bg: '#d1fae5', color: '#065f46', border: '#10b981', ring: 'rgba(16, 185, 129, 0.45)' }
  },
  grades_3_6: {
    dark: { bg: '#0c3559', color: '#7dd3fc', border: '#38bdf8', ring: 'rgba(56, 189, 248, 0.6)' },
    light: { bg: '#e0f2fe', color: '#075985', border: '#0284c7', ring: 'rgba(2, 132, 199, 0.45)' }
  },
  grades_5_9: {
    dark: { bg: '#2e1a47', color: '#e9d5ff', border: '#c084fc', ring: 'rgba(192, 132, 252, 0.55)' },
    light: { bg: '#f3e8ff', color: '#581c87', border: '#9333ea', ring: 'rgba(147, 51, 234, 0.45)' }
  },
  practical_only: {
    dark: { bg: '#0e3447', color: '#67e8f9', border: '#22d3ee', ring: 'rgba(34, 211, 238, 0.55)' },
    light: { bg: '#cffafe', color: '#155e75', border: '#06b6d4', ring: 'rgba(6, 182, 212, 0.45)' }
  },
  recap_only: {
    dark: { bg: '#3d280c', color: '#fcd34d', border: '#fbbf24', ring: 'rgba(251, 191, 36, 0.55)' },
    light: { bg: '#fef3c7', color: '#92400e', border: '#f59e0b', ring: 'rgba(245, 158, 11, 0.45)' }
  },
  core_only: {
    dark: { bg: '#113537', color: '#5eead4', border: '#2dd4bf', ring: 'rgba(45, 212, 191, 0.55)' },
    light: { bg: '#ccfbf1', color: '#115e59', border: '#14b8a6', ring: 'rgba(20, 184, 166, 0.45)' }
  },
  extension_only: {
    dark: { bg: '#2e1a47', color: '#e9d5ff', border: '#c084fc', ring: 'rgba(192, 132, 252, 0.55)' },
    light: { bg: '#f3e8ff', color: '#581c87', border: '#9333ea', ring: 'rgba(147, 51, 234, 0.45)' }
  }
};

function getPresetSubset(mode) {
  const all = window.IGCSE_QUESTS || [];
  if (mode === 'all') return all;
  if (mode === 'grades_1_5') return all.filter(q => Number(q.gradeNum) >= 1 && Number(q.gradeNum) <= 5);
  if (mode === 'grades_3_6') return all.filter(q => Number(q.gradeNum) >= 3 && Number(q.gradeNum) <= 6);
  if (mode === 'grades_5_9') return all.filter(q => Number(q.gradeNum) >= 5 && Number(q.gradeNum) <= 9);
  if (mode === 'practical_only') return all.filter(q => getQuestTier(q) === 'practical');
  if (mode === 'recap_only') return all.filter(q => getQuestTier(q) === 'recap');
  if (mode === 'core_only') return all.filter(q => getQuestTier(q) === 'core');
  if (mode === 'extension_only') return all.filter(q => getQuestTier(q) === 'extension');
  return [];
}

const PRESET_LABEL_OVERRIDES = {
  practical_only: '🛠️ Practical',
  recap_only: '🔄 Recap',
  core_only: '📘 Core',
  extension_only: '✨ Extended'
};

function syncPresetButtonsUI() {
  const modal = document.getElementById('quest-picker-modal');
  if (!modal) return;

  if (isGradeBasedCourse()) {
    const g15Btn = modal.querySelector('button[onclick*="grades_1_5"]');
    const g36Btn = modal.querySelector('button[onclick*="grades_3_6"]');
    if (g15Btn && !g36Btn) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('data-igcse-preset', 'true');
      btn.setAttribute('onclick', "applyQuestPreset('grades_3_6')");
      btn.className = g15Btn.className;
      btn.textContent = '📗 Grades 3–6';
      g15Btn.insertAdjacentElement('afterend', btn);
    }
  }

  const isDark = state.theme !== 'light';
  const modeKey = isDark ? 'dark' : 'light';

  const presetButtons = Array.from(modal.querySelectorAll('button[onclick*="applyQuestPreset"]'));
  const mypGroup = presetButtons.filter(b => b.hasAttribute('data-myp-preset'));
  if (mypGroup.length >= 4) {
    const parent = mypGroup[0].parentElement;
    const order = ['recap_only', 'core_only', 'extension_only', 'practical_only'];
    order.forEach(key => {
      const found = mypGroup.find(b => (b.getAttribute('onclick') || '').includes(key));
      if (found && parent) parent.appendChild(found);
    });
  }

  presetButtons.forEach(btn => {
    const match = (btn.getAttribute('onclick') || '').match(/applyQuestPreset\(['"]([^'"]+)['"]\)/);
    if (!match) return;
    const presetMode = match[1];

    if (!btn.dataset.baseLabel) {
      const raw = PRESET_LABEL_OVERRIDES[presetMode] || btn.textContent.trim();
      btn.dataset.baseLabel = raw.replace(/\s+Only$/i, '');
    }

    const palette = PRESET_BUTTON_STYLES[presetMode];
    if (!palette) return;

    const subset = getPresetSubset(presetMode);
    const isActive = subset.length > 0 && subset.every(q => pendingSelectedIds.has(q.id));
    const themeColors = palette[modeKey];

    btn.style.backgroundColor = themeColors.bg;
    btn.style.color = themeColors.color;
    btn.style.border = `1.5px solid ${themeColors.border}`;
    btn.style.boxShadow = isActive ? `0 0 0 2.5px ${themeColors.ring}` : 'none';
    btn.style.opacity = '1';
    btn.textContent = isActive ? `✓ ${btn.dataset.baseLabel}` : btn.dataset.baseLabel;
  });
}

function openQuestPickerModal() {
  const isIgcseGrades = isGradeBasedCourse();
  document.querySelectorAll('[data-igcse-preset]').forEach(el => el.classList.toggle('hidden', !isIgcseGrades));
  document.querySelectorAll('[data-myp-preset]').forEach(el => el.classList.toggle('hidden', isIgcseGrades));

  const subEl = document.getElementById('quest-picker-sub');
  if (subEl) {
    subEl.textContent = isIgcseGrades
      ? 'Click one or more grade tiers (Grades 1–5, Grades 3–6, Grades 5–9) or toggle individual Grade 1–9 objectives.'
      : 'Combine Recap, Core, Extended, and Practical tiers freely, or toggle individual cards.';
  }

  const all = window.IGCSE_QUESTS || [];
  const initialIds = (state.selectedQuestIds && state.selectedQuestIds.length > 0)
    ? state.selectedQuestIds
    : all.map(q => q.id);
  pendingSelectedIds = new Set(initialIds);

  renderQuestPickerList();
  const modal = document.getElementById('quest-picker-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function toggleQuestSelection(id) {
  SoundFX.click();
  if (pendingSelectedIds.has(id)) {
    pendingSelectedIds.delete(id);
  } else {
    pendingSelectedIds.add(id);
  }
  renderQuestPickerList();
}

function toggleTierSelection(tier, selectAll) {
  SoundFX.click();
  const all = window.IGCSE_QUESTS || [];
  all.filter(q => getQuestTier(q) === tier).forEach(q => {
    if (selectAll) pendingSelectedIds.add(q.id);
    else pendingSelectedIds.delete(q.id);
  });
  renderQuestPickerList();
}

function toggleGradeSelection(gradeNum, selectAll) {
  SoundFX.click();
  const all = window.IGCSE_QUESTS || [];
  all.filter(q => Number(q.gradeNum) === Number(gradeNum)).forEach(q => {
    if (selectAll) pendingSelectedIds.add(q.id);
    else pendingSelectedIds.delete(q.id);
  });
  renderQuestPickerList();
}

function applyQuestPreset(mode) {
  SoundFX.click();
  const all = window.IGCSE_QUESTS || [];
  if (mode === 'all') {
    pendingSelectedIds = new Set(all.map(q => q.id));
    renderQuestPickerList();
    return;
  }
  if (mode === 'none') {
    pendingSelectedIds = new Set();
    renderQuestPickerList();
    return;
  }

  const subset = getPresetSubset(mode);
  if (subset.length === 0) {
    renderQuestPickerList();
    return;
  }

  const allEverywhereSelected = pendingSelectedIds.size === all.length && subset.length < all.length;
  if (allEverywhereSelected) {
    pendingSelectedIds = new Set(subset.map(q => q.id));
  } else {
    const allInSubsetSelected = subset.every(q => pendingSelectedIds.has(q.id));
    if (allInSubsetSelected) {
      subset.forEach(q => pendingSelectedIds.delete(q.id));
    } else {
      subset.forEach(q => pendingSelectedIds.add(q.id));
    }
  }
  renderQuestPickerList();
}

function renderQuestPickerList() {
  const listEl = document.getElementById('quest-picker-list');
  const countEl = document.getElementById('quest-picker-count-label');
  const all = window.IGCSE_QUESTS || [];
  if (!listEl) return;

  if (isGradeBasedCourse()) {
    let html = '';
    for (let g = 1; g <= 9; g++) {
      const items = all.filter(q => Number(q.gradeNum) === g);
      if (items.length === 0) continue;
      const selectedInGrade = items.filter(q => pendingSelectedIds.has(q.id)).length;
      const allInGradeSelected = selectedInGrade === items.length;

      const wrapCls = g <= 2
        ? 'border-emerald-300 bg-emerald-50/40'
        : g <= 6
          ? 'border-sky-300 bg-sky-50/40'
          : 'border-purple-300 bg-purple-50/40';
      const titleCls = g <= 2 ? 'text-emerald-950' : g <= 6 ? 'text-sky-950' : 'text-purple-950';
      const btnCls = g <= 2
        ? 'bg-emerald-600 text-white hover:bg-emerald-500'
        : g <= 6
          ? 'bg-sky-600 text-white hover:bg-sky-500'
          : 'bg-purple-600 text-white hover:bg-purple-500';
      const desc = g <= 2
        ? 'Grades 1–5 Foundation tier'
        : g <= 4
          ? 'Grades 1–5 & Grades 3–6 overlap tier'
          : g === 5
            ? 'Core crossover across Grades 1–5, 3–6 & 5–9'
            : g === 6
              ? 'Grades 3–6 & Grades 5–9 crossover tier'
              : 'Grades 5–9 Higher tier';

      const cardsHtml = items.map(q => {
        const checked = pendingSelectedIds.has(q.id);
        const borderCls = g <= 2
          ? (checked ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-400/60' : 'border-slate-300 bg-slate-50 opacity-80')
          : g <= 6
            ? (checked ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-400/60' : 'border-slate-300 bg-slate-50 opacity-80')
            : (checked ? 'border-purple-500 bg-purple-50 ring-2 ring-purple-400/60' : 'border-slate-300 bg-slate-50 opacity-80');
        const checkBg = g <= 2
          ? 'border-emerald-600 bg-emerald-600 text-white'
          : g <= 6
            ? 'border-sky-600 bg-sky-600 text-white'
            : 'border-purple-600 bg-purple-600 text-white';

        return `
          <div role="checkbox" aria-checked="${checked}" tabindex="0"
            onclick="toggleQuestSelection('${q.id}')"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleQuestSelection('${q.id}');}"
            class="flex cursor-pointer select-none items-start gap-3 rounded-2xl border-2 p-3 transition hover:shadow-md ${borderCls}">
            <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs font-black ${
              checked ? checkBg : 'border-slate-400 bg-white text-transparent'
            }">✓</span>
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-1.5">
                <span style="${getUnitBadgeStyle(g)}" class="rounded-full px-2 py-0.5 text-[10px] font-black">${escapeHtml(q.domain)} • Grade ${g}</span>
              </div>
              <div class="mt-1 text-xs font-black text-slate-900">${escapeHtml(q.title)}</div>
              <div class="mt-0.5 text-[11px] text-slate-700">${escapeHtml(q.syllabus)}</div>
            </div>
          </div>
        `;
      }).join('');

      html += `
        <div class="rounded-2xl border p-4 space-y-3 ${wrapCls}">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-sm font-black ${titleCls}">🎓 Grade ${g} Learning Objectives (${selectedInGrade}/${items.length})</h3>
              <p class="text-[11px] text-slate-600">${desc}</p>
            </div>
            <div class="flex items-center gap-1.5">
              <button type="button" onclick="toggleGradeSelection(${g}, true)" ${allInGradeSelected ? 'disabled' : ''} class="rounded-xl px-2.5 py-1 text-[11px] font-black transition ${allInGradeSelected ? 'bg-slate-200 text-slate-500 cursor-default' : btnCls}">
                Select All Grade ${g}
              </button>
              <button type="button" onclick="toggleGradeSelection(${g}, false)" ${selectedInGrade === 0 ? 'disabled' : ''} class="rounded-xl bg-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-800 hover:bg-slate-300 disabled:opacity-50">
                Clear
              </button>
            </div>
          </div>
          <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">${cardsHtml}</div>
        </div>
      `;
    }
    listEl.innerHTML = html;
    if (countEl) {
      countEl.textContent = `${pendingSelectedIds.size} of ${all.length} learning objectives selected`;
    }
    syncPresetButtonsUI();
    return;
  }

  const sections = [
    {
      tier: 'recap',
      title: '🔄 Prerequisite Recap Objectives',
      desc: 'Warm-up prior knowledge objectives before starting main units.',
      wrapCls: 'border-amber-300 bg-amber-50/40',
      titleCls: 'text-amber-950',
      btnCls: 'bg-amber-600 text-white hover:bg-amber-500'
    },
    {
      tier: 'core',
      title: '📘 Core Learning Objectives',
      desc: `Main ${YEAR_CONFIG.yearBadge} unit objectives.`,
      wrapCls: 'border-teal-300 bg-teal-50/30',
      titleCls: 'text-teal-950',
      btnCls: 'bg-teal-600 text-white hover:bg-teal-500'
    },
    {
      tier: 'extension',
      title: '✨ Extended Learning Objectives',
      desc: 'Stretch challenges for deeper mastery.',
      wrapCls: 'border-purple-300 bg-purple-50/40',
      titleCls: 'text-purple-950',
      btnCls: 'bg-purple-600 text-white hover:bg-purple-500'
    },
    {
      tier: 'practical',
      title: '🛠️ Practical Foundation Objectives',
      desc: 'Essential numeracy, algebra, shape, and data skills.',
      wrapCls: 'border-cyan-300 bg-cyan-50/40',
      titleCls: 'text-cyan-950',
      btnCls: 'bg-cyan-600 text-white hover:bg-cyan-500'
    }
  ];

  listEl.innerHTML = sections.map(sec => {
    const items = all.filter(q => getQuestTier(q) === sec.tier);
    if (items.length === 0) return '';
    const selectedInTier = items.filter(q => pendingSelectedIds.has(q.id)).length;
    const allInTierSelected = selectedInTier === items.length;

    const cardsHtml = items.map(q => {
      const checked = pendingSelectedIds.has(q.id);
      const tier = getQuestTier(q);
      const borderCls = tier === 'practical'
        ? (checked ? 'border-cyan-500 bg-cyan-50 ring-2 ring-cyan-400/60' : 'border-cyan-300 bg-cyan-50/40 opacity-80')
        : tier === 'extension'
          ? (checked ? 'border-purple-500 bg-purple-50 ring-2 ring-purple-400/60' : 'border-purple-300 bg-purple-50/40 opacity-80')
          : tier === 'recap'
            ? (checked ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-400/60' : 'border-amber-300 bg-amber-50/40 opacity-80')
            : (checked ? 'border-teal-500 bg-teal-50 ring-2 ring-teal-400/60' : 'border-slate-300 bg-slate-50 opacity-80');

      const checkBg = tier === 'practical'
        ? 'border-cyan-600 bg-cyan-600 text-white'
        : tier === 'extension'
          ? 'border-purple-600 bg-purple-600 text-white'
          : tier === 'recap'
            ? 'border-amber-600 bg-amber-600 text-white'
            : 'border-teal-600 bg-teal-600 text-white';

      const pillHtml = tier === 'practical'
        ? '<span class="rounded-full bg-cyan-200 px-2 py-0.5 text-[10px] font-black text-cyan-950 ring-1 ring-cyan-400">🛠️ PRACTICAL</span>'
        : tier === 'extension'
          ? '<span class="rounded-full bg-purple-200 px-2 py-0.5 text-[10px] font-black text-purple-950 ring-1 ring-purple-400">✨ EXTENDED</span>'
          : tier === 'recap'
            ? '<span class="rounded-full bg-amber-200 px-2 py-0.5 text-[10px] font-black text-amber-950 ring-1 ring-amber-400">🔄 RECAP</span>'
            : '<span class="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-extrabold text-slate-800">Core</span>';

      const badgeText = q.topic ? `${q.domain} • ${q.topic}` : (q.unit || q.domain);

      return `
        <div role="checkbox" aria-checked="${checked}" tabindex="0"
          onclick="toggleQuestSelection('${q.id}')"
          onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleQuestSelection('${q.id}');}"
          class="flex cursor-pointer select-none items-start gap-3 rounded-2xl border-2 p-3 transition hover:shadow-md ${borderCls}">
          <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs font-black ${
            checked ? checkBg : 'border-slate-400 bg-white text-transparent'
          }">✓</span>
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-1.5">
              <span style="${getUnitBadgeStyle(q.gradeNum)}" class="rounded-full px-2 py-0.5 text-[10px] font-black">${escapeHtml(badgeText)}</span>
              ${pillHtml}
            </div>
            <div class="mt-1 text-xs font-black text-slate-900">${escapeHtml(q.title)}</div>
            <div class="mt-0.5 text-[11px] text-slate-700">${escapeHtml(q.syllabus)}</div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="rounded-2xl border p-4 space-y-3 ${sec.wrapCls}">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-sm font-black ${sec.titleCls}">${sec.title} (${selectedInTier}/${items.length})</h3>
            <p class="text-[11px] text-slate-600">${sec.desc}</p>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" onclick="toggleTierSelection('${sec.tier}', true)" ${allInTierSelected ? 'disabled' : ''} class="rounded-xl px-2.5 py-1 text-[11px] font-black transition ${allInTierSelected ? 'bg-slate-200 text-slate-500 cursor-default' : sec.btnCls}">
              Select All ${sec.tier === 'extension' ? 'Extended' : sec.tier.charAt(0).toUpperCase() + sec.tier.slice(1)}
            </button>
            <button type="button" onclick="toggleTierSelection('${sec.tier}', false)" ${selectedInTier === 0 ? 'disabled' : ''} class="rounded-xl bg-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-800 hover:bg-slate-300 disabled:opacity-50">
              Clear
            </button>
          </div>
        </div>
        <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">${cardsHtml}</div>
      </div>
    `;
  }).join('');

  if (countEl) {
    countEl.textContent = `${pendingSelectedIds.size} of ${all.length} learning objectives selected`;
  }
  syncPresetButtonsUI();
}

function confirmQuestSelection() {
  if (pendingSelectedIds.size === 0) {
    SoundFX.wrong();
    showToast('Select at least 1 learning objective to start!');
    return;
  }
  SoundFX.levelUp();
  state.selectedQuestIds = Array.from(pendingSelectedIds);
  state.questSetupComplete = true;
  saveState();

  const modal = document.getElementById('quest-picker-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  renderDashboard();
  showToast(`🎯 ${state.selectedQuestIds.length} learning objectives active!`);
}

function getQuestProgress(id) {
  const rec = state.quests[id] || { peak: 0, active: 0, lastPracticed: 0, completions: 0 };
  let decayed = 0;
  if (rec.active > 0 && rec.lastPracticed > 0) {
    const elapsedDays = (Date.now() - rec.lastPracticed) / MS_PER_DAY;
    decayed = Math.floor(elapsedDays / 14);
  }
  const effectiveActive = Math.max(0, rec.active - decayed);
  return {
    peak: rec.peak,
    active: effectiveActive,
    decayedPts: Math.max(0, rec.peak - effectiveActive),
    completions: rec.completions,
    achieved: effectiveActive >= MASTERY_TARGET
  };
}

const GITHUB_AVATAR_BASE = 'https://raw.githubusercontent.com/adamw-pixel/igcse-game-assets/main/';
const HERO_CLASSES = {
  wizard: { name: 'Arcane Wizard', symbol: '∑', tagline: 'Master of patterns, algebra & logical proofs.', stageTitles: ['The Apprentice', 'The Journeyman', 'The Archmage', 'The High Sorcerer', 'The Ascendant Grandmaster'] },
  dragon: { name: 'Void Dragon', symbol: 'Δ', tagline: 'Guardian of geometry, polygons & spatial area.', stageTitles: ['The Cave Whelp', 'The Ruin Drake', 'The Mountain Wyvern', 'The Elder Dragon', 'The Void Behemoth'] },
  knight: { name: 'Royal Knight', symbol: '∫', tagline: 'Defender of number systems, fractions & precision.', stageTitles: ['The Farm Boy', 'The City Guard', 'The Knight Commander', 'The Royal Paladin', 'The Ascendant Champion'] },
  ninja: { name: 'Shadow Ninja', symbol: 'π', tagline: 'Swift tactician of speed trials & sequences.', stageTitles: ['The Shadow Initiate', 'The Wind Blade', 'The Shadow Master', 'The Phantom Assassin', 'The Grandmaster of Void'] },
  archer: { name: 'Marksman Archer', symbol: 'λ', tagline: 'Deadeye specialist in coordinates & percentages.', stageTitles: ['The Forest Scout', 'The Bow Striker', 'The Gale Ranger', 'The Deadeye Sentinel', 'The Ascendant Sovereign'] },
  necromancer: { name: 'Soul Necromancer', symbol: '∞', tagline: 'Wielder of extension challenges & complex puzzles.', stageTitles: ['The Grave Acolyte', 'The Hex Weaver', 'The Bone Channeler', 'The Dread Lich', 'The Ascendant Arch-Lich'] }
};

function getHeroFallbackSvg(clsKey) {
  const symbol = (HERO_CLASSES[clsKey] && HERO_CLASSES[clsKey].symbol) || '∑';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150"><rect width="120" height="150" rx="14" fill="#0f172a"/><circle cx="60" cy="68" r="44" fill="#0c4a6e" stroke="#14b8a6" stroke-width="4"/><text x="60" y="79" text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="36" fill="#fff">${symbol}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function getStageInfo(totalActive, maxActive) {
  const lvl = state.level || 1;
  const ratio = maxActive > 0 ? totalActive / maxActive : 0;
  if (ratio >= 0.85 || lvl >= 30) return { stage: 5, label: 'Stage 5 • Grandmaster' };
  if (ratio >= 0.62 || lvl >= 20) return { stage: 4, label: 'Stage 4 • Master' };
  if (ratio >= 0.40 || lvl >= 12) return { stage: 3, label: 'Stage 3 • Champion' };
  if (ratio >= 0.18 || lvl >= 5) return { stage: 2, label: 'Stage 2 • Adept' };
  return { stage: 1, label: 'Stage 1 • Initiate' };
}

function renderHeroAvatar(clsKey, stage) {
  const safeCls = HERO_CLASSES[clsKey] ? clsKey : 'wizard';
  const safeStage = Math.min(5, Math.max(1, stage || 1));
  const imgSrc = `${GITHUB_AVATAR_BASE}${safeCls}_${safeStage}.jpeg`;
  if (safeStage < 5) preloadImageUrl(`${GITHUB_AVATAR_BASE}${safeCls}_${safeStage + 1}.jpeg`);
  const fallbackSrc = getHeroFallbackSvg(safeCls);
  return `
    <div class="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-slate-900">
      <img src="${imgSrc}" alt="${safeCls}" loading="eager" class="h-full w-full object-cover object-top" onerror="this.onerror=null; this.src='${fallbackSrc}';" />
      <span class="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-amber-400 px-2 py-0.5 text-[9.5px] font-black text-slate-950 shadow">STAGE ${safeStage}</span>
    </div>
  `;
}

function openHeroPickerModal(fromArmoury = false) {
  heroPickerFromArmoury = fromArmoury;
  pendingHeroClass = HERO_CLASSES[state.heroClass] ? state.heroClass : 'wizard';
  document.getElementById('hero-picker-cancel-btn').classList.toggle('hidden', !fromArmoury);
  document.getElementById('confirm-hero-btn').textContent = fromArmoury
    ? '🎭 Confirm & Switch Hero'
    : 'Next: Choose Learning Objectives →';
  renderHeroPickerGrid();
  const modal = document.getElementById('hero-picker-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function selectPendingHero(clsKey) {
  SoundFX.click();
  pendingHeroClass = clsKey;
  renderHeroPickerGrid();
}

function renderHeroPickerGrid() {
  const grid = document.getElementById('hero-picker-grid');
  if (!grid) return;
  grid.innerHTML = Object.keys(HERO_CLASSES).map(k => {
    const cfg = HERO_CLASSES[k];
    const sel = k === pendingHeroClass;
    return `
      <button type="button" onclick="selectPendingHero('${k}')" class="flex flex-col items-center rounded-2xl p-3 text-center transition ${sel ? 'bg-teal-50 ring-2 ring-teal-500 shadow-md' : 'bg-slate-50 ring-1 ring-slate-200 hover:bg-white'}">
        <div class="h-32 w-24 overflow-hidden rounded-xl">${renderHeroAvatar(k, 1)}</div>
        <div class="mt-2 text-sm font-black text-slate-900">${cfg.name}</div>
        <div class="text-[11px] font-bold text-amber-700">${cfg.stageTitles[0]}</div>
        <p class="mt-1 text-[10px] text-slate-600">${cfg.tagline}</p>
      </button>
    `;
  }).join('');
  const selCfg = HERO_CLASSES[pendingHeroClass];
  document.getElementById('hero-picker-selected-label').innerHTML = `Selected: <span class="text-teal-700">${selCfg.name} — ${selCfg.stageTitles[0]}</span>`;
}

function confirmHeroChoice() {
  if (heroPickerFromArmoury) {
    const rerollItem = ARMOURY_ITEMS.find(x => x.id === 'character-reroll');
    const rerollCost = getArmouryItemCost(rerollItem);
    if ((state.gold || 0) < rerollCost) { SoundFX.wrong(); showToast(`${rerollCost.toLocaleString()} Gold required!`); return; }
    state.gold -= rerollCost;
  }
  state.heroClass = pendingHeroClass;
  state.heroChosen = true;
  saveState();

  const modal = document.getElementById('hero-picker-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');

  if (!heroPickerFromArmoury && !state.questSetupComplete) {
    openQuestPickerModal();
  } else {
    renderDashboard();
  }
  heroPickerFromArmoury = false;
}

function cancelHeroPicker() {
  heroPickerFromArmoury = false;
  const modal = document.getElementById('hero-picker-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

const SoundFX = (() => {
  let ctx = null;
  function tone(freq, type, duration, delay = 0, gainVal = 0.12) {
    if (!state.soundEnabled) return;
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
      gain.gain.setValueAtTime(gainVal, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + duration);
    } catch (e) {}
  }
  return {
    click: () => tone(520, 'sine', 0.06),
    correct: () => { tone(523.25, 'triangle', 0.14); tone(659.25, 'triangle', 0.14, 0.08); tone(783.99, 'triangle', 0.22, 0.16); },
    wrong: () => { tone(220, 'sawtooth', 0.18); tone(175, 'sawtooth', 0.24, 0.12); },
    levelUp: () => [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 'triangle', 0.24, i * 0.08)),
    bossHit: () => { tone(140, 'square', 0.15); tone(440, 'sawtooth', 0.2, 0.05); }
  };
})();

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  saveState();
  document.getElementById('sound-toggle-btn').textContent = state.soundEnabled ? '🔊 SFX On' : '🔇 Muted';
}

function getLevelProgress() {
  let remaining = state.xp || 0;
  let lvl = 1;
  while (lvl < 50) {
    const req = 100 + (lvl - 1) * 45;
    if (remaining >= req) { remaining -= req; lvl++; } else break;
  }
  const req = 100 + (lvl - 1) * 45;
  state.level = lvl;
  return { level: lvl, currentXp: remaining, nextXp: req, pct: Math.min(100, Math.round((remaining / req) * 100)) };
}

function awardXPAndGold(baseXp, baseGold, applyCombo = true) {
  const prevLvl = getLevelProgress().level;
  const mult = applyCombo ? getComboMultiplier(sessionStreak) : 1.0;
  const gainedXp = Math.round(baseXp * mult);
  const gainedGold = Math.round(baseGold * mult);
  state.xp = (state.xp || 0) + gainedXp;
  state.gold = (state.gold || 0) + gainedGold;
  const after = getLevelProgress();
  saveState();
  if (after.level > prevLvl) {
    SoundFX.levelUp();
    showToast(`⬆️ LEVEL UP! Hero Level ${after.level}!`);
  }
  return { gainedXp, gainedGold };
}

function getOwnedConsumableCount(itemId) {
  if (itemId === 'hint-pack') return state.inventory.hintTokens || 0;
  if (itemId === 'streak-freeze') return state.inventory.streakFreezes || 0;
  if (itemId === 'boss-heart') return state.inventory.bossExtraHearts || 0;
  return null;
}

function openArmouryModal() {
  SoundFX.click();
  document.getElementById('armoury-gold-balance').textContent = `🪙 ${state.gold || 0} Gold`;
  document.getElementById('armoury-items-grid').innerHTML = ARMOURY_ITEMS.map(item => {
    const itemCost = getArmouryItemCost(item);
    const canAfford = (state.gold || 0) >= itemCost;
    const unlocked = Boolean(state.unlockedCosmetics[item.id]);
    const ownedCount = getOwnedConsumableCount(item.id);
    return `
      <div class="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
        <div>
          <div class="flex items-center justify-between gap-2">
            <span class="text-xl">${item.icon}</span>
            <div class="flex items-center gap-1.5">
              ${ownedCount !== null ? `<span class="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-black text-teal-900">Owned: ${ownedCount}</span>` : ''}
              <span class="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-black text-amber-900">🪙 ${itemCost}</span>
            </div>
          </div>
          <div class="mt-1.5 text-sm font-black text-slate-900">${item.name}</div>
          <p class="mt-1 text-xs text-slate-600">${item.desc}</p>
        </div>
        <button onclick="buyArmouryItem('${item.id}')" ${canAfford || unlocked ? '' : 'disabled'} class="w-full rounded-xl ${canAfford || unlocked ? 'bg-amber-500 text-white hover:bg-amber-600' : 'bg-slate-200 text-slate-500 cursor-not-allowed'} py-2 text-xs font-black transition">
          ${unlocked ? 'Equip Cosmetic' : `Buy for ${itemCost} Gold`}
        </button>
      </div>
    `;
  }).join('');
  const m = document.getElementById('armoury-modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeArmouryModal() {
  const m = document.getElementById('armoury-modal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function buyArmouryItem(id) {
  const item = ARMOURY_ITEMS.find(x => x.id === id);
  if (!item) return;
  const itemCost = getArmouryItemCost(item);
  if (item.type !== 'consumable' && state.unlockedCosmetics[id]) {
    if (item.type === 'title') state.equippedTitle = item.titleText;
    if (item.type === 'frame') state.equippedFrame = item.frameClass;
    saveState();
    renderDashboard();
    showToast(`Equipped ${item.name}!`);
    return;
  }
  if ((state.gold || 0) < itemCost) { SoundFX.wrong(); return; }
  if (item.id === 'character-reroll') {
    closeArmouryModal();
    openHeroPickerModal(true);
    return;
  }
  state.gold -= itemCost;
  if (item.id === 'hint-pack') state.inventory.hintTokens += 3;
  else if (item.id === 'streak-freeze') state.inventory.streakFreezes += 1;
  else if (item.id === 'boss-heart') state.inventory.bossExtraHearts += 1;
  else if (item.id === 'rust-scroll') {
    Object.keys(state.quests).forEach(qid => { state.quests[qid].lastPracticed = Date.now(); });
  } else {
    state.unlockedCosmetics[id] = true;
    if (item.type === 'title') state.equippedTitle = item.titleText;
    if (item.type === 'frame') state.equippedFrame = item.frameClass;
  }
  SoundFX.levelUp();
  saveState();
  renderDashboard();
  openArmouryModal();
  showToast(`Purchased ${item.name}!`);
}

function getUnitBossStatus(boss) {
  const activeQuests = getActiveQuests();
  const unitQuests = activeQuests.filter(q => {
    if (isGradeBasedCourse()) {
      return !q.isPractical && Number(q.gradeNum) === Number(boss.unitNum);
    }
    if (q.isPractical || q.isRecap) return false;
    if (boss.unitName && q.unit) return q.unit === boss.unitName;
    return Number(q.gradeNum) === Number(boss.unitNum);
  });
  const totalInUnit = unitQuests.length;
  const masteredInUnit = unitQuests.filter(q => getQuestProgress(q.id).achieved).length;
  const unlocked = totalInUnit > 0 && masteredInUnit === totalInUnit;
  const defeated = Boolean(state.bossesDefeated && state.bossesDefeated[boss.id]);
  return { unlocked, defeated, masteredInUnit, totalInUnit, unitQuests };
}

function getBossPortraitSvg(boss) {
  const fallbackSvg = `<svg viewBox="0 0 110 110" class="h-24 w-24 shrink-0 rounded-2xl shadow-md sm:h-28 sm:w-28">
    <defs>
      <radialGradient id="bg-${boss.id}" cx="50%" cy="40%" r="65%">
        <stop offset="0%" stop-color="${boss.accent}" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </radialGradient>
    </defs>
    <rect width="110" height="110" rx="18" fill="url(#bg-${boss.id})" stroke="#f59e0b" stroke-width="3"/>
    <polygon points="55,14 92,38 92,76 55,96 18,76 18,38" fill="none" stroke="#ffffff" stroke-opacity="0.28" stroke-width="2"/>
    <text x="55" y="64" text-anchor="middle" font-family="Georgia,serif" font-weight="900" font-size="26" fill="#ffffff">${escapeHtml(boss.symbol)}</text>
  </svg>`;

  if (!boss.image) return fallbackSvg;
  preloadImageUrl(boss.image);

  const fallbackUrl = `data:image/svg+xml;utf8,${encodeURIComponent(fallbackSvg)}`;
  return `<img src="${escapeHtml(boss.image)}" alt="${escapeHtml(boss.name)}" loading="eager" class="h-24 w-24 shrink-0 rounded-2xl object-cover object-top shadow-md ring-2 ring-amber-400/70 sm:h-28 sm:w-28" onerror="this.onerror=null;this.src='${fallbackUrl}';" />`;
}

function getCurrentWeekKey() {
  const now = new Date();
  const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

function getWeeklyBossConfig() {
  const weekKey = getCurrentWeekKey();
  let hash = 0;
  for (let i = 0; i < weekKey.length; i++) {
    hash = ((hash << 5) - hash) + weekKey.charCodeAt(i);
    hash |= 0;
  }
  const titles = Array.isArray(ACTIVE_CFG.weeklyBossTitles) && ACTIVE_CFG.weeklyBossTitles.length > 0
    ? ACTIVE_CFG.weeklyBossTitles
    : [
        'Chronos, The Weekly Overlord',
        'Valkyrie of the Mixed Gauntlet',
        'Apex Construct of All Strands',
        'Sovereign of the Weekly Trial',
        'Nemesis of Precision',
        `Archon of ${YEAR_CONFIG.yearBadge} Mastery`
      ];
  const idx = Math.abs(hash) % titles.length;
  return {
    id: `weekly-${weekKey}`,
    weekKey,
    unitNum: 0,
    unitName: `Weekly Boss • ${weekKey}`,
    name: titles[idx],
    title: '15-Question Mixed Challenge (All Active Objectives)',
    hp: 15,
    xpReward: 500,
    goldReward: 250,
    crest: `🏆 Weekly Champion (${weekKey})`,
    accent: '#4f46e5',
    symbol: '★15',
    image: `${BOSS_ASSET_BASE}weekly-boss.jpeg`
  };
}

function getBossAvatarFrameClass() {
  if (state.equippedFrame) return state.equippedFrame;
  const totalPrestige = Object.values(state.bossPrestige || {}).reduce((s, n) => s + (Number(n) || 0), 0);
  if (totalPrestige > 0) return 'boss-frame-mythic';
  const defeatedCount = UNIT_BOSSES.filter(b => state.bossesDefeated?.[b.id]).length;
  if (defeatedCount >= 6) return 'boss-frame-6';
  if (defeatedCount >= 1) return `boss-frame-${defeatedCount}`;
  return 'ring-2 ring-teal-500/40';
}

function renderUnitBossArena() {
  const grid = document.getElementById('unit-bosses-grid');
  const summaryEl = document.getElementById('unit-bosses-summary');
  const weeklyBanner = document.getElementById('weekly-boss-banner');
  if (!grid) return;

  const isGrade = isGradeBasedCourse();
  const groupNoun = isGrade ? 'Grade' : 'Unit';

  let defeatedCount = 0;
  UNIT_BOSSES.forEach(b => { if (state.bossesDefeated?.[b.id]) defeatedCount++; });
  if (summaryEl) {
    summaryEl.textContent = UNIT_BOSSES.length > 0
      ? `👑 ${defeatedCount} / ${UNIT_BOSSES.length} ${groupNoun} Guardians Defeated`
      : '👑 Weekly Boss Arena';
  }

  if (weeklyBanner) {
    const wb = getWeeklyBossConfig();
    const wDefeated = Boolean(state.weeklyBossDefeated?.[wb.weekKey]);
    const wBest = state.weeklyBossBestTimes?.[wb.weekKey];
    const wStars = Number(state.bossPrestige?.[wb.id]) || 0;
    const starStr = wStars > 0 ? (wStars <= 5 ? '★'.repeat(wStars) : `★×${wStars}`) : '';
    weeklyBanner.innerHTML = `
      <div class="flex flex-col justify-between gap-4 rounded-3xl border-2 ${wDefeated ? 'border-fuchsia-400 bg-gradient-to-r from-fuchsia-50 via-white to-amber-50' : 'border-indigo-400 bg-gradient-to-r from-indigo-50 via-white to-teal-50'} p-4 sm:flex-row sm:items-center">
        <div class="flex items-center gap-3.5">
          ${getBossPortraitSvg(wb)}
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="rounded-full bg-indigo-600 px-2.5 py-0.5 text-[10px] font-black text-white">🗓️ WEEKLY BOSS (${wb.weekKey})</span>
              ${wDefeated ? `<span class="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black text-emerald-900">✅ Cleared</span>` : ''}
              ${starStr ? `<span class="rounded-full bg-fuchsia-200 px-2 py-0.5 text-[10px] font-black text-fuchsia-950">${starStr} Mythic</span>` : ''}
              ${wBest ? `<span class="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-black text-slate-800">⏱️ Best: ${formatClock(wBest)}</span>` : ''}
            </div>
            <h3 class="text-base font-black text-slate-900">${escapeHtml(wb.name)}</h3>
            <p class="text-xs font-semibold text-slate-600">15 mixed questions across all active ${escapeHtml(YEAR_CONFIG.yearBadge)} objectives • ${wDefeated ? '<strong>Mythic Rematch:</strong> 1 Heart (Flawless Victory) for ★ Prestige Star!' : 'Reward: +500 XP & +250 Gold'}</p>
          </div>
        </div>
        <button type="button" onclick="startWeeklyBoss()" class="shrink-0 rounded-2xl ${wDefeated ? 'bg-gradient-to-r from-fuchsia-600 to-amber-500' : 'bg-gradient-to-r from-indigo-600 to-teal-600'} px-5 py-2.5 text-xs font-black text-white shadow-md transition hover:brightness-105">
          ${wDefeated ? '⭐ Mythic Flawless Rematch' : '⚔️ Challenge Weekly Boss'}
        </button>
      </div>
    `;
  }

  grid.innerHTML = UNIT_BOSSES.map(boss => {
    const st = getUnitBossStatus(boss);
    const stars = Number(state.bossPrestige?.[boss.id]) || 0;
    const starStr = stars > 0 ? (stars <= 5 ? '★'.repeat(stars) : `★×${stars}`) : '';
    const bestSec = state.bossBestTimes?.[boss.id];
    const badgeLabel = isGrade ? `Grade ${boss.unitNum} Boss` : `Unit ${boss.unitNum} Boss`;

    const cardCls = st.defeated
      ? 'border-2 border-amber-400 bg-gradient-to-br from-amber-50 via-white to-emerald-50'
      : st.unlocked
        ? 'border-2 border-rose-400 bg-gradient-to-br from-rose-50 via-white to-amber-50 shadow-md'
        : 'border border-slate-200 bg-slate-50';

    return `
      <div class="flex flex-col justify-between rounded-3xl p-4 transition ${cardCls} space-y-3">
        <div class="flex items-center gap-3.5">
          ${getBossPortraitSvg(boss)}
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-1.5">
              <span style="${getUnitBadgeStyle(boss.unitNum)}" class="rounded-full px-2.5 py-0.5 text-[10px] font-black">${badgeLabel}</span>
              ${st.defeated ? `<span class="rounded-full bg-amber-200 px-2 py-0.5 text-[10px] font-black text-amber-950">${escapeHtml(boss.crest)}</span>` : ''}
              ${starStr ? `<span class="rounded-full bg-fuchsia-200 px-2 py-0.5 text-[10px] font-black text-fuchsia-950">${starStr}</span>` : ''}
            </div>
            <h4 class="mt-1 text-sm font-black text-slate-900">${escapeHtml(boss.name)}</h4>
            <p class="text-[11px] font-bold text-slate-600">${escapeHtml(boss.title)}</p>
            ${bestSec ? `<div class="mt-1 text-[10.5px] font-black text-indigo-700">⏱️ Speedrun PB: ${formatClock(bestSec)}</div>` : ''}
          </div>
        </div>

        <div class="space-y-1.5 border-t border-slate-200/80 pt-2.5">
          <div class="flex items-center justify-between text-[11px] font-extrabold">
            <span class="text-slate-600">${escapeHtml(boss.unitName)}</span>
            <span class="${st.unlocked ? 'text-emerald-700' : 'text-slate-600'}">${st.masteredInUnit}/${st.totalInUnit} Mastered (${MASTERY_TARGET}/${MASTERY_TARGET})</span>
          </div>
          ${st.totalInUnit === 0
            ? `<div class="rounded-xl bg-slate-200 px-3 py-2 text-center text-xs font-bold text-slate-600">No active objectives in ${groupNoun} ${boss.unitNum}</div>`
            : st.unlocked
              ? `<button type="button" onclick="startUnitBoss('${boss.id}')" class="w-full rounded-xl ${st.defeated ? 'bg-gradient-to-r from-fuchsia-600 to-amber-500' : 'bg-gradient-to-r from-rose-600 to-amber-500'} py-2 text-xs font-black text-white shadow-sm transition hover:brightness-105">${st.defeated ? '⭐ Mythic Rematch (Flawless 1❤️)' : '⚔️ Challenge Guardian (15 Qs)'}</button>`
              : `<div class="rounded-xl bg-white px-3 py-2 text-center text-xs font-extrabold text-slate-600 ring-1 ring-slate-200">🔒 Master all ${groupNoun} ${boss.unitNum} objectives (${MASTERY_TARGET}/${MASTERY_TARGET}) to unlock</div>`}
        </div>
      </div>
    `;
  }).join('');
}

function ensureBossSummaryActions() {
  const sumBody = document.getElementById('boss-summary-body');
  if (!sumBody || document.getElementById('boss-summary-actions')) return;
  const wrap = document.createElement('div');
  wrap.id = 'boss-summary-actions';
  wrap.className = 'mt-4 flex flex-wrap items-center justify-center gap-2.5';
  wrap.innerHTML = `
    <button type="button" id="boss-retry-btn" onclick="retryLastBossBattle()" class="rounded-2xl bg-rose-600 px-4 py-2.5 text-xs font-black text-white shadow-sm hover:bg-rose-500">⚔️ Retry Boss</button>
    <button type="button" id="boss-weakest-btn" onclick="practiceWeakestBossObjective()" class="hidden rounded-2xl bg-teal-600 px-4 py-2.5 text-xs font-black text-white shadow-sm hover:bg-teal-500">🎯 Practice Weakest Objective</button>
    <button type="button" onclick="closeQuestModal()" class="rounded-2xl bg-slate-800 px-4 py-2.5 text-xs font-black text-white hover:bg-slate-700">Return to Arena</button>
  `;
  sumBody.appendChild(wrap);
}

function retryLastBossBattle() {
  const boss = bossBattle.boss;
  if (!boss) return closeQuestModal();
  if (bossBattle.isWeekly) return startWeeklyBoss();
  return startUnitBoss(boss.id);
}

function practiceWeakestBossObjective() {
  const pool = Array.isArray(bossBattle.pool) ? bossBattle.pool : [];
  if (pool.length === 0) return closeQuestModal();
  const sorted = [...pool].sort((a, b) => getQuestProgress(a.id).active - getQuestProgress(b.id).active);
  closeQuestModal();
  openQuest(sorted[0].id);
}

function launchBossBattle(boss, pool, isMythic, isWeekly = false) {
  if (!guardTrialAccess('Boss Battles')) return;
  SoundFX.click();
  setQuestModalGoldState(false);
  clearInterval(sprint.timerId);
  clearInterval(bossBattle.timerId);
  if (typeof stopAllMentalTimers === 'function') {
    stopAllMentalTimers();
  } else {
    if (typeof mentalTrial !== 'undefined') { clearInterval(mentalTrial.timerId); mentalTrial.active = false; }
    if (typeof mentalBossTimerId !== 'undefined') clearInterval(mentalBossTimerId);
    if (typeof mentalBossActive !== 'undefined') mentalBossActive = false;
  }
  sprint.active = false;
  fiveADay.active = false;

  let startHearts = isMythic ? 1 : 2;
  if (!isMythic && (state.inventory.bossExtraHearts || 0) > 0) {
    state.inventory.bossExtraHearts--;
    startHearts = 3;
    saveState();
    renderDashboard();
    showToast('❤️ Extra Boss Heart active! You enter with 3 Hearts!');
  } else if (isMythic) {
    showToast('⭐ MYTHIC MODE: Flawless Victory required (1 Heart)! Win to earn a ★ Prestige Star!');
  }

  bossBattle = {
    active: true,
    boss,
    isMythic,
    isWeekly,
    weekKey: isWeekly ? boss.weekKey : null,
    bossHp: boss.hp,
    bossMaxHp: boss.hp,
    playerHearts: startHearts,
    maxHearts: startHearts,
    pool,
    hitsLanded: 0,
    questionsFaced: 0,
    startTime: Date.now(),
    elapsedSec: 0,
    timerId: null,
    nextIntent: rollBossIntent(isMythic, 1)
  };

  ['sprint-live-bar', 'five-a-day-bar', 'mental-live-bar', 'q-mastered-banner', 'sprint-summary-body', 'boss-summary-body'].forEach(id => {
    document.getElementById(id)?.classList.add('hidden');
  });

  const timerPill = document.getElementById('boss-timer-pill');
  if (timerPill) {
    timerPill.textContent = '⏱️ 00:00';
    timerPill.classList.remove('hidden');
  }
  bossBattle.timerId = setInterval(() => {
    if (!bossBattle.active) return;
    bossBattle.elapsedSec = Math.floor((Date.now() - bossBattle.startTime) / 1000);
    if (timerPill) timerPill.textContent = `⏱️ ${formatClock(bossBattle.elapsedSec)}`;
  }, 1000);

  document.getElementById('boss-live-bar').classList.remove('hidden');
  document.getElementById('boss-live-bar').classList.add('flex');
  document.getElementById('q-active-body').classList.remove('hidden');
  document.getElementById('q-modal-footer').classList.remove('hidden');

  const unitBadge = document.getElementById('q-unit-badge');
  unitBadge.textContent = isMythic ? `⭐ MYTHIC • ${boss.unitName}` : `⚔️ ${boss.unitName}`;
  unitBadge.setAttribute('style', getUnitBadgeStyle(boss.unitNum));
  document.getElementById('q-title').textContent = isMythic ? `⭐ ${boss.name} (Mythic)` : boss.name;
  document.getElementById('q-score-label').textContent = `Boss HP: ${boss.hp}/${boss.hp}`;
  document.getElementById('q-syllabus-foot').textContent = isMythic
    ? '⭐ Flawless Mode: 15 correct answers with 0 mistakes! Hints require Armoury Hint Tokens.'
    : '⚔️ Answer 15 questions to defeat the boss! Hints require Armoury Hint Tokens.';

  updateBossHintButton();

  const m = document.getElementById('quest-modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
  updateBossLiveBar();

  const heroCfg = HERO_CLASSES[state.heroClass] || HERO_CLASSES.wizard;
  const combatStyle = HERO_COMBAT_STYLE[state.heroClass] || HERO_COMBAT_STYLE.wizard;
  window.BossArena?.open({
    bossName: boss.name,
    bossAvatarHtml: getBossPortraitSvg(boss),
    playerName: `${heroCfg.name} (${combatStyle.badge})`,
    bossHp: bossBattle.bossHp,
    bossMaxHp: bossBattle.bossMaxHp,
    playerHp: bossBattle.playerHearts,
    playerMaxHp: bossBattle.maxHearts,
    mirrorBoss: false
  });

  loadNextQuestion();
}

function startUnitBoss(bossId) {
  const boss = UNIT_BOSSES.find(b => b.id === bossId);
  if (!boss) return;
  const st = getUnitBossStatus(boss);
  const groupNoun = isGradeBasedCourse() ? 'Grade' : 'Unit';
  if (!st.unlocked || st.unitQuests.length === 0) {
    SoundFX.wrong();
    showToast(`🔒 Master all active ${groupNoun} ${boss.unitNum} objectives (${MASTERY_TARGET}/${MASTERY_TARGET}) first!`);
    return;
  }
  launchBossBattle(boss, st.unitQuests, st.defeated, false);
}

function startWeeklyBoss() {
  const pool = getActiveQuests();
  if (pool.length === 0) {
    SoundFX.wrong();
    showToast('Select at least 1 active objective first!');
    return;
  }
  const wb = getWeeklyBossConfig();
  const alreadyDefeated = Boolean(state.weeklyBossDefeated?.[wb.weekKey]);
  launchBossBattle(wb, pool, alreadyDefeated, true);
}

function updateBossHintButton() {
  const btn = document.getElementById('q-hint-btn');
  if (!btn) return;
  if (bossBattle.active) {
    const tokens = state.inventory.hintTokens || 0;
    btn.textContent = tokens > 0 ? `💡 Use Hint Token (${tokens})` : '🔒 Hint (Buy in Armoury)';
  } else {
    btn.textContent = '💡 Hint';
  }
}

function recordMistakeEntry(questObj, questionObj, userAnswerText, overrideTitle = null) {
  const promptText = formatPromptForMistakeLog(questionObj.prompt);
  const existingIdx = state.mistakes.findIndex(
    m => m.prompt === promptText && m.questTitle === (overrideTitle || questObj?.title || 'Practice Question')
  );
  if (existingIdx !== -1) {
    const existing = state.mistakes[existingIdx];
    existing.userAnswer = userAnswerText;
    existing.timestamp = Date.now();
    state.mistakes.splice(existingIdx, 1);
    state.mistakes.unshift(existing);
    saveState();
    return;
  }
  state.mistakes.unshift({
    questId: questObj?.id || null,
    questTitle: overrideTitle || questObj?.title || 'Practice Question',
    unit: questObj?.topic ? `${questObj.domain} • ${questObj.topic}` : (questObj?.unit || questObj?.domain || ''),
    prompt: promptText,
    userAnswer: userAnswerText,
    correctAnswer: questionObj.displayAnswer,
    solution: formatPromptForMistakeLog(questionObj.solution),
    timestamp: Date.now(),
    practicedCount: 0
  });
  state.mistakes = state.mistakes.slice(0, 30);
  saveState();
}

function handleUnitBossResult(isCorrect, chosenText) {
  questionAnswered = true;
  bossBattle.questionsFaced++;
  const fb = document.getElementById('q-feedback-box');
  fb.classList.remove('hidden');

  const intent = bossBattle.nextIntent || rollBossIntent(bossBattle.isMythic, bossBattle.bossHp / Math.max(1, bossBattle.bossMaxHp));
  const combatStyle = HERO_COMBAT_STYLE[state.heroClass] || HERO_COMBAT_STYLE.wizard;

  if (isCorrect) {
    SoundFX.bossHit();
    sessionStreak++;
    if (sessionStreak > (state.bestStreak || 0)) state.bestStreak = sessionStreak;
    const dmgToBoss = intent.shield ? 0 : 1;
    bossBattle.bossHp = Math.max(0, bossBattle.bossHp - dmgToBoss);
    bossBattle.hitsLanded += dmgToBoss;
    bossBattle.nextIntent = rollBossIntent(bossBattle.isMythic, bossBattle.bossHp / Math.max(1, bossBattle.bossMaxHp));
    triggerBossVisualHit(intent.shield ? 'BLOCKED' : `-${dmgToBoss} HP`);
    updateBossLiveBar();
    document.getElementById('q-score-label').textContent = `Boss HP: ${bossBattle.bossHp}/${bossBattle.bossMaxHp}`;

    fb.className = 'rounded-2xl p-4 text-xs leading-relaxed ring-1 ring-emerald-400';
    fb.setAttribute('style', 'background-color:#ecfdf5;color:#064e3b;');
    fb.innerHTML = intent.shield
      ? `<div style="color:#065f46;" class="text-sm font-black">🛡️ ${combatStyle.label} absorbed by Hex Ward! (0 HP dmg • ${bossBattle.bossHp} left)</div><div class="mt-1">${currentQuestion.solution}</div>`
      : `<div style="color:#065f46;" class="text-sm font-black">⚔️ ${combatStyle.label} DIRECT HIT! (−1 Boss HP • ${bossBattle.bossHp} left)</div><div class="mt-1">${currentQuestion.solution}</div>`;

    if (bossBattle.bossHp <= 0) {
      setTimeout(() => finishUnitBoss(true), 600);
      return;
    }
  } else {
    SoundFX.wrong();
    sessionStreak = 0;
    const dmgToPlayer = intent.dmg || 1;
    bossBattle.playerHearts = Math.max(0, bossBattle.playerHearts - dmgToPlayer);
    bossBattle.nextIntent = rollBossIntent(bossBattle.isMythic, bossBattle.bossHp / Math.max(1, bossBattle.bossMaxHp));
    triggerBossCounterAttack(`-${dmgToPlayer} ❤️`);
    updateBossLiveBar();
    recordMistakeEntry(
      currentQuest,
      currentQuestion,
      chosenText,
      `Boss (${bossBattle.boss.name}): ${currentQuest?.title || bossBattle.boss.unitName}`
    );

    fb.className = 'rounded-2xl p-4 text-xs leading-relaxed ring-1 ring-rose-400';
    fb.setAttribute('style', 'background-color:#fff1f2;color:#881337;');
    fb.innerHTML = `<div style="color:#9f1239;" class="text-sm font-black">💥 ${escapeHtml(intent.label)}! • Answer: ${currentQuestion.displayAnswer}</div><div class="mt-1">${currentQuestion.solution}</div>`;

    if (bossBattle.playerHearts <= 0) {
      setTimeout(() => finishUnitBoss(false), 600);
      return;
    }
  }

  document.getElementById('q-streak-pill').textContent = `🔥 ${sessionStreak}`;
  document.getElementById('q-next-btn').classList.remove('hidden');
}

function finishUnitBoss(victory) {
  const boss = bossBattle.boss;
  const wasMythic = bossBattle.isMythic;
  const wasWeekly = bossBattle.isWeekly;
  const clearTime = Math.max(1, Math.floor((Date.now() - bossBattle.startTime) / 1000));
  clearInterval(bossBattle.timerId);
  bossBattle.active = false;
  updateBossHintButton();
  ensureBossSummaryActions();

  document.getElementById('boss-timer-pill')?.classList.add('hidden');
  document.getElementById('boss-live-bar').classList.add('hidden');
  document.getElementById('q-active-body').classList.add('hidden');
  document.getElementById('q-modal-footer').classList.add('hidden');
  document.getElementById('boss-summary-body').classList.remove('hidden');

  const weakestBtn = document.getElementById('boss-weakest-btn');
  if (weakestBtn) weakestBtn.classList.toggle('hidden', victory);

  if (victory) {
    SoundFX.levelUp();

    let isNewPB = false;
    if (wasWeekly) {
      state.weeklyBossDefeated[boss.weekKey] = true;
      const prevBest = state.weeklyBossBestTimes[boss.weekKey];
      if (!prevBest || clearTime < prevBest) {
        state.weeklyBossBestTimes[boss.weekKey] = clearTime;
        isNewPB = true;
      }
    } else {
      state.bossesDefeated[boss.id] = true;
      const prevBest = state.bossBestTimes[boss.id];
      if (!prevBest || clearTime < prevBest) {
        state.bossBestTimes[boss.id] = clearTime;
        isNewPB = true;
      }
    }

    if (wasMythic) {
      state.bossPrestige[boss.id] = (Number(state.bossPrestige[boss.id]) || 0) + 1;
    }

    const xpAmt = wasMythic ? Math.round(boss.xpReward * 1.35) : boss.xpReward;
    const goldAmt = wasMythic ? Math.round(boss.goldReward * 1.35) : boss.goldReward;
    const res = awardXPAndGold(xpAmt, goldAmt, false);
    saveState();
    syncProgressToTeacherSheet(true);
    renderDashboard();

    document.getElementById('boss-sum-icon').textContent = wasMythic ? '⭐' : '👑';
    document.getElementById('boss-sum-title').textContent = wasMythic
      ? `FLAWLESS MYTHIC VICTORY! ${boss.name} Conquered!`
      : `Victory! ${boss.name} Defeated!`;
    document.getElementById('boss-sum-sub').textContent = `${boss.unitName} • Clear Time: ${formatClock(clearTime)}${isNewPB ? ' ⚡ NEW SPEEDRUN PB!' : ''}`;
    document.getElementById('boss-sum-rewards').innerHTML = `
      <div class="font-extrabold text-amber-800">🏆 Battle Rewards:</div>
      <div>• <strong class="text-sky-800">+${res.gainedXp} XP</strong> &amp; <strong class="text-amber-800">+${res.gainedGold} 🪙 Gold</strong> awarded!</div>
      <div>• ⏱️ Speedrun Time: <strong>${formatClock(clearTime)}</strong> ${isNewPB ? '<span class="text-indigo-700 font-black">(New Personal Best!)</span>' : ''}</div>
      ${wasMythic
        ? `<div>• ⭐ <strong>+1 Prestige Star</strong> earned! (Total on this boss: <strong>${state.bossPrestige[boss.id]}★</strong>)</div>`
        : `<div>• <strong>${escapeHtml(boss.crest)}</strong> unlocked — Mythic Flawless Mode is now open for this boss!</div>`}
    `;
  } else {
    SoundFX.wrong();
    document.getElementById('boss-sum-icon').textContent = '💀';
    document.getElementById('boss-sum-title').textContent = `Defeated by ${boss.name}`;
    document.getElementById('boss-sum-sub').textContent = `The Boss still had ${bossBattle.bossHp}/${bossBattle.bossMaxHp} HP remaining.`;
    document.getElementById('boss-sum-rewards').innerHTML = `
      <div class="font-extrabold text-rose-800">Battle Debrief:</div>
      <div>• Click <strong>Practice Weakest Objective</strong> below or open your <strong>Mistakes Log</strong> to drill the exact topics you missed.</div>
      <div>• Tip: Buy <strong>Hint Tokens</strong> in the Armoury if you want backup clues during Boss Battles.</div>
    `;
  }
}

function computeDomainStats() {
  const domains = ['Number', 'Algebra', 'Shape', 'Data'];
  const activeQuests = getActiveQuests();
  const stats = {};
  domains.forEach(d => {
    const dq = activeQuests.filter(q => q.domain === d);
    let activePts = 0, peakPts = 0;
    dq.forEach(q => {
      const p = getQuestProgress(q.id);
      activePts += p.active;
      peakPts += p.peak;
    });
    const maxPts = Math.max(1, dq.length * MASTERY_TARGET);
    stats[d] = {
      activePct: Math.round((activePts / maxPts) * 100),
      peakPct: Math.round((peakPts / maxPts) * 100),
      activePts,
      peakPts,
      maxPts: dq.length * MASTERY_TARGET
    };
  });
  return stats;
}

function renderRadarChart(stats) {
  const cx = 160, cy = 115, maxR = 76;
  const keys = ['Number', 'Algebra', 'Shape', 'Data'];
  const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
  const pt = (pct, idx) => {
    const r = (Math.max(0, Math.min(100, pct)) / 100) * maxR;
    return `${(cx + r * Math.cos(angles[idx])).toFixed(1)},${(cy + r * Math.sin(angles[idx])).toFixed(1)}`;
  };
  const rings = [33, 66, 100].map(p => `<polygon points="${keys.map((_, i) => pt(p, i)).join(' ')}" fill="none" stroke="#94a3b8" stroke-opacity="0.4" stroke-width="1"/>`).join('');
  const peakPts = keys.map((k, i) => pt(stats[k].peakPct, i)).join(' ');
  const activePts = keys.map((k, i) => pt(stats[k].activePct, i)).join(' ');
  return `<svg viewBox="0 0 320 230" class="h-auto w-full max-w-[380px] overflow-visible">
    ${rings}
    <line x1="${cx}" y1="${cy - maxR}" x2="${cx}" y2="${cy + maxR}" stroke="#94a3b8" stroke-opacity="0.4"/>
    <line x1="${cx - maxR}" y1="${cy}" x2="${cx + maxR}" y2="${cy}" stroke="#94a3b8" stroke-opacity="0.4"/>
    <polygon points="${peakPts}" fill="#f59e0b" fill-opacity="0.22" stroke="#f59e0b" stroke-width="2"/>
    <polygon points="${activePts}" fill="#14b8a6" fill-opacity="0.38" stroke="#0d9488" stroke-width="2.2"/>
    <text x="${cx}" y="18" fill="currentColor" font-size="11.5" font-weight="800" text-anchor="middle">Number (${stats.Number.activePct}%)</text>
    <text x="${cx + maxR + 8}" y="${cy + 4}" fill="currentColor" font-size="11.5" font-weight="800" text-anchor="start">Algebra (${stats.Algebra.activePct}%)</text>
    <text x="${cx}" y="218" fill="currentColor" font-size="11.5" font-weight="800" text-anchor="middle">Shape (${stats.Shape.activePct}%)</text>
    <text x="${cx - maxR - 8}" y="${cy + 4}" fill="currentColor" font-size="11.5" font-weight="800" text-anchor="end">Data (${stats.Data.activePct}%)</text>
  </svg>`;
}

function ensureClassroomActionStrip() {
  const container = document.getElementById('quests-container');
  if (!container || !container.parentElement) return;
  let strip = document.getElementById('classroom-quick-strip');
  if (!strip) {
    strip = document.createElement('div');
    strip.id = 'classroom-quick-strip';
    strip.className = 'mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white/80 px-4 py-2.5 shadow-sm';
    container.parentElement.insertBefore(strip, container);
  }
  const activeQuests = getActiveQuests();
  const rustyQuests = activeQuests
    .map(q => ({ q, p: getQuestProgress(q.id) }))
    .filter(x => x.p.decayedPts > 0)
    .sort((a, b) => b.p.decayedPts - a.p.decayedPts);

  strip.innerHTML = `
    <div class="flex flex-wrap items-center gap-2 text-xs font-extrabold text-slate-700">
      <span>⚡ Combo: <strong class="text-amber-700">×${getComboMultiplier(sessionStreak).toFixed(2)}</strong></span>
      <span class="text-slate-300">•</span>
      <span>🛠️ Rusty Topics: <strong class="text-orange-700">${rustyQuests.length}</strong></span>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <button type="button" onclick="startRustyRepairQueue()" ${rustyQuests.length === 0 ? 'disabled' : ''} class="rounded-xl bg-orange-600 px-3 py-1.5 text-xs font-black text-white hover:bg-orange-500 disabled:bg-slate-200 disabled:text-slate-500">
        🛠️ 1-Click Repair Queue
      </button>
      <button type="button" onclick="startExitTicket()" class="rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-black text-white hover:bg-indigo-500">
        🎫 3-Q Exit Ticket
      </button>
    </div>
  `;
}

function startRustyRepairQueue() {
  const rusty = getActiveQuests()
    .map(q => ({ q, p: getQuestProgress(q.id) }))
    .filter(x => x.p.decayedPts > 0)
    .sort((a, b) => b.p.decayedPts - a.p.decayedPts)
    .slice(0, 5)
    .map(x => x.q);
  if (rusty.length === 0) {
    showToast('✨ No rusty objectives right now!');
    return;
  }
  startFiveADay(rusty, '🛠️ Rusty Repair', false);
}

function startExitTicket() {
  const pool = [...getActiveQuests()].sort(() => Math.random() - 0.5).slice(0, 3);
  if (pool.length === 0) return;
  startFiveADay(pool, '🎫 Exit Ticket', false);
  fiveADay.isExitTicket = true;
}

function applyHashPresetIfPresent() {
  const h = location.hash || '';
  const match = h.match(/#preset=([^&]+)/);
  if (!match) return;
  try {
    const preset = decodeSaveString(decodeURIComponent(match[1]));
    if (Array.isArray(preset.selectedQuestIds) && preset.selectedQuestIds.length > 0) {
      state.selectedQuestIds = preset.selectedQuestIds;
      state.questSetupComplete = true;
    }
    if (preset.classCode) {
      state.teacherTracking = {
        ...(state.teacherTracking || {}),
        classCode: String(preset.classCode).trim().toUpperCase()
      };
    }
    saveState();
    showToast(`🎯 Applied teacher class preset (${preset.classCode || YEAR_CONFIG.yearBadge})!`);
  } catch (e) {}
}

function renderDashboard() {
  document.getElementById('app-year-badge').textContent = YEAR_CONFIG.yearBadge;
  document.getElementById('header-subtitle').textContent = YEAR_CONFIG.subtitle;

  const isGrade = isGradeBasedCourse();
  const groupNoun = isGrade ? 'Grade' : 'Unit';

  const activeQuests = getActiveQuests();
  let totalActive = 0;
  activeQuests.forEach(q => { totalActive += getQuestProgress(q.id).active; });
  const maxActive = Math.max(1, activeQuests.length * MASTERY_TARGET);
  const masteryPct = Math.round((totalActive / maxActive) * 100);

  const stageInfo = getStageInfo(totalActive, maxActive);
  const heroCfg = HERO_CLASSES[state.heroClass] || HERO_CLASSES.wizard;
  const lvlInfo = getLevelProgress();

  document.getElementById('hero-rank-badge').textContent = stageInfo.label;
  document.getElementById('hero-grade-display').textContent = `Mastery: ${masteryPct}%`;
  document.getElementById('hero-class-name').textContent = `${heroCfg.name} — ${heroCfg.stageTitles[stageInfo.stage - 1]}`;
  document.getElementById('hero-power-display').textContent = `${totalActive} / ${activeQuests.length * MASTERY_TARGET} pts`;
  document.getElementById('hero-gold-badge').textContent = `🪙 ${state.gold || 0} Gold`;
  document.getElementById('nav-gold-count').textContent = state.gold || 0;
  document.getElementById('hero-level-badge').textContent = `⚡ Lv. ${lvlInfo.level}`;
  document.getElementById('hero-xp-text').textContent = `${lvlInfo.currentXp} / ${lvlInfo.nextXp} XP`;
  document.getElementById('hero-xp-bar').style.width = `${lvlInfo.pct}%`;
  document.getElementById('streak-banner').textContent = `Best Streak: ${state.bestStreak || 0}`;
  document.getElementById('mistakes-nav-btn').textContent = `Mistakes (${state.mistakes.length})`;

  const totalPrestige = Object.values(state.bossPrestige || {}).reduce((s, n) => s + (Number(n) || 0), 0);
  const prestigeBadge = document.getElementById('hero-prestige-badge');
  if (prestigeBadge) {
    if (totalPrestige > 0) {
      prestigeBadge.textContent = `⭐ ${totalPrestige} Prestige`;
      prestigeBadge.classList.remove('hidden');
    } else {
      prestigeBadge.classList.add('hidden');
    }
  }

  const invRow = document.getElementById('hero-inventory-row');
  if (invRow) {
    const hints = state.inventory.hintTokens || 0;
    const freezes = state.inventory.streakFreezes || 0;
    const hearts = state.inventory.bossExtraHearts || 0;
    invRow.innerHTML = `
      <span class="rounded-lg bg-slate-100 px-2 py-0.5 text-[10.5px] font-bold text-slate-700">💡 Hints: ${hints}</span>
      <span class="rounded-lg bg-slate-100 px-2 py-0.5 text-[10.5px] font-bold text-slate-700">🔥 Freezes: ${freezes}</span>
      <span class="rounded-lg bg-slate-100 px-2 py-0.5 text-[10.5px] font-bold text-slate-700">❤️ Boss Hearts: ${hearts}</span>
    `;
  }

  const titleBadge = document.getElementById('hero-custom-title-badge');
  if (state.equippedTitle) { titleBadge.textContent = state.equippedTitle; titleBadge.classList.remove('hidden'); }
  else { titleBadge.classList.add('hidden'); }

  const avatarBox = document.getElementById('hero-avatar-box');
  avatarBox.className = `flex h-52 w-40 items-center justify-center overflow-hidden rounded-2xl bg-slate-100 p-1 shadow-lg transition-all ${getBossAvatarFrameClass()}`;
  avatarBox.innerHTML = renderHeroAvatar(state.heroClass, stageInfo.stage);

  document.getElementById('hero-evolution-hint').innerHTML = `🎯 <strong>${activeQuests.length} objectives</strong> active. Earn <strong>${MASTERY_TARGET}/${MASTERY_TARGET}</strong> mastery on each objective to unlock ${groupNoun} Guardian Bosses!`;

  const trialBadge = document.getElementById('trial-status-badge');
  const access = getAccessInfo();
  if (trialBadge) {
    trialBadge.textContent = access.label;
    trialBadge.classList.remove('hidden');
  }

  const stats = computeDomainStats();
  document.getElementById('radar-box').innerHTML = renderRadarChart(stats);
  document.getElementById('domain-summary-cards').innerHTML = ['Number', 'Algebra', 'Shape', 'Data'].map(d => `
    <div class="rounded-2xl border border-slate-200 bg-slate-50 p-2.5 text-center">
      <div class="text-[11px] font-bold text-slate-600">${d}</div>
      <div class="text-sm font-black text-teal-700">${stats[d].activePct}%</div>
      <div class="text-[10px] text-slate-500">${stats[d].activePts}/${stats[d].maxPts} pts</div>
    </div>
  `).join('');

  ['all', 'practical', 'recap', 'core', 'extension'].forEach(t => {
    const btn = document.getElementById(`tier-btn-${t}`);
    if (!btn) return;
    btn.className = state.tierFilter === t
      ? 'rounded-xl bg-teal-600 px-2.5 py-1.5 text-xs font-black text-white shadow-sm'
      : 'rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200';
  });

  ['All', 'Number', 'Algebra', 'Shape', 'Data'].forEach(d => {
    const tab = document.getElementById(`dom-tab-${d}`);
    if (!tab) return;
    tab.className = state.domainFilter === d
      ? 'dom-btn rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-black text-white shadow-sm transition'
      : 'dom-btn rounded-xl px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200 transition';
  });

  const repairBtn = document.getElementById('repair-filter-btn');
  if (repairBtn) {
    repairBtn.textContent = state.repairOnly ? '🛠️ Rusty Only: ON' : '🛠️ Rusty Only';
    repairBtn.className = state.repairOnly
      ? 'rounded-xl bg-orange-600 px-3 py-2 text-xs font-black text-white shadow-sm ring-2 ring-orange-400'
      : 'rounded-xl bg-orange-100 px-3 py-2 text-xs font-extrabold text-orange-900 hover:bg-orange-200';
  }

  const units = ['all', ...new Set(activeQuests.map(q => q.unit).filter(Boolean))];
  if (state.unitFilter !== 'all' && !units.includes(state.unitFilter)) {
    state.unitFilter = 'all';
  }
  const unitRow = document.getElementById('unit-filter-row');
  if (unitRow) {
    unitRow.innerHTML = `<span class="mr-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">${groupNoun}:</span>` +
      units.map(u => `
        <button type="button" data-unit="${escapeHtml(u)}" onclick="setUnitFilter(this.dataset.unit)" class="rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${state.unitFilter === u ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">
          ${u === 'all' ? `All ${groupNoun}s` : escapeHtml(u)}
        </button>
      `).join('');
  }

  ensureClassroomActionStrip();
  renderUnitBossArena();
  renderQuests();
}

function setTierFilter(t) { SoundFX.click(); state.tierFilter = t; saveState(); renderDashboard(); }
function setDomain(d) { SoundFX.click(); state.domainFilter = d; renderDashboard(); }
function setUnitFilter(u) { SoundFX.click(); state.unitFilter = u; renderDashboard(); }
function toggleRepairFilter() { SoundFX.click(); state.repairOnly = !state.repairOnly; renderDashboard(); }

function renderQuests() {
  const container = document.getElementById('quests-container');
  if (!container) return;

  const isGrade = isGradeBasedCourse();
  const search = (document.getElementById('search-box')?.value || '').trim().toLowerCase();
  const sortMode = document.getElementById('sort-select')?.value || 'grade';

  let list = getActiveQuests().filter(q => {
    const tier = getQuestTier(q);
    if (!isGrade && state.tierFilter !== 'all' && tier !== state.tierFilter) return false;
    if (state.domainFilter !== 'All' && q.domain !== state.domainFilter) return false;
    if (state.unitFilter !== 'all' && q.unit !== state.unitFilter) return false;
    const p = getQuestProgress(q.id);
    if (state.repairOnly && p.decayedPts <= 0) return false;
    if (search && !`${q.title} ${q.syllabus} ${q.unit || ''} ${q.topic || ''} ${q.domain || ''}`.toLowerCase().includes(search)) return false;
    return true;
  });

  if (sortMode === 'decayed') list.sort((a, b) => getQuestProgress(b.id).decayedPts - getQuestProgress(a.id).decayedPts);
  else if (sortMode === 'lowest') list.sort((a, b) => getQuestProgress(a.id).active - getQuestProgress(b.id).active);
  else if (isGrade) list.sort((a, b) => Number(a.gradeNum || 0) - Number(b.gradeNum || 0));

  if (isGrade) {
    const renderGradeCard = (q) => {
      const p = getQuestProgress(q.id);
      const g = Number(q.gradeNum) || 5;
      const cardBorder = p.achieved
        ? 'quest-card-mastered border-2 border-amber-400'
        : g <= 5
          ? 'border border-slate-200 bg-white'
          : g === 6
            ? 'border border-sky-300 bg-gradient-to-br from-sky-50/60 via-white to-teal-50/40'
            : 'border border-purple-300 bg-gradient-to-br from-purple-50/60 via-white to-indigo-50/40';

      const leftBadgeText = `${q.domain} • Grade ${g}`;
      const rightPillHtml = `<span style="${getUnitBadgeStyle(g)}" class="rounded-full px-2.5 py-0.5 text-[10px] font-black">Grade ${g}</span>`;
      const masteryTextCls = p.achieved ? 'text-amber-700' : g >= 7 ? 'text-purple-700' : 'text-teal-700';
      const barBgCls = p.achieved ? 'bg-amber-500' : g >= 7 ? 'bg-purple-600' : 'bg-teal-600';

      return `
        <div onclick="openQuest('${q.id}')" class="glass-panel cursor-pointer rounded-3xl p-5 transition hover:-translate-y-0.5 hover:shadow-lg ${cardBorder} flex flex-col justify-between space-y-3">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-1.5">
              <span style="${getUnitBadgeStyle(g)}" class="rounded-full px-2.5 py-0.5 text-[10px] font-black">${escapeHtml(leftBadgeText)}</span>
              ${rightPillHtml}
            </div>
            <h4 class="mt-2.5 text-sm font-black text-slate-900">${escapeHtml(q.title)}</h4>
            <p class="mt-1 text-xs leading-relaxed text-slate-600">${escapeHtml(q.syllabus)}</p>
          </div>

          <div class="space-y-1.5 pt-2 border-t border-slate-200/80">
            <div class="flex items-center justify-between text-xs font-extrabold">
              <span class="${masteryTextCls}">${p.achieved ? '🏆 Mastered' : 'Mastery'}: ${p.active} / ${MASTERY_TARGET}</span>
              ${p.decayedPts > 0 ? `<span class="text-orange-600">-${p.decayedPts} rusty</span>` : '<span class="text-slate-500">Practice ▶</span>'}
            </div>
            <div class="h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div class="h-full transition-all ${barBgCls}" style="width: ${Math.min(100, (p.active / MASTERY_TARGET) * 100)}%"></div>
            </div>
          </div>
        </div>
      `;
    };

    let gradeHtml = '';
    for (let g = 1; g <= 9; g++) {
      const gradeItems = list.filter(q => Number(q.gradeNum) === g);
      if (gradeItems.length === 0) continue;
      gradeHtml += `
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-black text-slate-900">🎓 Grade ${g} Learning Objectives (${gradeItems.length})</h3>
          </div>
          <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">${gradeItems.map(renderGradeCard).join('')}</div>
        </div>
      `;
    }
    if (!gradeHtml) {
      gradeHtml = `<div class="glass-panel rounded-3xl p-8 text-center text-sm font-bold text-slate-600">No objectives match your current filters. Click <strong>🎯 Choose Quests</strong> or reset filters.</div>`;
    }
    container.innerHTML = gradeHtml;
    return;
  }

  const practicalQuests = list.filter(q => getQuestTier(q) === 'practical');
  const recapQuests = list.filter(q => getQuestTier(q) === 'recap');
  const coreQuests = list.filter(q => getQuestTier(q) === 'core');
  const extQuests = list.filter(q => getQuestTier(q) === 'extension');

  const renderCard = (q) => {
    const p = getQuestProgress(q.id);
    const tier = getQuestTier(q);
    const cardBorder = p.achieved
      ? 'quest-card-mastered border-2 border-amber-400'
      : tier === 'practical'
        ? 'border-2 border-cyan-400 bg-gradient-to-br from-cyan-50/70 via-white to-teal-50/70'
        : tier === 'extension'
          ? 'border-2 border-purple-400 bg-gradient-to-br from-purple-50/70 via-white to-indigo-50/70'
          : tier === 'recap'
            ? 'border-2 border-amber-300 bg-gradient-to-br from-amber-50/60 via-white to-orange-50/40'
            : 'border border-slate-200 bg-white';

    const leftBadgeText = q.topic ? `${q.domain} • ${q.topic}` : (q.unit || q.domain);
    const rightPillHtml = tier === 'practical'
      ? '<span class="rounded-full bg-cyan-100 px-2.5 py-0.5 text-[10px] font-black text-cyan-950 ring-1 ring-cyan-300">🛠️ PRACTICAL</span>'
      : tier === 'extension'
        ? '<span class="rounded-full bg-purple-100 px-2.5 py-0.5 text-[10px] font-black text-purple-900 ring-1 ring-purple-300">✨ EXTENDED</span>'
        : tier === 'recap'
          ? '<span class="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-black text-amber-900 ring-1 ring-amber-300">🔄 RECAP</span>'
          : '<span class="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-700">Core</span>';

    const masteryTextCls = p.achieved
      ? 'text-amber-700'
      : tier === 'practical'
        ? 'text-cyan-800'
        : tier === 'extension'
          ? 'text-purple-700'
          : tier === 'recap'
            ? 'text-amber-800'
            : 'text-teal-700';

    const barBgCls = p.achieved
      ? 'bg-amber-500'
      : tier === 'practical'
        ? 'bg-cyan-600'
        : tier === 'extension'
          ? 'bg-purple-600'
          : tier === 'recap'
            ? 'bg-amber-500'
            : 'bg-teal-600';

    return `
      <div onclick="openQuest('${q.id}')" class="glass-panel cursor-pointer rounded-3xl p-5 transition hover:-translate-y-0.5 hover:shadow-lg ${cardBorder} flex flex-col justify-between space-y-3">
        <div>
          <div class="flex flex-wrap items-center justify-between gap-1.5">
            <span style="${getUnitBadgeStyle(q.gradeNum)}" class="rounded-full px-2.5 py-0.5 text-[10px] font-black">${escapeHtml(leftBadgeText)}</span>
            ${rightPillHtml}
          </div>
          <h4 class="mt-2.5 text-sm font-black text-slate-900">${escapeHtml(q.title)}</h4>
          <p class="mt-1 text-xs leading-relaxed text-slate-600">${escapeHtml(q.syllabus)}</p>
        </div>

        <div class="space-y-1.5 pt-2 border-t border-slate-200/80">
          <div class="flex items-center justify-between text-xs font-extrabold">
            <span class="${masteryTextCls}">${p.achieved ? '🏆 Mastered' : 'Mastery'}: ${p.active} / ${MASTERY_TARGET}</span>
            ${p.decayedPts > 0 ? `<span class="text-orange-600">-${p.decayedPts} rusty</span>` : '<span class="text-slate-500">Practice ▶</span>'}
          </div>
          <div class="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div class="h-full transition-all ${barBgCls}" style="width: ${Math.min(100, (p.active / MASTERY_TARGET) * 100)}%"></div>
          </div>
        </div>
      </div>
    `;
  };

  let html = '';
  if (recapQuests.length > 0) {
    html += `
      <div class="space-y-3 rounded-3xl border-2 border-amber-300 bg-amber-50/40 p-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-base font-black text-amber-950">🔄 Prerequisite Recap Sections (${recapQuests.length})</h3>
            <p class="text-xs text-amber-900">Warm-up prior knowledge objectives before starting main units.</p>
          </div>
        </div>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">${recapQuests.map(renderCard).join('')}</div>
      </div>
    `;
  }
  if (coreQuests.length > 0) {
    html += `
      <div class="space-y-3">
        <div class="flex items-center justify-between">
          <h3 class="text-base font-black text-slate-900">📘 Core Learning Objectives (${coreQuests.length})</h3>
        </div>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">${coreQuests.map(renderCard).join('')}</div>
      </div>
    `;
  }
  if (extQuests.length > 0) {
    html += `
      <div class="space-y-3 rounded-3xl border-2 border-purple-300 bg-purple-50/40 p-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-base font-black text-purple-950">✨ Extended Topics &amp; Challenge Objectives (${extQuests.length})</h3>
            <p class="text-xs text-purple-800">Stretch objectives for students ready to go beyond the core curriculum.</p>
          </div>
        </div>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">${extQuests.map(renderCard).join('')}</div>
      </div>
    `;
  }
  if (practicalQuests.length > 0) {
    html += `
      <div class="space-y-3 rounded-3xl border-2 border-cyan-300 bg-cyan-50/40 p-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-base font-black text-cyan-950">🛠️ Practical Foundation Objectives (${practicalQuests.length})</h3>
            <p class="text-xs text-cyan-900">Hands-on numeracy, algebra, shape, and data skills across all four strands.</p>
          </div>
        </div>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">${practicalQuests.map(renderCard).join('')}</div>
      </div>
    `;
  }
  if (!html) {
    html = `<div class="glass-panel rounded-3xl p-8 text-center text-sm font-bold text-slate-600">No objectives match your current filters. Click <strong>🎯 Choose Quests</strong> or reset filters.</div>`;
  }
  container.innerHTML = html;
}

function openQuest(id) {
  if (!guardTrialAccess('quests')) return;
  const q = (window.IGCSE_QUESTS || []).find(x => x.id === id);
  if (!q) return;
  SoundFX.click();

  clearInterval(sprint.timerId);
  clearInterval(bossBattle.timerId);
  if (typeof stopAllMentalTimers === 'function') {
    stopAllMentalTimers();
  } else {
    if (typeof mentalTrial !== 'undefined') mentalTrial.active = false;
    if (typeof mentalBossActive !== 'undefined') mentalBossActive = false;
  }
  sprint.active = false;
  fiveADay.active = false;
  bossBattle.active = false;
  window.BossArena?.close();
  updateBossHintButton();
  currentQuest = q;

  ['sprint-live-bar', 'five-a-day-bar', 'mental-live-bar', 'boss-live-bar', 'boss-timer-pill', 'sprint-summary-body', 'boss-summary-body'].forEach(elId => {
    document.getElementById(elId)?.classList.add('hidden');
  });
  document.getElementById('q-active-body').classList.remove('hidden');
  document.getElementById('q-modal-footer').classList.remove('hidden');

  const p = getQuestProgress(q.id);
  const unitBadge = document.getElementById('q-unit-badge');
  unitBadge.textContent = isGradeBasedCourse()
    ? `${q.domain} • Grade ${q.gradeNum}`
    : q.isPractical
      ? `🛠️ Practical • ${q.topic || q.domain}`
      : q.isExtension
        ? `✨ ${q.unit}`
        : q.isRecap
          ? `🔄 ${q.unit} (Recap)`
          : (q.unit || q.domain);
  unitBadge.setAttribute('style', getUnitBadgeStyle(q.gradeNum));
  document.getElementById('q-title').textContent = q.title;
  document.getElementById('q-score-label').textContent = `${p.active} / ${MASTERY_TARGET}`;
  document.getElementById('q-syllabus-foot').textContent = q.syllabus;
  setQuestModalGoldState(p.achieved);

  const m = document.getElementById('quest-modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
  loadNextQuestion();
}

function closeQuestModal() {
  clearInterval(sprint.timerId);
  clearInterval(bossBattle.timerId);
  if (typeof stopAllMentalTimers === 'function') {
    stopAllMentalTimers();
  } else {
    if (typeof mentalTrial !== 'undefined') { clearInterval(mentalTrial.timerId); mentalTrial.active = false; }
    if (typeof mentalBossTimerId !== 'undefined') clearInterval(mentalBossTimerId);
    if (typeof mentalBossActive !== 'undefined') mentalBossActive = false;
  }
  sprint.active = false;
  fiveADay.active = false;
  bossBattle.active = false;
  window.BossArena?.close();
  document.getElementById('boss-timer-pill')?.classList.add('hidden');
  updateBossHintButton();
  setQuestModalGoldState(false);
  const m = document.getElementById('quest-modal');
  m.classList.add('hidden');
  m.classList.remove('flex');
  renderDashboard();
  if (typeof renderMentalArena === 'function') renderMentalArena();
}

function loadNextQuestion() {
  if (typeof mentalTrial !== 'undefined' && mentalTrial.active) { loadNextMentalQuestion(); return; }
  if (typeof mentalBossActive !== 'undefined' && mentalBossActive) { loadNextMentalBossQuestion(); return; }

  questionAnswered = false;
  if (bossBattle.active) {
    currentQuest = bossBattle.pool[Math.floor(Math.random() * bossBattle.pool.length)];
    updateBossLiveBar();
  } else if (sprint.active) {
    currentQuest = sprint.pool[Math.floor(Math.random() * sprint.pool.length)];
    document.getElementById('q-title').textContent = currentQuest.title;
    const ub = document.getElementById('q-unit-badge');
    ub.textContent = currentQuest.isPractical ? `🛠️ ${currentQuest.topic || currentQuest.domain}` : (currentQuest.unit || currentQuest.domain);
    ub.setAttribute('style', getUnitBadgeStyle(currentQuest.gradeNum));
  } else if (fiveADay.active) {
    if (fiveADay.index >= fiveADay.queue.length) {
      finishFiveADay();
      return;
    }
    currentQuest = fiveADay.queue[fiveADay.index];
    const p = getQuestProgress(currentQuest.id);
    document.getElementById('five-a-day-progress').textContent = `${fiveADay.label}: Question ${fiveADay.index + 1} of ${fiveADay.queue.length}`;
    document.getElementById('q-title').textContent = currentQuest.title;
    document.getElementById('q-score-label').textContent = `${p.active} / ${MASTERY_TARGET}`;
    const ub = document.getElementById('q-unit-badge');
    ub.textContent = currentQuest.isPractical ? `🛠️ ${currentQuest.topic || currentQuest.domain}` : (currentQuest.unit || currentQuest.domain);
    ub.setAttribute('style', getUnitBadgeStyle(currentQuest.gradeNum));
  }

  let qData = currentQuest.generate();
  for (let i = 0; i < 5 && qData.prompt === lastGeneratedPrompt; i++) {
    qData = currentQuest.generate();
  }
  lastGeneratedPrompt = qData.prompt;
  currentQuestion = qData;

  document.getElementById('q-hint-box').classList.add('hidden');
  document.getElementById('q-feedback-box').classList.add('hidden');
  document.getElementById('q-next-btn').classList.add('hidden');
  document.getElementById('q-streak-pill').textContent = `🔥 ${sessionStreak}`;

  const visWrap = document.getElementById('q-visual-wrapper');
  const visEl = document.getElementById('q-visual');
  if (visWrap && visEl) {
    if (qData.visual) {
      visEl.innerHTML = qData.visual;
      visEl.classList.remove('hidden');
      visWrap.classList.remove('hidden');
    } else {
      visEl.classList.add('hidden');
      visWrap.classList.add('hidden');
    }
  }

  document.getElementById('q-prompt').innerHTML = qData.prompt;

  const mcArea = document.getElementById('q-mc-area');
  const inputArea = document.getElementById('q-input-area');

  if (qData.mode === 'mc') {
    inputArea.classList.add('hidden');
    mcArea.classList.remove('hidden');
    mcArea.classList.add('grid');
    mcArea.innerHTML = qData.options.map((opt, idx) => `
      <button type="button" onclick="submitMcAnswer(${idx})" class="mc-opt-btn rounded-2xl border border-slate-300 bg-white p-3.5 text-left text-sm font-bold text-slate-900 transition hover:border-teal-500 hover:bg-teal-50">
        ${opt}
      </button>
    `).join('');
  } else {
    mcArea.classList.add('hidden');
    mcArea.classList.remove('grid');
    inputArea.classList.remove('hidden');
    const inp = document.getElementById('q-free-input');
    inp.value = '';
    inp.disabled = false;
    document.getElementById('q-check-btn').disabled = false;
    document.getElementById('q-format-hint').textContent = qData.formatHint || '';
    setTimeout(() => inp.focus(), 20);
  }
}

function revealHint() {
  if (bossBattle.active) {
    if ((state.inventory.hintTokens || 0) <= 0) {
      SoundFX.wrong();
      showToast('🔒 Hints are locked in Boss Battles! Buy Hint Tokens in the Armoury.');
      return;
    }
    state.inventory.hintTokens--;
    saveState();
    updateBossHintButton();
    renderDashboard();
    showToast(`💡 Used 1 Hint Token (${state.inventory.hintTokens} left)`);
  }
  SoundFX.click();
  const box = document.getElementById('q-hint-box');
  box.setAttribute('style', 'background-color:#e0f2fe;color:#0c4a6e;border:1px solid #38bdf8;');
  box.innerHTML = `<span style="color:#0369a1;font-weight:900;">💡 Hint:</span> <span style="color:#0c4a6e;font-weight:700;">${currentQuestion?.hint || 'Break the problem down step by step.'}</span>`;
  box.classList.remove('hidden');
}

function submitMcAnswer(idx) {
  if (questionAnswered) return;
  const isCorrect = idx === currentQuestion.answerIndex;
  const chosenText = formatPromptForMistakeLog(currentQuestion.options[idx]);
  document.querySelectorAll('.mc-opt-btn').forEach((btn, i) => {
    btn.disabled = true;
    if (i === currentQuestion.answerIndex) {
      btn.setAttribute('style', 'background-color:#ecfdf5;color:#064e3b;border-color:#10b981;');
    } else if (i === idx && !isCorrect) {
      btn.setAttribute('style', 'background-color:#fff1f2;color:#881337;border-color:#f43f5e;');
    }
  });
  finalizeQuestionResult(isCorrect, chosenText);
}

function submitFreeAnswer() {
  const inp = document.getElementById('q-free-input');
  const raw = inp.value.trim();
  if (!raw) return;

  if ((typeof mentalTrial !== 'undefined' && mentalTrial.active) || (typeof mentalBossActive !== 'undefined' && mentalBossActive)) {
    handleMentalAnswer(raw);
    return;
  }
  if (questionAnswered) return;

  const evalRes = evaluateStudentAnswer(raw, currentQuestion.expected, {
    strictFraction: currentQuestion.strictFraction,
    strictDp: currentQuestion.strictDp,
    strictSf: currentQuestion.strictSf,
    tolerance: currentQuestion.tolerance ?? currentQuestion.tol
  });

  if (evalRes.status === 'near_miss') {
    SoundFX.click();
    const fb = document.getElementById('q-feedback-box');
    fb.className = 'rounded-2xl p-3.5 text-xs font-bold ring-1 ring-amber-400';
    fb.setAttribute('style', 'background-color:#fef3c7;color:#78350f;');
    fb.textContent = `⚠️ Almost! ${evalRes.reason}`;
    fb.classList.remove('hidden');
    return;
  }

  inp.disabled = true;
  document.getElementById('q-check-btn').disabled = true;
  finalizeQuestionResult(evalRes.status === 'correct', raw);
}

function finalizeQuestionResult(isCorrect, userAnswer) {
  if (bossBattle.active) {
    handleUnitBossResult(isCorrect, userAnswer);
    return;
  }

  questionAnswered = true;
  const fb = document.getElementById('q-feedback-box');
  fb.classList.remove('hidden');

  if (isCorrect) {
    SoundFX.correct();
    sessionStreak++;
    if (sessionStreak > (state.bestStreak || 0)) state.bestStreak = sessionStreak;
    if (sprint.active) {
      sprint.attempted++;
      sprint.correct++;
      sprint.streak++;
      sprint.bestStreak = Math.max(sprint.bestStreak, sprint.streak);
      document.getElementById('sprint-score-display').textContent = `Score: ${sprint.correct}`;
    }
    if (fiveADay.active) {
      fiveADay.correct++;
      fiveADay.bestStreak = Math.max(fiveADay.bestStreak, sessionStreak);
      fiveADay.index++;
    }

    const rec = state.quests[currentQuest.id] || { peak: 0, active: 0, lastPracticed: 0, completions: 0 };
    const cur = getQuestProgress(currentQuest.id);
    const nextActive = Math.min(MASTERY_TARGET, cur.active + 1);
    state.quests[currentQuest.id] = {
      peak: Math.max(rec.peak, nextActive),
      active: nextActive,
      lastPracticed: Date.now(),
      completions: rec.completions + (nextActive === MASTERY_TARGET && cur.active < MASTERY_TARGET ? 1 : 0)
    };
    const rew = awardXPAndGold(currentQuest.isExtension ? 35 : 25, currentQuest.isExtension ? 15 : 10, true);
    document.getElementById('q-score-label').textContent = `${nextActive} / ${MASTERY_TARGET}`;

    if (!sprint.active && !fiveADay.active && !bossBattle.active && nextActive >= MASTERY_TARGET) {
      setQuestModalGoldState(true);
      if (cur.active < MASTERY_TARGET) {
        SoundFX.levelUp();
        showToast(`🏆 ${MASTERY_TARGET}/${MASTERY_TARGET} Mastered! Section complete!`);
      }
    }

    fb.className = 'rounded-2xl p-4 text-xs leading-relaxed ring-1 ring-emerald-400';
    fb.setAttribute('style', 'background-color:#ecfdf5;color:#064e3b;');
    fb.innerHTML = `<div style="color:#065f46;" class="text-sm font-black">✓ Correct! (+${rew.gainedXp} XP, +${rew.gainedGold} 🪙)</div><div class="mt-1">${currentQuestion.solution}</div>`;
  } else {
    SoundFX.wrong();
    if (sprint.active) {
      sprint.attempted++;
      sprint.streak = 0;
    }
    if (fiveADay.active) {
      fiveADay.index++;
    }
    if ((state.inventory.streakFreezes || 0) > 0 && sessionStreak > 0) {
      state.inventory.streakFreezes--;
      showToast('🔥 Streak Freeze saved your combo!');
    } else {
      sessionStreak = 0;
    }
    recordMistakeEntry(currentQuest, currentQuestion, userAnswer);
    fb.className = 'rounded-2xl p-4 text-xs leading-relaxed ring-1 ring-rose-400';
    fb.setAttribute('style', 'background-color:#fff1f2;color:#881337;');
    fb.innerHTML = `<div style="color:#9f1239;" class="text-sm font-black">✕ Not quite — Answer: ${currentQuestion.displayAnswer}</div><div class="mt-1">${currentQuestion.solution}</div>`;
  }

  document.getElementById('q-streak-pill').textContent = `🔥 ${sessionStreak}`;
  document.getElementById('q-next-btn').classList.remove('hidden');
}

function openSprintSetup() {
  if (!guardTrialAccess('Sprint Mode')) return;
  SoundFX.click();
  const m = document.getElementById('sprint-setup-modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}
function closeSprintSetup() {
  const m = document.getElementById('sprint-setup-modal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}
function startSprint(sec) {
  closeSprintSetup();
  setQuestModalGoldState(false);
  sprint = { active: true, timerId: null, remainingSec: sec, pool: getActiveQuests(), attempted: 0, correct: 0, streak: 0, bestStreak: 0 };
  fiveADay.active = false;
  if (typeof stopAllMentalTimers === 'function') stopAllMentalTimers();
  else if (typeof mentalTrial !== 'undefined') mentalTrial.active = false;
  bossBattle.active = false;
  window.BossArena?.close();
  updateBossHintButton();
  ['five-a-day-bar', 'mental-live-bar', 'boss-live-bar', 'boss-timer-pill', 'q-mastered-banner', 'sprint-summary-body', 'boss-summary-body'].forEach(id => document.getElementById(id)?.classList.add('hidden'));
  document.getElementById('sprint-live-bar').classList.remove('hidden');
  document.getElementById('sprint-live-bar').classList.add('flex');
  document.getElementById('q-active-body').classList.remove('hidden');
  document.getElementById('q-modal-footer').classList.remove('hidden');
  document.getElementById('sprint-timer-display').textContent = formatClock(sec);
  document.getElementById('sprint-score-display').textContent = 'Score: 0';
  const m = document.getElementById('quest-modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
  loadNextQuestion();
  sprint.timerId = setInterval(() => {
    sprint.remainingSec--;
    document.getElementById('sprint-timer-display').textContent = formatClock(sprint.remainingSec);
    if (sprint.remainingSec <= 0) endSprint();
  }, 1000);
}
function endSprint() {
  clearInterval(sprint.timerId);
  sprint.active = false;
  document.getElementById('sprint-live-bar').classList.add('hidden');
  document.getElementById('q-active-body').classList.add('hidden');
  document.getElementById('q-modal-footer').classList.add('hidden');
  document.getElementById('sprint-summary-body').classList.remove('hidden');
  const acc = sprint.attempted ? Math.round((sprint.correct / sprint.attempted) * 100) : 0;
  document.getElementById('sprint-summary-title').textContent = 'Revision Sprint Complete!';
  document.getElementById('sprint-summary-sub').textContent = `You answered ${sprint.correct} correctly out of ${sprint.attempted}.`;
  document.getElementById('sum-score').textContent = String(sprint.correct);
  document.getElementById('sum-acc').textContent = `${acc}%`;
  document.getElementById('sum-streak').textContent = String(state.bestStreak || 0);
}

function startFiveADay(customQueue = null, customLabel = '🌟 5-a-Day', isMistakeDrill = false) {
  if (!guardTrialAccess(isMistakeDrill ? 'Mistake Drill' : '5-a-Day')) return;
  setQuestModalGoldState(false);
  const pool = Array.isArray(customQueue) && customQueue.length > 0
    ? customQueue
    : [...getActiveQuests()].sort(() => Math.random() - 0.5).slice(0, 5);
  fiveADay = { active: true, queue: pool, index: 0, correct: 0, bestStreak: 0, label: customLabel, isMistakeDrill, isExitTicket: false };
  sprint.active = false;
  if (typeof stopAllMentalTimers === 'function') stopAllMentalTimers();
  else if (typeof mentalTrial !== 'undefined') mentalTrial.active = false;
  bossBattle.active = false;
  window.BossArena?.close();
  updateBossHintButton();
  ['sprint-live-bar', 'mental-live-bar', 'boss-live-bar', 'boss-timer-pill', 'q-mastered-banner', 'sprint-summary-body', 'boss-summary-body'].forEach(id => document.getElementById(id)?.classList.add('hidden'));
  document.getElementById('five-a-day-bar').classList.remove('hidden');
  document.getElementById('five-a-day-bar').classList.add('flex');
  document.getElementById('q-active-body').classList.remove('hidden');
  document.getElementById('q-modal-footer').classList.remove('hidden');
  const m = document.getElementById('quest-modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
  loadNextQuestion();
}

function finishFiveADay() {
  const total = Math.max(1, fiveADay.queue.length);
  const scored = fiveADay.correct;
  const wasMistakeDrill = fiveADay.isMistakeDrill;
  const wasExitTicket = fiveADay.isExitTicket;
  fiveADay.active = false;
  if (wasExitTicket) {
    state.exitChecks.unshift({ score: scored, total, timestamp: Date.now() });
    state.exitChecks = state.exitChecks.slice(0, 20);
  }
  awardXPAndGold(wasMistakeDrill ? total * 25 : wasExitTicket ? 90 : 120, wasMistakeDrill ? total * 20 : wasExitTicket ? 60 : 100, false);
  syncProgressToTeacherSheet(true);
  document.getElementById('five-a-day-bar').classList.add('hidden');
  document.getElementById('q-active-body').classList.add('hidden');
  document.getElementById('q-modal-footer').classList.add('hidden');
  document.getElementById('sprint-summary-body').classList.remove('hidden');
  document.getElementById('sprint-summary-title').textContent = wasExitTicket ? '🎫 Exit Ticket Complete!' : wasMistakeDrill ? '🎯 Mistake Drill Complete!' : '🌟 5-a-Day Complete!';
  document.getElementById('sprint-summary-sub').textContent = wasExitTicket
    ? `Exit Check logged: ${scored}/${total} synced to your class report.`
    : wasMistakeDrill
      ? `You scored ${scored}/${total} on your mistake topics and earned +${total * 25} XP & +${total * 20} 🪙 Gold!`
      : `You scored ${scored}/${total} and earned +120 XP & +100 🪙 Gold!`;
  document.getElementById('sum-score').textContent = `${scored} / ${total}`;
  document.getElementById('sum-acc').textContent = `${Math.round((scored / total) * 100)}%`;
  document.getElementById('sum-streak').textContent = String(state.bestStreak || 0);
}

function updateBossLiveBar() {
  const intentLabel = bossBattle.nextIntent?.label || '⚔️ Strike';
  document.getElementById('boss-name-display').textContent = `⚔️ ${bossBattle.boss?.name || 'Boss'} • ${intentLabel}`;
  document.getElementById('boss-hp-display').textContent = `Boss HP: ${bossBattle.bossHp} / ${bossBattle.bossMaxHp}`;
  document.getElementById('player-hearts-display').textContent = '❤️'.repeat(Math.max(0, bossBattle.playerHearts));
}

function syncBossArenaBars() {
  if (!window.BossArena) return;
  window.BossArena.updateBars({
    bossHp: bossBattle.bossHp,
    bossMaxHp: bossBattle.bossMaxHp,
    playerHp: bossBattle.playerHearts,
    playerMaxHp: bossBattle.maxHearts
  });
}

function prefersReducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function triggerBossVisualHit(damageText = '-1 HP') {
  const p = document.getElementById('quest-modal-panel');
  if (!prefersReducedMotion()) {
    p?.classList.remove('animate-boss-shake');
    void p?.offsetWidth;
    p?.classList.add('animate-boss-shake');
  }

  if (window.BossArena && bossBattle.active) {
    const combatStyle = HERO_COMBAT_STYLE[state.heroClass] || HERO_COMBAT_STYLE.wizard;
    window.BossArena.playPlayerAttack({
      damageText,
      attackType: combatStyle.label,
      accentColor: combatStyle.accent,
      bossHp: bossBattle.bossHp,
      bossMaxHp: bossBattle.bossMaxHp,
      playerHp: bossBattle.playerHearts,
      playerMaxHp: bossBattle.maxHearts
    });
  }
}

function triggerBossCounterAttack(damageText = '-1 ❤️') {
  const p = document.getElementById('quest-modal-panel');
  if (!prefersReducedMotion()) {
    p?.classList.remove('animate-boss-shake');
    void p?.offsetWidth;
    p?.classList.add('animate-boss-shake');
  }

  if (window.BossArena && bossBattle.active) {
    window.BossArena.playBossAttack({
      damageText,
      bossHp: bossBattle.bossHp,
      bossMaxHp: bossBattle.bossMaxHp,
      playerHp: bossBattle.playerHearts,
      playerMaxHp: bossBattle.maxHearts
    });
  }
}

function resolveMistakeQuest(m) {
  const all = window.IGCSE_QUESTS || [];
  if (m.questId) {
    const byId = all.find(q => q.id === m.questId);
    if (byId) return byId;
  }
  const cleanTitle = String(m.questTitle || '').replace(/^Boss(?:\s*\([^)]+\))?:\s*/i, '').trim();
  return all.find(q => q.title === cleanTitle) || null;
}

function practiceSimilarFromMistake(idx) {
  const m = state.mistakes[idx];
  if (!m) return;
  const quest = resolveMistakeQuest(m);
  if (!quest) {
    SoundFX.wrong();
    showToast('⚠️ Could not find a matching question generator for this entry.');
    return;
  }
  m.practicedCount = (Number(m.practicedCount) || 0) + 1;
  if (!m.questId) m.questId = quest.id;
  saveState();

  closeMistakeModal();
  openQuest(quest.id);
  showToast(`🔄 Practicing similar question: ${quest.title}`);
}

function startMistakeDrill() {
  const seenIds = new Set();
  const uniqueQuests = [];
  state.mistakes.forEach(m => {
    const q = resolveMistakeQuest(m);
    if (q && !seenIds.has(q.id)) {
      seenIds.add(q.id);
      uniqueQuests.push(q);
    }
  });

  if (uniqueQuests.length === 0) {
    SoundFX.wrong();
    showToast('No practiceable mistake topics found yet.');
    return;
  }

  SoundFX.click();
  closeMistakeModal();
  startFiveADay(uniqueQuests, '🎯 Mistake Drill', true);
}

function openMistakeModal() {
  SoundFX.click();
  const list = document.getElementById('mistake-list');
  const drillAllBtn = document.getElementById('drill-all-mistakes-btn');
  const hasPracticeable = state.mistakes.some(m => Boolean(resolveMistakeQuest(m)));
  if (drillAllBtn) {
    drillAllBtn.classList.toggle('hidden', !hasPracticeable);
  }

  list.innerHTML = state.mistakes.length === 0
    ? '<p class="text-center text-xs text-slate-500 py-6">No mistakes logged yet — great work!</p>'
    : state.mistakes.map((m, idx) => {
      const matchedQuest = resolveMistakeQuest(m);
      const practicedCount = Number(m.practicedCount) || 0;
      const unitLabel = m.unit || matchedQuest?.unit || '';
      return `
        <div class="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">
              ${unitLabel ? `<span style="${getUnitBadgeStyle(matchedQuest?.gradeNum)}" class="rounded-full px-2 py-0.5 text-[10px] font-black">${escapeHtml(unitLabel)}</span>` : ''}
              <span class="font-black text-slate-900">${escapeHtml(m.questTitle)}</span>
            </div>
            ${practicedCount > 0 ? `<span class="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-black text-emerald-900">✅ Practiced ×${practicedCount}</span>` : ''}
          </div>
          <div class="rounded-xl bg-white p-2.5 font-semibold text-slate-800 ring-1 ring-slate-200">${escapeHtml(m.prompt)}</div>
          <div class="flex flex-wrap items-center gap-x-3 gap-y-1 font-bold">
            <span class="text-rose-700">Your answer: ${escapeHtml(m.userAnswer)}</span>
            <span class="text-emerald-700">• Correct: ${escapeHtml(m.correctAnswer)}</span>
          </div>
          <div class="text-slate-600 leading-relaxed">${escapeHtml(m.solution)}</div>
          ${matchedQuest ? `
            <div class="pt-1 flex justify-end">
              <button type="button" onclick="practiceSimilarFromMistake(${idx})" class="rounded-xl bg-teal-600 px-3.5 py-1.5 text-xs font-black text-white shadow-sm transition hover:bg-teal-500">
                🔄 Try Similar Question
              </button>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  const mod = document.getElementById('mistake-modal');
  mod.classList.remove('hidden');
  mod.classList.add('flex');
}
function closeMistakeModal() { const m = document.getElementById('mistake-modal'); m.classList.add('hidden'); m.classList.remove('flex'); }
function clearMistakes() { state.mistakes = []; saveState(); openMistakeModal(); renderDashboard(); }

function buildTeacherReportText() {
  const stats = computeDomainStats();
  const activeQuests = getActiveQuests();
  const mastered = activeQuests.filter(q => getQuestProgress(q.id).achieved).length;
  const unitBossesDefeated = UNIT_BOSSES.filter(b => state.bossesDefeated?.[b.id]).length;
  const totalPrestige = Object.values(state.bossPrestige || {}).reduce((s, n) => s + (Number(n) || 0), 0);
  const mentalStatus = typeof getMentalBossUnlockStatus === 'function' ? getMentalBossUnlockStatus() : { goldCount: 0, totalCount: 46 };
  const access = getAccessInfo();
  const groupNoun = isGradeBasedCourse() ? 'Grade' : 'Unit';
  const latestExit = Array.isArray(state.exitChecks) && state.exitChecks.length > 0 ? state.exitChecks[0] : null;

  return [
    `MR REID'S MATHS QUEST RPG (${YEAR_CONFIG.yearBadge.toUpperCase()}) — STUDENT PROGRESS REPORT`,
    `Generated: ${new Date().toLocaleDateString('en-GB')}`,
    `Access Status: ${access.label}`,
    `Hero: ${(HERO_CLASSES[state.heroClass] || HERO_CLASSES.wizard).name} (Level ${state.level}, ${state.xp} XP, ${state.gold} Gold)`,
    `Objectives Mastered (${MASTERY_TARGET}/${MASTERY_TARGET}): ${mastered} / ${activeQuests.length}`,
    `${groupNoun} Guardian Bosses Defeated: ${unitBossesDefeated} / ${UNIT_BOSSES.length} (Mythic Prestige Stars: ${totalPrestige}★)`,
    `Strand Mastery (Active %): Number ${stats.Number.activePct}% | Algebra ${stats.Algebra.activePct}% | Shape ${stats.Shape.activePct}% | Data ${stats.Data.activePct}%`,
    `Mental Arithmetic Gold Badges: ${mentalStatus.goldCount} / ${mentalStatus.totalCount}`,
    `Latest Exit Ticket: ${latestExit ? `${latestExit.score}/${latestExit.total}` : 'None'}`,
    `Best Answer Streak: ${state.bestStreak || 0}`
  ].join('\n');
}

function saveStudentTrackingDetails() {
  const classInp = document.getElementById('teacher-class-code-input');
  const labelInp = document.getElementById('teacher-student-label-input');
  const classCode = classInp ? classInp.value.trim().toUpperCase() : '';
  const displayLabel = labelInp ? labelInp.value.trim() : '';

  setStudentClassInfo(classCode, displayLabel);
  SoundFX.click();
  showToast(
    classCode
      ? `📡 Linked to class ${classCode} as "${ensureStudentTrackingIdentity().displayLabel}"!`
      : `💾 Saved label "${ensureStudentTrackingIdentity().displayLabel}". Enter a Class Code to sync with your teacher.`
  );
}

function openParentPortal() {
  SoundFX.click();
  const access = getAccessInfo();
  const tracking = ensureStudentTrackingIdentity();
  const reportText = buildTeacherReportText();

  document.getElementById('parent-portal-body').innerHTML = `
    <div class="rounded-2xl border border-teal-300 bg-teal-50/70 p-4 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-black uppercase tracking-wider text-teal-950">🏫 Teacher Class Tracking</span>
        <span class="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-700 ring-1 ring-slate-200">ID: ${escapeHtml(tracking.studentKey)}</span>
      </div>
      <p class="text-xs text-slate-700">
        Enter your teacher's <strong>Class Code</strong> and a <strong>Student Label</strong> (nickname, initials, or seat number—no full name or email needed).
      </p>
      <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <input type="text" id="teacher-class-code-input" value="${escapeHtml(tracking.classCode || '')}" placeholder="Class Code (e.g. Y8A-REID)" class="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold uppercase text-slate-900" />
        <input type="text" id="teacher-student-label-input" value="${escapeHtml(tracking.displayLabel || '')}" placeholder="Student Label (e.g. S14 or Alex T.)" class="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-900" />
      </div>
      <div class="flex justify-end">
        <button type="button" onclick="saveStudentTrackingDetails()" class="rounded-xl bg-teal-600 px-4 py-2 text-xs font-black text-white shadow-sm hover:bg-teal-500">
          📡 Save &amp; Sync Progress
        </button>
      </div>
    </div>

    <div class="rounded-2xl border ${access.expired ? 'border-rose-400 bg-rose-50' : 'border-sky-300 bg-sky-50'} p-4 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-black uppercase tracking-wider ${access.expired ? 'text-rose-800' : 'text-sky-900'}">Subscription &amp; Trial Status</span>
        <span class="rounded-full bg-white px-3 py-0.5 text-xs font-black text-slate-900 ring-1 ring-slate-300">${escapeHtml(access.label)}</span>
      </div>
      <p class="text-xs text-slate-700">
        <strong>Pricing:</strong> Single Student <strong>250 HKD/year</strong> (Lifetime: <strong>500 HKD</strong>) • School Access <strong>2,000 HKD/year</strong> (Lifetime: <strong>4,000 HKD</strong>).
      </p>
      <div class="flex flex-wrap gap-2">
        <a href="${YEAR_CONFIG.upgradeUrl}" target="_blank" rel="noopener noreferrer" class="rounded-xl bg-teal-600 px-4 py-2 text-xs font-black text-white shadow-sm hover:bg-teal-500">
          💳 Purchase 1-Year or Lifetime Access
        </a>
      </div>
      <div class="flex gap-2 pt-1">
        <input type="text" id="license-code-input" placeholder="Enter License Code (e.g. REID-Y8-1YR)" class="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold uppercase" />
        <button type="button" onclick="redeemLicenseCode()" class="rounded-xl bg-slate-900 px-4 py-2 text-xs font-black text-white hover:bg-slate-800">Activate</button>
      </div>
    </div>

    <div class="space-y-2">
      <div class="flex items-center justify-between">
        <span class="text-xs font-black text-slate-900">📋 Copyable Summary for Teacher / Parent</span>
        <button type="button" onclick="copyTeacherReport()" class="rounded-xl bg-teal-600 px-3 py-1.5 text-xs font-black text-white hover:bg-teal-500">📋 Copy Report</button>
      </div>
      <pre id="teacher-report-pre" class="whitespace-pre-wrap rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-800">${escapeHtml(reportText)}</pre>
    </div>
  `;
  const m = document.getElementById('parent-portal-modal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}

function closeParentPortal() {
  const m = document.getElementById('parent-portal-modal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

function copyTeacherReport() {
  const txt = buildTeacherReportText();
  navigator.clipboard?.writeText(txt).then(() => showToast('📋 Progress report copied to clipboard!'));
}

function handleResetClick() {
  if (!resetConfirmPending) {
    resetConfirmPending = true;
    document.getElementById('reset-progress-btn').textContent = 'Click again to confirm';
    setTimeout(() => {
      resetConfirmPending = false;
      const btn = document.getElementById('reset-progress-btn');
      if (btn) btn.textContent = 'Reset Progress';
    }, 3500);
    return;
  }
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
}

function setupSaveButtons() {
  document.getElementById('export-save-btn')?.addEventListener('click', () => {
    const code = encodeSaveString(state);
    navigator.clipboard?.writeText(code).then(() => showToast('📤 Save code copied to clipboard!'));
  });
  document.getElementById('import-save-btn')?.addEventListener('click', () => {
    const code = prompt('Paste your exported Save Code:');
    if (!code) return;
    try {
      const parsed = decodeSaveString(code);
      state = normalizeImportedState(parsed);
      ensureTrialInitialized();
      saveState();
      renderDashboard();
      if (typeof renderMentalArena === 'function') renderMentalArena();
      showToast('📥 Save imported successfully!');
    } catch (e) {
      showToast('❌ Invalid save code.');
    }
  });
}

function setupKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const questMod = document.getElementById('quest-modal');
      if (questMod && !questMod.classList.contains('hidden')) {
        closeQuestModal();
        return;
      }
      closeMistakeModal();
      closeArmouryModal();
      closeParentPortal();
      closeSprintSetup();
      return;
    }

    if (e.key === 'Enter') {
      const questMod = document.getElementById('quest-modal');
      if (!questMod || questMod.classList.contains('hidden')) return;

      const activeEl = document.activeElement;
      if (activeEl && activeEl.id === 'q-free-input' && !activeEl.disabled) return;
      if (activeEl && activeEl.classList && activeEl.classList.contains('mc-opt-btn')) return;

      const nextBtn = document.getElementById('q-next-btn');
      if (nextBtn && !nextBtn.classList.contains('hidden') && !nextBtn.disabled) {
        e.preventDefault();
        loadNextQuestion();
        return;
      }

      const sprintSum = document.getElementById('sprint-summary-body');
      const bossSum = document.getElementById('boss-summary-body');
      const isSummaryOpen = (sprintSum && !sprintSum.classList.contains('hidden')) ||
        (bossSum && !bossSum.classList.contains('hidden'));
      if (isSummaryOpen && (!activeEl || activeEl.tagName !== 'BUTTON')) {
        e.preventDefault();
        closeQuestModal();
      }
    }
  });
}

window.initMathsQuestApp = function () {
  loadState();
  applyHashPresetIfPresent();
  applyTheme();
  setupSaveButtons();
  setupKeyboardShortcuts();
  renderDashboard();
  if (typeof renderMentalArena === 'function') renderMentalArena();

  if (!state.heroChosen) {
    openHeroPickerModal(false);
  } else if (!state.questSetupComplete) {
    openQuestPickerModal();
  }
};
