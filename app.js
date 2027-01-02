import { HABIT_TEMPLATE, PERIODIZATION_WEEKS, EXERCISE_CATALOG, WORKOUT_SPLIT } from "./data.js";
import {
  loadSyncConfig,
  saveSyncConfig,
  clearSyncConfig,
  encodePairingCode,
  decodePairingCode,
  mergeStates,
  pullRemoteState,
  pushRemoteState
} from "./sync.js";

const STATE_KEY = "df_state_v1";
const REST_END_KEY = "df_rest_end_v1";

function localDateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function shiftDateKey(dateKey, deltaDays) {
  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(y, m - 1, d + deltaDays);
  return localDateKey(dt);
}

function formatFriendlyDate(dateKey) {
  const today = localDateKey();
  const yesterday = shiftDateKey(today, -1);
  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  const base = dt.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
  if (dateKey === today) return `Today, ${base}`;
  if (dateKey === yesterday) return `Yesterday, ${base}`;
  return base;
}

function getSplitForDateKey(dateKey) {
  const [y, m, d] = dateKey.split("-").map(Number);
  const dow = new Date(y, m - 1, d).getDay(); // 0=Sun .. 6=Sat
  return WORKOUT_SPLIT.find((w) => w.weekdayIndex === dow) || null;
}

function buildDefaultExercises() {
  const map = {};
  for (const day of WORKOUT_SPLIT) {
    for (const slot of day.slots) {
      map[slot.slotId] = slot.defaultExercise;
    }
  }
  return map;
}

function createEmptyState() {
  return {
    version: 1,
    settings: { activeCycle: 1, activeWeek: 1, updatedAt: Date.now() },
    defaultExercises: buildDefaultExercises(),
    defaultExercisesUpdatedAt: {},
    customRestSec: {},
    customRestUpdatedAt: {},
    customExercises: {},
    habits: {},
    optionalVisible: {},
    gymDays: {},
    cycles: {}
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw);
    const base = createEmptyState();
    return {
      ...base,
      ...parsed,
      settings: { ...base.settings, ...(parsed.settings || {}) },
      defaultExercises: { ...base.defaultExercises, ...(parsed.defaultExercises || {}) }
    };
  } catch {
    return createEmptyState();
  }
}

let state = loadState();
let syncConfig = loadSyncConfig();
let syncStatus = syncConfig.url ? "idle" : "local";

let activeTab = "today";
let selectedDateKey = localDateKey();
const todaySplit = getSplitForDateKey(localDateKey());
let selectedGymDayKey = todaySplit ? todaySplit.dayKey : "mon";

let restInterval = null;
let restRemaining = 0;
let restEndTime = 0;
let pushTimer = null;
let toastTimer = null;
let editingRestSlotId = null;

// DOM refs
const todayView = document.getElementById("todayView");
const gymView = document.getElementById("gymView");
const navToday = document.getElementById("navToday");
const navGym = document.getElementById("navGym");
const streakBadge = document.getElementById("streakBadge");
const syncBtn = document.getElementById("syncBtn");
const restBar = document.getElementById("restBar");
const restTimeText = document.getElementById("restTimeText");
const toastEl = document.getElementById("toast");

const syncModalBackdrop = document.getElementById("syncModalBackdrop");
const tabIphoneBtn = document.getElementById("tabIphoneBtn");
const tabCloudBtn = document.getElementById("tabCloudBtn");
const tabIphonePanel = document.getElementById("tabIphonePanel");
const tabCloudPanel = document.getElementById("tabCloudPanel");
const syncUrlInput = document.getElementById("syncUrlInput");
const syncPinInput = document.getElementById("syncPinInput");
const pastePairInput = document.getElementById("pastePairInput");

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2600);
}

function saveState(triggerSync = true) {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
  if (triggerSync && syncConfig.url) {
    schedulePush();
  }
}

function updateSyncBadge() {
  syncBtn.classList.remove("sync-ok", "sync-err");
  if (!syncConfig.url) {
    syncBtn.textContent = "☁️ Local";
    return;
  }
  if (syncStatus === "syncing") {
    syncBtn.textContent = "☁️ Syncing…";
  } else if (syncStatus === "ok") {
    syncBtn.textContent = "☁️ Synced ✓";
    syncBtn.classList.add("sync-ok");
  } else if (syncStatus === "err") {
    syncBtn.textContent = "☁️ Offline";
    syncBtn.classList.add("sync-err");
  } else {
    syncBtn.textContent = "☁️ Cloud";
  }
}

function schedulePush() {
  clearTimeout(pushTimer);
  pushTimer = setTimeout(() => pushNow(), 1100);
}

async function pullNow(silent = true) {
  if (!syncConfig.url) return;
  syncStatus = "syncing";
  updateSyncBadge();
  try {
    const res = await pullRemoteState(syncConfig);
    if (!res.ok) throw new Error(res.error || "Sync failed");
    if (res.state) {
      state = mergeStates(state, res.state);
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
      renderAll();
    }
    syncStatus = "ok";
    updateSyncBadge();
    if (!silent) showToast("Synced from cloud ✓");
  } catch (err) {
    syncStatus = "err";
    updateSyncBadge();
    if (!silent) showToast(`Sync issue: ${err.message}`);
  }
}

async function pushNow(silent = true) {
  if (!syncConfig.url) return;
  syncStatus = "syncing";
  updateSyncBadge();
  try {
    const res = await pushRemoteState(syncConfig, state);
    if (!res.ok) throw new Error(res.error || "Push failed");
    syncStatus = "ok";
    updateSyncBadge();
    if (!silent) showToast("Saved to cloud ✓");
  } catch (err) {
    syncStatus = "err";
    updateSyncBadge();
    if (!silent) showToast(`Offline — saved on device`);
  }
}

function ensureSlotRecord(cycleNum, weekNum, slot) {
  const cKey = String(cycleNum);
  const wKey = String(weekNum);
  state.cycles[cKey] = state.cycles[cKey] || { weeks: {} };
  state.cycles[cKey].weeks[wKey] = state.cycles[cKey].weeks[wKey] || { slots: {} };
  const slotsMap = state.cycles[cKey].weeks[wKey].slots;
  if (!slotsMap[slot.slotId]) {
    slotsMap[slot.slotId] = {
      exercise: state.defaultExercises[slot.slotId] || slot.defaultExercise,
      exerciseUpdatedAt: 0,
      logsUpdatedAt: 0,
      sets: []
    };
  }
  return slotsMap[slot.slotId];
}

function getSlotOptions(category, currentExercise) {
  const base = EXERCISE_CATALOG[category] || [];
  const custom = state.customExercises[category] || [];
  const combined = [...base, ...custom];
  if (currentExercise && !combined.some((x) => x.name === currentExercise)) {
    combined.unshift({ name: currentExercise, video: "" });
  }
  return combined;
}

function findVideoForExercise(category, name) {
  const options = getSlotOptions(category, name);
  const match = options.find((x) => x.name === name);
  if (match?.video) return match.video;
  for (const list of Object.values(EXERCISE_CATALOG)) {
    const found = list.find((x) => x.name === name && x.video);
    if (found) return found.video;
  }
  return "";
}

function isHabitDone(dateKey, habitId) {
  return Boolean(state.habits?.[dateKey]?.[habitId]?.done);
}

function setHabitDone(dateKey, habitId, done) {
  state.habits[dateKey] = state.habits[dateKey] || {};
  state.habits[dateKey][habitId] = { done: Boolean(done), updatedAt: Date.now() };
  saveState(true);
}

function isOptionalVisible(dateKey, habitId) {
  return Boolean(state.optionalVisible?.[dateKey]?.[habitId]?.show);
}

function toggleOptionalVisible(dateKey, habitId) {
  state.optionalVisible[dateKey] = state.optionalVisible[dateKey] || {};
  const next = !isOptionalVisible(dateKey, habitId);
  state.optionalVisible[dateKey][habitId] = { show: next, updatedAt: Date.now() };
  saveState(true);
  renderToday();
}

function calcDayProgress(dateKey) {
  const required = HABIT_TEMPLATE.filter((h) => !h.optional);
  const optionalActive = HABIT_TEMPLATE.filter((h) => h.optional && isOptionalVisible(dateKey, h.id));
  const items = [...required, ...optionalActive];
  let doneCount = items.filter((h) => isHabitDone(dateKey, h.id)).length;
  let totalCount = items.length;

  const split = getSplitForDateKey(dateKey);
  if (split) {
    totalCount += 1;
    if (state.gymDays?.[dateKey]?.completed) doneCount += 1;
  }
  return { doneCount, totalCount };
}

function calcStreak() {
  const required = HABIT_TEMPLATE.filter((h) => !h.optional);
  const isDayComplete = (dk) => required.every((h) => isHabitDone(dk, h.id));
  let streak = 0;
  let cursor = localDateKey();
  if (!isDayComplete(cursor)) {
    cursor = shiftDateKey(cursor, -1);
  }
  while (streak < 365 && isDayComplete(cursor)) {
    streak += 1;
    cursor = shiftDateKey(cursor, -1);
  }
  return streak;
}

function renderStreak() {
  streakBadge.textContent = `🔥 ${calcStreak()}d`;
}

function formatRest(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

let audioCtx = null;

function unlockAudio() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch {
    // ignore audio restrictions
  }
}

function triggerRestDoneFeedback() {
  try {
    if (navigator.vibrate) navigator.vibrate([220, 100, 220]);
  } catch {
    // ignore unsupported vibration
  }
  try {
    if (!audioCtx) unlockAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    [880, 1174.66].forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.16);
      gain.gain.setValueAtTime(0.001, now + i * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.18, now + i * 0.16 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.16 + 0.24);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * 0.16);
      osc.stop(now + i * 0.16 + 0.25);
    });
  } catch {
    // ignore audio errors
  }
}

function clearRestTimer() {
  clearInterval(restInterval);
  restInterval = null;
  restEndTime = 0;
  restRemaining = 0;
  localStorage.removeItem(REST_END_KEY);
  restBar.classList.add("hidden");
}

function tickRestTimer(notifyWhenDone = true) {
  if (!restEndTime) return;
  const remaining = Math.ceil((restEndTime - Date.now()) / 1000);
  if (remaining <= 0) {
    clearRestTimer();
    if (notifyWhenDone) {
      triggerRestDoneFeedback();
      showToast("Rest done — next set!");
    }
    return;
  }
  restRemaining = remaining;
  restTimeText.textContent = formatRest(remaining);
  restBar.classList.remove("hidden");
}

function startRestTimer(seconds) {
  if (!seconds || seconds <= 0) return;
  unlockAudio();
  clearInterval(restInterval);
  restEndTime = Date.now() + seconds * 1000;
  localStorage.setItem(REST_END_KEY, String(restEndTime));
  tickRestTimer(false);
  restInterval = setInterval(() => tickRestTimer(true), 250);
}

function resumeRestTimerIfRunning() {
  const savedEnd = Number(localStorage.getItem(REST_END_KEY) || 0);
  if (!savedEnd) return;
  if (savedEnd <= Date.now()) {
    localStorage.removeItem(REST_END_KEY);
    return;
  }
  restEndTime = savedEnd;
  clearInterval(restInterval);
  tickRestTimer(false);
  restInterval = setInterval(() => tickRestTimer(true), 250);
}

function renderHabitRow(h, dateKey) {
  const done = isHabitDone(dateKey, h.id);
  const sub = h.kind === "pill" ? `${h.method} · ${h.purpose}` : h.subtitle;
  const badge = h.dosage ? `<span class="habit-dose">${h.dosage}</span>` : "";
  return `
    <button class="habit-row ${done ? "done" : ""}" data-habit-id="${h.id}" type="button">
      <div class="habit-left">
        <span class="check-circle">${done ? "✓" : ""}</span>
        <div>
          <div class="habit-name">${h.name}</div>
          <div class="habit-sub">${sub}</div>
        </div>
      </div>
      ${badge}
    </button>
  `;
}

function getTargetSets(rec, slot, pInfo) {
  return typeof rec?.setCount === "number" ? Math.max(1, rec.setCount) : slot.setsByMode[pInfo.setMode];
}

function getWeekWorkoutStats(dateKey, split) {
  if (!split) return { doneSets: 0, totalSets: 0 };
  const cNum = state.settings.activeCycle || 1;
  const wNum = state.settings.activeWeek || 1;
  const pInfo = PERIODIZATION_WEEKS[String(wNum)];
  let doneSets = 0;
  let totalSets = 0;
  for (const slot of split.slots) {
    const rec = ensureSlotRecord(cNum, wNum, slot);
    const targetSets = getTargetSets(rec, slot, pInfo);
    totalSets += targetSets;
    for (let i = 0; i < targetSets; i++) {
      if (rec.sets[i]?.done) doneSets += 1;
    }
  }
  return { doneSets, totalSets };
}

function countWeeklyGymWorkouts(dateKey) {
  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  const dow = dt.getDay();
  const diffToMon = dow === 0 ? -6 : 1 - dow;
  let count = 0;
  for (let i = 0; i < 5; i++) {
    const k = shiftDateKey(dateKey, diffToMon + i);
    if (state.gymDays?.[k]?.completed) count += 1;
  }
  return count;
}

function renderToday() {
  const { doneCount, totalCount } = calcDayProgress(selectedDateKey);
  const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

  const amRequired = HABIT_TEMPLATE.filter((h) => h.group === "AM" && !h.optional);
  const amOpt = HABIT_TEMPLATE.find((h) => h.id === "semax");
  const amOptOpen = isOptionalVisible(selectedDateKey, "semax");

  const pmRequired = HABIT_TEMPLATE.filter((h) => h.group === "PM" && !h.optional);
  const pmOpt = HABIT_TEMPLATE.find((h) => h.id === "selank");
  const pmOptOpen = isOptionalVisible(selectedDateKey, "selank");

  const split = getSplitForDateKey(selectedDateKey);
  const gymDone = Boolean(state.gymDays?.[selectedDateKey]?.completed);
  const weekCount = countWeeklyGymWorkouts(selectedDateKey);

  let gymCardHtml = "";
  if (split) {
    const stats = getWeekWorkoutStats(selectedDateKey, split);
    gymCardHtml = `
      <section class="card">
        <div class="card-head">
          <h2 class="card-title">🏋️ Today's Gym · ${split.title}</h2>
          <a class="strava-link" href="https://www.strava.com/dashboard" target="_blank" rel="noopener">Strava ↗</a>
        </div>
        <div class="gym-summary-box">
          <div>
            <div style="font-weight:700;font-size:14.5px;">${split.shortName}: ${split.title} (${split.subtitle})</div>
            <div class="habit-sub">Week ${state.settings.activeWeek} · ${stats.doneSets}/${stats.totalSets} sets logged · ${weekCount}/4 workouts this week</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <button id="toggleGymDoneBtn" class="mini-btn ${gymDone ? "primary" : ""}" type="button">${gymDone ? "✓ Done" : "Mark Done"}</button>
            <button id="goToWorkoutBtn" class="gym-cta" type="button">Open Workout →</button>
          </div>
        </div>
      </section>
    `;
  } else {
    gymCardHtml = `
      <section class="card">
        <div class="card-head">
          <h2 class="card-title">🧘 Rest &amp; Recovery Day</h2>
          <a class="strava-link" href="https://www.strava.com/dashboard" target="_blank" rel="noopener">Strava ↗</a>
        </div>
        <div class="habit-sub">Wed, Sat &amp; Sun are rest days so muscles recover and grow (4-day Upper/Lower). You hit <strong>${weekCount}/4</strong> gym days this week.</div>
      </section>
    `;
  }

  todayView.innerHTML = `
    <section class="card">
      <div class="date-bar">
        <button id="prevDayBtn" class="date-nav-btn" type="button" aria-label="Previous day">‹</button>
        <div class="date-label">${formatFriendlyDate(selectedDateKey)}</div>
        <button id="nextDayBtn" class="date-nav-btn" type="button" aria-label="Next day">›</button>
      </div>
      <div class="progress-meta">
        <span>Daily Focus Progress</span>
        <strong>${doneCount} / ${totalCount} done (${pct}%)</strong>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    </section>

    <section class="card">
      <div class="card-head">
        <h2 class="card-title">☀️ Morning (AM)</h2>
        <button id="checkAllAmBtn" class="mini-btn primary" type="button">Check All AM</button>
      </div>
      <div class="habit-list">
        ${amRequired.map((h) => renderHabitRow(h, selectedDateKey)).join("")}
      </div>
      <div class="optional-row-wrap">
        <button id="toggleSemaxBtn" class="optional-chip ${amOptOpen ? "active" : ""}" type="button">
          ${amOptOpen ? "− Hide Optional: Semax" : "+ Optional: Semax (Situational)"}
        </button>
        ${amOptOpen ? renderHabitRow(amOpt, selectedDateKey) : ""}
      </div>
    </section>

    ${gymCardHtml}

    <section class="card">
      <div class="card-head">
        <h2 class="card-title">🌙 Evening (PM)</h2>
        <button id="checkAllPmBtn" class="mini-btn primary" type="button">Check All PM</button>
      </div>
      <div class="habit-list">
        ${pmRequired.map((h) => renderHabitRow(h, selectedDateKey)).join("")}
      </div>
      <div class="optional-row-wrap">
        <button id="toggleSelankBtn" class="optional-chip ${pmOptOpen ? "active" : ""}" type="button">
          ${pmOptOpen ? "− Hide Optional: Selank" : "+ Optional: Selank (Situational)"}
        </button>
        ${pmOptOpen ? renderHabitRow(pmOpt, selectedDateKey) : ""}
      </div>
    </section>
  `;

  document.getElementById("prevDayBtn").onclick = () => {
    selectedDateKey = shiftDateKey(selectedDateKey, -1);
    renderToday();
  };
  document.getElementById("nextDayBtn").onclick = () => {
    selectedDateKey = shiftDateKey(selectedDateKey, 1);
    renderToday();
  };

  todayView.querySelectorAll(".habit-row").forEach((btn) => {
    btn.onclick = () => {
      const hid = btn.dataset.habitId;
      setHabitDone(selectedDateKey, hid, !isHabitDone(selectedDateKey, hid));
      renderStreak();
      renderToday();
    };
  });

  document.getElementById("checkAllAmBtn").onclick = () => {
    const allDone = amRequired.every((h) => isHabitDone(selectedDateKey, h.id));
    amRequired.forEach((h) => setHabitDone(selectedDateKey, h.id, !allDone));
    renderStreak();
    renderToday();
  };

  document.getElementById("checkAllPmBtn").onclick = () => {
    const allDone = pmRequired.every((h) => isHabitDone(selectedDateKey, h.id));
    pmRequired.forEach((h) => setHabitDone(selectedDateKey, h.id, !allDone));
    renderStreak();
    renderToday();
  };

  document.getElementById("toggleSemaxBtn").onclick = () => toggleOptionalVisible(selectedDateKey, "semax");
  document.getElementById("toggleSelankBtn").onclick = () => toggleOptionalVisible(selectedDateKey, "selank");

  const goBtn = document.getElementById("goToWorkoutBtn");
  if (goBtn && split) {
    goBtn.onclick = () => {
      selectedGymDayKey = split.dayKey;
      switchTab("gym");
    };
  }

  const toggleGymBtn = document.getElementById("toggleGymDoneBtn");
  if (toggleGymBtn && split) {
    toggleGymBtn.onclick = () => {
      state.gymDays[selectedDateKey] = {
        completed: !gymDone,
        dayKey: split.dayKey,
        updatedAt: Date.now()
      };
      saveState(true);
      renderToday();
    };
  }
}

function parseTopRep(repRange) {
  const nums = String(repRange || "").match(/\d+/g);
  if (!nums || !nums.length) return 0;
  return Number(nums[nums.length - 1]) || 0;
}

function getOverloadBadge(cycleNum, weekNum, slot, rec, targetSets) {
  if (weekNum < 3 || weekNum > 6) return "";
  const topRep = parseTopRep(slot.repRange);
  if (!topRep) return "";

  const currSets = (rec?.sets || []).slice(0, targetSets);
  if (currSets.length >= targetSets && currSets.every((s) => s.done && Number(s.reps) >= topRep)) {
    return `<div class="overload-badge hit">🏆 Hit ${topRep} reps on all sets — add +2.5 kg next week!</div>`;
  }

  const prevRec = state.cycles?.[String(cycleNum)]?.weeks?.[String(weekNum - 1)]?.slots?.[slot.slotId];
  if (prevRec && prevRec.exercise === rec.exercise && Array.isArray(prevRec.sets)) {
    const prevFilled = prevRec.sets.filter((s) => Number(s.reps) > 0);
    if (prevFilled.length > 0 && prevFilled.every((s) => Number(s.reps) >= topRep)) {
      return `<div class="overload-badge">⚡ Hit top reps last week — try +2.5 kg today!</div>`;
    }
  }
  return "";
}

function getPreviousWeekSummary(cycleNum, weekNum, slot) {
  if (weekNum <= 1) return "";
  const prevRec = state.cycles?.[String(cycleNum)]?.weeks?.[String(weekNum - 1)]?.slots?.[slot.slotId];
  if (!prevRec?.sets?.length) return "";
  const filled = prevRec.sets.filter((s) => s.weight || s.reps);
  if (!filled.length) return "";
  const w = filled[0].weight ? `${filled[0].weight} kg` : "BW";
  const reps = filled.map((s) => s.reps || "–").join(", ");
  return `Last week (${prevRec.exercise}): ${w} × ${reps}`;
}

function getSlotRestSec(slot) {
  return Number(state.customRestSec?.[slot.slotId]) || slot.restSec;
}

function setSlotRestSec(slot, seconds) {
  state.customRestSec = state.customRestSec || {};
  state.customRestUpdatedAt = state.customRestUpdatedAt || {};
  if (seconds === null) {
    delete state.customRestSec[slot.slotId];
  } else {
    state.customRestSec[slot.slotId] = Math.max(10, Math.min(900, Math.round(Number(seconds))));
  }
  state.customRestUpdatedAt[slot.slotId] = Date.now();
  saveState(true);
}

function isCycleLogged(cObj) {
  if (!cObj?.weeks) return false;
  for (const wk of Object.values(cObj.weeks)) {
    for (const sl of Object.values(wk?.slots || {})) {
      if ((sl.exerciseUpdatedAt || 0) > 0) return true;
      if (Array.isArray(sl.sets) && sl.sets.some((s) => s.done || s.weight || s.reps)) return true;
    }
  }
  return false;
}

function getHighestLoggedCycle() {
  let highest = 1;
  for (const [cKey, cObj] of Object.entries(state.cycles || {})) {
    if (isCycleLogged(cObj)) {
      highest = Math.max(highest, Number(cKey) || 1);
    }
  }
  return highest;
}

function pruneEmptyTrailingCycles(keepUpTo) {
  for (const [cKey, cObj] of Object.entries(state.cycles || {})) {
    const num = Number(cKey);
    if (num > keepUpTo && !isCycleLogged(cObj)) {
      delete state.cycles[cKey];
    }
  }
}

function setActiveCycle(targetCycle, resetWeekIfNew = false) {
  const next = Math.max(1, Number(targetCycle) || 1);
  state.settings.activeCycle = next;
  if (resetWeekIfNew) state.settings.activeWeek = 1;
  state.settings.updatedAt = Date.now();
  pruneEmptyTrailingCycles(Math.max(next, getHighestLoggedCycle()));
  saveState(true);
  renderGym();
}

function renderGym() {
  const cNum = state.settings.activeCycle || 1;
  const wNum = state.settings.activeWeek || 1;
  const pInfo = PERIODIZATION_WEEKS[String(wNum)];
  const daySplit = WORKOUT_SPLIT.find((d) => d.dayKey === selectedGymDayKey) || WORKOUT_SPLIT[0];
  const isWeekendNow = !getSplitForDateKey(localDateKey());
  const maxCycle = Math.max(cNum, getHighestLoggedCycle(), 1);

  const cycleOptionsHtml = Array.from({ length: maxCycle }, (_, i) => {
    const n = i + 1;
    return `<option value="${n}" ${n === cNum ? "selected" : ""}>Cycle ${n}</option>`;
  }).join("") + `<option value="__NEW__">+ Start Cycle ${maxCycle + 1}</option>`;

  const weekPillsHtml = [1, 2, 3, 4, 5, 6, 7].map((w) => {
    const label = w === 7 ? "W7 Deload" : `W${w}`;
    const cls = `week-pill ${w === 7 ? "deload" : ""} ${w === wNum ? "active" : ""}`;
    return `<button class="${cls}" data-week="${w}" type="button">${label}</button>`;
  }).join("");

  const dayTabsHtml = WORKOUT_SPLIT.map((d) => `
    <button class="day-tab ${d.dayKey === daySplit.dayKey ? "active" : ""}" data-day="${d.dayKey}" type="button">
      <strong>${d.shortName}</strong>
      <span>${d.title}</span>
    </button>
  `).join("");

  const REST_PRESETS = [45, 60, 90, 120, 150, 180, 240, 300];

  const cardsHtml = daySplit.slots.map((slot) => {
    const rec = ensureSlotRecord(cNum, wNum, slot);
    const targetSets = getTargetSets(rec, slot, pInfo);
    const options = getSlotOptions(slot.category, rec.exercise);
    const videoUrl = findVideoForExercise(slot.category, rec.exercise);
    const prevSummary = getPreviousWeekSummary(cNum, wNum, slot);
    const overloadBadgeHtml = getOverloadBadge(cNum, wNum, slot, rec, targetSets);
    const restSec = getSlotRestSec(slot);
    const isEditingRest = editingRestSlotId === slot.slotId;

    const optionsHtml = options.map((opt) =>
      `<option value="${opt.name.replace(/"/g, "&quot;")}" ${opt.name === rec.exercise ? "selected" : ""}>${opt.name}</option>`
    ).join("") + `<option value="__CUSTOM__">+ Add custom exercise...</option>`;

    const restEditorHtml = isEditingRest ? `
      <div class="rest-editor-box" data-slot-id="${slot.slotId}">
        <div class="rest-presets">
          ${REST_PRESETS.map((sec) => `
            <button class="rest-preset-chip ${sec === restSec ? "active" : ""}" data-sec="${sec}" type="button">${formatRest(sec)}</button>
          `).join("")}
        </div>
        <div class="rest-custom-row">
          <input class="rest-sec-input" type="number" inputmode="numeric" min="10" max="900" value="${restSec}" aria-label="Rest seconds">
          <span class="habit-sub">sec</span>
          <button class="mini-btn primary save-rest-btn" type="button">Save</button>
          <button class="mini-btn reset-rest-btn" type="button">Default (${formatRest(slot.restSec)})</button>
        </div>
      </div>
    ` : "";

    const setsHtml = Array.from({ length: targetSets }, (_, idx) => {
      const s = rec.sets[idx] || { weight: "", reps: "", done: false };
      return `
        <div class="set-row" data-slot-id="${slot.slotId}" data-set-idx="${idx}">
          <span class="set-label">Set ${idx + 1}</span>
          <div class="num-input-wrap">
            <input class="num-input weight-input" type="text" inputmode="decimal" placeholder="0" value="${s.weight ?? ""}" aria-label="Set ${idx + 1} weight">
            <span class="num-unit">kg</span>
          </div>
          <div class="num-input-wrap">
            <input class="num-input reps-input" type="text" inputmode="numeric" placeholder="${slot.repRange.split(" ")[0]}" value="${s.reps ?? ""}" aria-label="Set ${idx + 1} reps">
            <span class="num-unit">reps</span>
          </div>
          <button class="set-check-btn ${s.done ? "done" : ""}" type="button" aria-label="Complete set ${idx + 1}">✓</button>
          <button class="set-del-btn" type="button" ${targetSets <= 1 ? "disabled" : ""} aria-label="Delete set ${idx + 1}">×</button>
        </div>
      `;
    }).join("");

    return `
      <section class="exercise-card" data-slot-id="${slot.slotId}">
        <div class="ex-top">
          <span class="slot-tag">${slot.label}</span>
          <div class="ex-actions">
            <div class="rest-pill-group">
              <button class="mini-btn start-rest-btn" data-rest="${restSec}" type="button">⏱ ${formatRest(restSec)}</button>
              <button class="mini-btn edit-rest-btn ${isEditingRest ? "primary" : ""}" data-slot-id="${slot.slotId}" type="button" aria-label="Edit rest timer">✎</button>
            </div>
            ${videoUrl ? `<a class="video-link" href="${videoUrl}" target="_blank" rel="noopener">▶ Video</a>` : ""}
          </div>
        </div>
        ${restEditorHtml}
        <select class="exercise-select" data-slot-id="${slot.slotId}" data-category="${slot.category}">
          ${optionsHtml}
        </select>
        ${prevSummary ? `<div class="prev-ref">${prevSummary}</div>` : ""}
        ${overloadBadgeHtml}
        <div class="sets-grid">${setsHtml}</div>
        <button class="add-set-btn" data-slot-id="${slot.slotId}" type="button">+ Add Set</button>
      </section>
    `;
  }).join("");

  gymView.innerHTML = `
    <section class="card">
      <div class="card-head">
        <h2 class="card-title">📈 Lyle McDonald Split</h2>
        <div class="cycle-nav">
          <button id="prevCycleBtn" class="mini-btn" type="button" ${cNum <= 1 ? "disabled" : ""} aria-label="Previous cycle">‹</button>
          <select id="cycleSelect" class="cycle-select" aria-label="Select mesocycle">${cycleOptionsHtml}</select>
          <button id="nextCycleBtn" class="mini-btn" type="button" aria-label="Next cycle">›</button>
        </div>
      </div>
      <div class="week-strip">${weekPillsHtml}</div>
      <div class="phase-banner ${wNum === 7 ? "deload" : ""}">
        <div class="phase-title">Week ${wNum}: ${pInfo.phase} · ${pInfo.effort}</div>
        <div class="phase-tip">${pInfo.tip}</div>
      </div>
    </section>

    <div class="day-tabs">${dayTabsHtml}</div>
    ${isWeekendNow ? `<div class="habit-sub" style="margin:-4px 0 10px 4px;">Rest day today — previewing ${daySplit.shortName} (${daySplit.title}).</div>` : ""}

    ${cardsHtml}
  `;

  gymView.querySelectorAll(".week-pill").forEach((btn) => {
    btn.onclick = () => {
      state.settings.activeWeek = Number(btn.dataset.week);
      state.settings.updatedAt = Date.now();
      saveState(true);
      renderGym();
    };
  });

  gymView.querySelectorAll(".day-tab").forEach((btn) => {
    btn.onclick = () => {
      selectedGymDayKey = btn.dataset.day;
      editingRestSlotId = null;
      renderGym();
    };
  });

  document.getElementById("prevCycleBtn").onclick = () => {
    if (cNum > 1) setActiveCycle(cNum - 1, false);
  };
  document.getElementById("nextCycleBtn").onclick = () => {
    const next = cNum + 1;
    const isNew = next > maxCycle;
    setActiveCycle(next, isNew);
    if (isNew) showToast(`Started Cycle ${next} (Week 1)`);
  };
  document.getElementById("cycleSelect").onchange = (e) => {
    const val = e.target.value;
    if (val === "__NEW__") {
      const next = maxCycle + 1;
      setActiveCycle(next, true);
      showToast(`Started Cycle ${next} (Week 1)`);
    } else {
      setActiveCycle(Number(val), false);
    }
  };

  gymView.querySelectorAll(".start-rest-btn").forEach((btn) => {
    btn.onclick = () => startRestTimer(Number(btn.dataset.rest));
  });

  gymView.querySelectorAll(".edit-rest-btn").forEach((btn) => {
    btn.onclick = () => {
      const sid = btn.dataset.slotId;
      editingRestSlotId = editingRestSlotId === sid ? null : sid;
      renderGym();
    };
  });

  gymView.querySelectorAll(".rest-editor-box").forEach((box) => {
    const sid = box.dataset.slotId;
    const slot = daySplit.slots.find((s) => s.slotId === sid);
    const secInput = box.querySelector(".rest-sec-input");

    box.querySelectorAll(".rest-preset-chip").forEach((chip) => {
      chip.onclick = () => {
        const sec = Number(chip.dataset.sec);
        setSlotRestSec(slot, sec);
        editingRestSlotId = null;
        showToast(`Rest timer saved: ${formatRest(sec)} ✓`);
        renderGym();
      };
    });

    box.querySelector(".save-rest-btn").onclick = () => {
      const val = Number(secInput.value);
      if (!val || val < 10) {
        showToast("Enter at least 10 seconds");
        return;
      }
      setSlotRestSec(slot, val);
      editingRestSlotId = null;
      showToast(`Rest timer saved: ${formatRest(Math.min(900, Math.round(val)))} ✓`);
      renderGym();
    };

    box.querySelector(".reset-rest-btn").onclick = () => {
      setSlotRestSec(slot, null);
      editingRestSlotId = null;
      showToast(`Rest timer reset to ${formatRest(slot.restSec)}`);
      renderGym();
    };
  });

  gymView.querySelectorAll(".exercise-select").forEach((sel) => {
    sel.onchange = () => {
      const slotId = sel.dataset.slotId;
      const category = sel.dataset.category;
      const slot = daySplit.slots.find((s) => s.slotId === slotId);
      let chosen = sel.value;

      if (chosen === "__CUSTOM__") {
        const customName = prompt(`Enter custom exercise for ${slot.label}:`);
        if (!customName || !customName.trim()) {
          renderGym();
          return;
        }
        chosen = customName.trim();
        state.customExercises[category] = state.customExercises[category] || [];
        if (!state.customExercises[category].some((x) => x.name === chosen)) {
          state.customExercises[category].push({ name: chosen, video: "" });
        }
      }

      const now = Date.now();
      for (let w = wNum; w <= 7; w++) {
        const futureRec = ensureSlotRecord(cNum, w, slot);
        futureRec.exercise = chosen;
        futureRec.exerciseUpdatedAt = now;
      }
      state.defaultExercises[slotId] = chosen;
      state.defaultExercisesUpdatedAt[slotId] = now;
      saveState(true);
      showToast(`Switched to ${chosen} for Week ${wNum}–7`);
      renderGym();
    };
  });

  gymView.querySelectorAll(".add-set-btn").forEach((btn) => {
    btn.onclick = () => {
      const slotId = btn.dataset.slotId;
      const slot = daySplit.slots.find((s) => s.slotId === slotId);
      const rec = ensureSlotRecord(cNum, wNum, slot);
      const currentCount = getTargetSets(rec, slot, pInfo);
      while (rec.sets.length < currentCount) rec.sets.push({ weight: "", reps: "", done: false });
      const prevWeight = rec.sets[currentCount - 1]?.weight || "";
      rec.sets.push({ weight: prevWeight, reps: "", done: false });
      rec.setCount = currentCount + 1;
      rec.logsUpdatedAt = Date.now();
      saveState(true);
      renderGym();
    };
  });

  gymView.querySelectorAll(".set-row").forEach((row) => {
    const slotId = row.dataset.slotId;
    const setIdx = Number(row.dataset.setIdx);
    const slot = daySplit.slots.find((s) => s.slotId === slotId);
    const rec = ensureSlotRecord(cNum, wNum, slot);
    const targetSets = getTargetSets(rec, slot, pInfo);

    const ensureSetObj = (i) => {
      while (rec.sets.length <= i) rec.sets.push({ weight: "", reps: "", done: false });
      return rec.sets[i];
    };

    const weightInput = row.querySelector(".weight-input");
    const repsInput = row.querySelector(".reps-input");
    const checkBtn = row.querySelector(".set-check-btn");
    const delBtn = row.querySelector(".set-del-btn");

    delBtn.onclick = () => {
      const currentCount = getTargetSets(rec, slot, pInfo);
      if (currentCount <= 1) return;
      while (rec.sets.length < currentCount) rec.sets.push({ weight: "", reps: "", done: false });
      rec.sets.splice(setIdx, 1);
      rec.setCount = currentCount - 1;
      rec.logsUpdatedAt = Date.now();
      saveState(true);
      renderGym();
    };

    weightInput.oninput = () => {
      const sObj = ensureSetObj(setIdx);
      sObj.weight = weightInput.value;
      rec.logsUpdatedAt = Date.now();
      if (setIdx === 0 && weightInput.value) {
        const card = row.closest(".exercise-card");
        card.querySelectorAll(".set-row").forEach((r2, i2) => {
          if (i2 > 0) {
            const inp2 = r2.querySelector(".weight-input");
            if (!inp2.value) {
              inp2.value = weightInput.value;
              ensureSetObj(i2).weight = weightInput.value;
            }
          }
        });
      }
      saveState(true);
    };

    repsInput.oninput = () => {
      const sObj = ensureSetObj(setIdx);
      sObj.reps = repsInput.value;
      rec.logsUpdatedAt = Date.now();
      saveState(true);
    };

    checkBtn.onclick = () => {
      const sObj = ensureSetObj(setIdx);
      sObj.done = !sObj.done;
      rec.logsUpdatedAt = Date.now();
      checkBtn.classList.toggle("done", sObj.done);
      if (sObj.done) {
        startRestTimer(getSlotRestSec(slot));
      }

      // Auto-mark today's gym day done if all sets in today's workout are checked
      const todayKey = localDateKey();
      const todayWorkout = getSplitForDateKey(todayKey);
      if (todayWorkout && todayWorkout.dayKey === daySplit.dayKey) {
        const stats = getWeekWorkoutStats(todayKey, todayWorkout);
        if (stats.totalSets > 0 && stats.doneSets === stats.totalSets) {
          state.gymDays[todayKey] = { completed: true, dayKey: todayWorkout.dayKey, updatedAt: Date.now() };
          showToast("Workout complete! 💪");
        }
      }
      saveState(true);
      if (wNum >= 3 && wNum <= 6) {
        renderGym();
      }
    };
  });
}

function switchTab(tab, swipeDir = "") {
  activeTab = tab;
  const isToday = tab === "today";
  todayView.classList.toggle("hidden", !isToday);
  gymView.classList.toggle("hidden", isToday);
  navToday.classList.toggle("active", isToday);
  navGym.classList.toggle("active", !isToday);

  const targetEl = isToday ? todayView : gymView;
  targetEl.classList.remove("swipe-in-left", "swipe-in-right");
  if (swipeDir) {
    const cls = swipeDir === "right" ? "swipe-in-left" : "swipe-in-right";
    targetEl.classList.add(cls);
    setTimeout(() => targetEl.classList.remove(cls), 180);
  }

  if (isToday) renderToday();
  else renderGym();
}

// Horizontal touch swipe (Today <-> Gym)
let touchStartX = 0;
let touchStartY = 0;
let touchStartTime = 0;
let ignoreSwipe = false;

document.addEventListener("touchstart", (e) => {
  if (!e.touches || e.touches.length !== 1 || !syncModalBackdrop.classList.contains("hidden")) {
    ignoreSwipe = true;
    return;
  }
  const t = e.touches[0];
  if (t.clientX < 22 || t.clientX > window.innerWidth - 22 || e.target.closest(".week-strip, input, select, textarea")) {
    ignoreSwipe = true;
    return;
  }
  ignoreSwipe = false;
  touchStartX = t.clientX;
  touchStartY = t.clientY;
  touchStartTime = Date.now();
}, { passive: true });

document.addEventListener("touchend", (e) => {
  if (ignoreSwipe || !e.changedTouches || !e.changedTouches.length) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - touchStartX;
  const dy = t.clientY - touchStartY;
  const dt = Date.now() - touchStartTime;
  if (dt < 650 && Math.abs(dx) >= 55 && Math.abs(dx) > Math.abs(dy) * 1.6) {
    const nextTab = activeTab === "today" ? "gym" : "today";
    switchTab(nextTab, dx > 0 ? "right" : "left");
  }
}, { passive: true });

function renderAll() {
  renderStreak();
  updateSyncBadge();
  if (activeTab === "today") renderToday();
  else renderGym();
}

// Nav & Rest Timer events
navToday.onclick = () => switchTab("today");
navGym.onclick = () => switchTab("gym");

document.getElementById("restMinusBtn").onclick = () => {
  if (!restEndTime) return;
  restEndTime = Math.max(Date.now() + 5000, restEndTime - 15000);
  localStorage.setItem(REST_END_KEY, String(restEndTime));
  tickRestTimer(false);
};
document.getElementById("restPlusBtn").onclick = () => {
  if (!restEndTime) return;
  restEndTime += 15000;
  localStorage.setItem(REST_END_KEY, String(restEndTime));
  tickRestTimer(false);
};
document.getElementById("restSkipBtn").onclick = () => {
  clearRestTimer();
};

// Sync Modal events
syncBtn.onclick = () => {
  syncUrlInput.value = syncConfig.url || "";
  syncPinInput.value = syncConfig.pin || "";
  syncModalBackdrop.classList.remove("hidden");
};
document.getElementById("closeModalBtn").onclick = () => syncModalBackdrop.classList.add("hidden");
syncModalBackdrop.onclick = (e) => {
  if (e.target === syncModalBackdrop) syncModalBackdrop.classList.add("hidden");
};

tabIphoneBtn.onclick = () => {
  tabIphoneBtn.classList.add("active");
  tabCloudBtn.classList.remove("active");
  tabIphonePanel.classList.remove("hidden");
  tabCloudPanel.classList.add("hidden");
};
tabCloudBtn.onclick = () => {
  tabCloudBtn.classList.add("active");
  tabIphoneBtn.classList.remove("active");
  tabCloudPanel.classList.remove("hidden");
  tabIphonePanel.classList.add("hidden");
};

document.getElementById("copyGasBtn").onclick = async () => {
  try {
    const res = await fetch("./cloud-sync/google-apps-script.gs");
    const text = await res.text();
    await navigator.clipboard.writeText(text);
    showToast("Google Sheet script copied ✓");
  } catch {
    showToast("Could not copy automatically — open cloud-sync/google-apps-script.gs");
  }
};

document.getElementById("saveSyncBtn").onclick = async () => {
  const url = syncUrlInput.value.trim();
  const pin = syncPinInput.value.trim();
  if (!url.startsWith("http")) {
    showToast("Paste your Google Web App link first");
    return;
  }
  syncConfig = saveSyncConfig({ url, pin });
  await pullNow(false);
  await pushNow(false);
};

document.getElementById("copyPairCodeBtn").onclick = async () => {
  if (!syncConfig.url) {
    showToast("Save your Google Web App link first");
    return;
  }
  const code = encodePairingCode(syncConfig);
  await navigator.clipboard.writeText(code);
  showToast("Sync Code copied! Paste it on your iPhone.");
};

document.getElementById("clearSyncBtn").onclick = () => {
  clearSyncConfig();
  syncConfig = { url: "", pin: "" };
  syncUrlInput.value = "";
  syncPinInput.value = "";
  syncStatus = "local";
  updateSyncBadge();
  showToast("Disconnected from cloud");
};

document.getElementById("applyPairBtn").onclick = async () => {
  try {
    const decoded = decodePairingCode(pastePairInput.value);
    if (!decoded) throw new Error("Invalid code");
    syncConfig = saveSyncConfig(decoded);
    syncUrlInput.value = decoded.url;
    syncPinInput.value = decoded.pin;
    pastePairInput.value = "";
    await pullNow(false);
  } catch {
    showToast("That Sync Code looks invalid");
  }
};

document.getElementById("exportBackupBtn").onclick = () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `daily-focus-backup-${localDateKey()}.json`;
  a.click();
};

document.getElementById("importBackupInput").onchange = async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    state = mergeStates(state, imported);
    saveState(true);
    renderAll();
    showToast("Backup restored ✓");
  } catch {
    showToast("Invalid backup file");
  }
};

// Check #pair= hash on load
if (window.location.hash.includes("#pair=")) {
  try {
    const decoded = decodePairingCode(window.location.hash);
    if (decoded) {
      syncConfig = saveSyncConfig(decoded);
      history.replaceState(null, "", window.location.pathname + window.location.search);
      showToast("Connected to cloud sync ✓");
    }
  } catch {
    // ignore invalid hash
  }
}

function handleReturnToApp() {
  if (restEndTime) {
    tickRestTimer(true);
  } else {
    resumeRestTimerIfRunning();
  }
  if (syncConfig.url) {
    pullNow(true);
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") {
    handleReturnToApp();
  }
});

window.addEventListener("focus", handleReturnToApp);
window.addEventListener("pageshow", handleReturnToApp);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

renderAll();
resumeRestTimerIfRunning();
if (syncConfig.url) {
  pullNow(true);
}
