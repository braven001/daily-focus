// Zero-cost cloud sync client + timestamp-based merge for Mac <-> iPhone

const SYNC_CONFIG_KEY = "df_sync_config_v1";

export function loadSyncConfig() {
  try {
    const raw = localStorage.getItem(SYNC_CONFIG_KEY);
    if (!raw) return { url: "", pin: "" };
    const parsed = JSON.parse(raw);
    return { url: String(parsed.url || "").trim(), pin: String(parsed.pin || "").trim() };
  } catch {
    return { url: "", pin: "" };
  }
}

export function saveSyncConfig(cfg) {
  const clean = {
    url: String(cfg?.url || "").trim(),
    pin: String(cfg?.pin || "").trim()
  };
  localStorage.setItem(SYNC_CONFIG_KEY, JSON.stringify(clean));
  return clean;
}

export function clearSyncConfig() {
  localStorage.removeItem(SYNC_CONFIG_KEY);
}

export function encodePairingCode(cfg) {
  const payload = JSON.stringify({ u: cfg.url || "", p: cfg.pin || "" });
  const bytes = new TextEncoder().encode(payload);
  let bin = "";
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function decodePairingCode(code) {
  const clean = String(code || "").trim();
  if (!clean) return null;
  let raw = clean;
  if (clean.includes("#pair=")) {
    raw = clean.split("#pair=")[1].split("&")[0];
  }
  const b64 = raw.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const obj = JSON.parse(new TextDecoder().decode(bytes));
  if (!obj || typeof obj.u !== "string" || !obj.u.startsWith("http")) return null;
  return { url: obj.u.trim(), pin: String(obj.p || "").trim() };
}

function newerTs(a, b) {
  return (Number(a) || 0) >= (Number(b) || 0);
}

export function mergeStates(local, remote) {
  if (!remote || typeof remote !== "object") return local;
  if (!local || typeof local !== "object") return remote;

  const merged = structuredClone(local);

  // Merge settings
  if (remote.settings && (!merged.settings || (remote.settings.updatedAt || 0) > (merged.settings.updatedAt || 0))) {
    merged.settings = structuredClone(remote.settings);
  }

  // Merge customExercises per category
  merged.customExercises = merged.customExercises || {};
  if (remote.customExercises) {
    for (const [cat, list] of Object.entries(remote.customExercises)) {
      const existing = new Set((merged.customExercises[cat] || []).map((x) => x.name));
      merged.customExercises[cat] = [...(merged.customExercises[cat] || [])];
      for (const item of list || []) {
        if (item?.name && !existing.has(item.name)) {
          merged.customExercises[cat].push(item);
          existing.add(item.name);
        }
      }
    }
  }

  // Merge defaultExercises per slot (keep newer)
  merged.defaultExercises = merged.defaultExercises || {};
  merged.defaultExercisesUpdatedAt = merged.defaultExercisesUpdatedAt || {};
  if (remote.defaultExercises) {
    for (const [slotId, exName] of Object.entries(remote.defaultExercises)) {
      const rTs = remote.defaultExercisesUpdatedAt?.[slotId] || 0;
      const lTs = merged.defaultExercisesUpdatedAt?.[slotId] || 0;
      if (rTs > lTs) {
        merged.defaultExercises[slotId] = exName;
        merged.defaultExercisesUpdatedAt[slotId] = rTs;
      }
    }
  }

  // Merge customRestSec per slot (keep newer)
  merged.customRestSec = merged.customRestSec || {};
  merged.customRestUpdatedAt = merged.customRestUpdatedAt || {};
  if (remote.customRestSec) {
    for (const [slotId, sec] of Object.entries(remote.customRestSec)) {
      const rTs = remote.customRestUpdatedAt?.[slotId] || 0;
      const lTs = merged.customRestUpdatedAt?.[slotId] || 0;
      if (rTs > lTs && Number(sec) > 0) {
        merged.customRestSec[slotId] = Number(sec);
        merged.customRestUpdatedAt[slotId] = rTs;
      }
    }
  }

  // Merge habits[dateKey][habitId] = { done, updatedAt }
  merged.habits = merged.habits || {};
  if (remote.habits) {
    for (const [dateKey, dayMap] of Object.entries(remote.habits)) {
      merged.habits[dateKey] = merged.habits[dateKey] || {};
      for (const [hid, rec] of Object.entries(dayMap || {})) {
        const lRec = merged.habits[dateKey][hid];
        if (!lRec || !newerTs(lRec.updatedAt, rec?.updatedAt)) {
          merged.habits[dateKey][hid] = structuredClone(rec);
        }
      }
    }
  }

  // Merge optionalVisible[dateKey][habitId]
  merged.optionalVisible = merged.optionalVisible || {};
  if (remote.optionalVisible) {
    for (const [dateKey, dayMap] of Object.entries(remote.optionalVisible)) {
      merged.optionalVisible[dateKey] = merged.optionalVisible[dateKey] || {};
      for (const [hid, rec] of Object.entries(dayMap || {})) {
        const lRec = merged.optionalVisible[dateKey][hid];
        if (!lRec || !newerTs(lRec.updatedAt, rec?.updatedAt)) {
          merged.optionalVisible[dateKey][hid] = structuredClone(rec);
        }
      }
    }
  }

  // Merge gymDays[dateKey] = { completed, dayKey, updatedAt }
  merged.gymDays = merged.gymDays || {};
  if (remote.gymDays) {
    for (const [dateKey, rec] of Object.entries(remote.gymDays)) {
      const lRec = merged.gymDays[dateKey];
      if (!lRec || !newerTs(lRec.updatedAt, rec?.updatedAt)) {
        merged.gymDays[dateKey] = structuredClone(rec);
      }
    }
  }

  // Merge cycles
  merged.cycles = merged.cycles || {};
  if (remote.cycles) {
    for (const [cId, rCycle] of Object.entries(remote.cycles)) {
      if (!merged.cycles[cId]) {
        merged.cycles[cId] = structuredClone(rCycle);
        continue;
      }
      const lCycle = merged.cycles[cId];
      lCycle.weeks = lCycle.weeks || {};
      for (const [wNum, rWeek] of Object.entries(rCycle.weeks || {})) {
        if (!lCycle.weeks[wNum]) {
          lCycle.weeks[wNum] = structuredClone(rWeek);
          continue;
        }
        const lWeek = lCycle.weeks[wNum];
        lWeek.slots = lWeek.slots || {};
        for (const [slotId, rSlot] of Object.entries(rWeek.slots || {})) {
          const lSlot = lWeek.slots[slotId];
          if (!lSlot) {
            lWeek.slots[slotId] = structuredClone(rSlot);
            continue;
          }
          if ((rSlot.exerciseUpdatedAt || 0) > (lSlot.exerciseUpdatedAt || 0)) {
            lSlot.exercise = rSlot.exercise;
            lSlot.exerciseUpdatedAt = rSlot.exerciseUpdatedAt;
          }
          if ((rSlot.logsUpdatedAt || 0) > (lSlot.logsUpdatedAt || 0)) {
            lSlot.sets = structuredClone(rSlot.sets || []);
            if (typeof rSlot.setCount === "number") {
              lSlot.setCount = rSlot.setCount;
            } else {
              delete lSlot.setCount;
            }
            lSlot.logsUpdatedAt = rSlot.logsUpdatedAt;
          }
        }
      }
    }
  }

  return merged;
}

export async function pullRemoteState(cfg) {
  if (!cfg?.url) return { ok: false, error: "Not configured" };
  const sep = cfg.url.includes("?") ? "&" : "?";
  const url = `${cfg.url}${sep}pin=${encodeURIComponent(cfg.pin || "")}&t=${Date.now()}`;
  const res = await fetch(url, { method: "GET", cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

export async function pushRemoteState(cfg, state) {
  if (!cfg?.url) return { ok: false, error: "Not configured" };
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ pin: cfg.pin || "", state })
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}
