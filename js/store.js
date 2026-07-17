// Alles wordt lokaal in de browser opgeslagen (localStorage). Er is geen server/backend.
const Store = (() => {
  const SETTINGS_KEY = "vt_settings";
  const LOG_KEY = "vt_log";
  const RECENT_KEY = "vt_recent";

  function getSettings() {
    try {
      return JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {};
    } catch {
      return {};
    }
  }

  function setSettings(settings) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }

  function todayKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getAllLogs() {
    try {
      return JSON.parse(localStorage.getItem(LOG_KEY)) || {};
    } catch {
      return {};
    }
  }

  function getLog(dateKey) {
    const all = getAllLogs();
    return all[dateKey] || [];
  }

  function addEntry(dateKey, entry) {
    const all = getAllLogs();
    if (!all[dateKey]) all[dateKey] = [];
    entry.id = Date.now() + "-" + Math.random().toString(36).slice(2, 8);
    entry.time = new Date().toISOString();
    all[dateKey].push(entry);
    localStorage.setItem(LOG_KEY, JSON.stringify(all));
    pushRecent(entry);
    return entry;
  }

  function removeEntry(dateKey, id) {
    const all = getAllLogs();
    if (!all[dateKey]) return;
    all[dateKey] = all[dateKey].filter((e) => e.id !== id);
    localStorage.setItem(LOG_KEY, JSON.stringify(all));
  }

  function getTotals(dateKey) {
    const entries = getLog(dateKey);
    return entries.reduce(
      (acc, e) => {
        acc.kcal += e.kcal;
        acc.protein += e.protein;
        return acc;
      },
      { kcal: 0, protein: 0 }
    );
  }

  function pushRecent(entry) {
    let recent = getRecent();
    recent = recent.filter((r) => r.name !== entry.name);
    recent.unshift({
      name: entry.name,
      kcal100: entry.kcal100,
      protein100: entry.protein100,
      gramPerStuk: entry.gramPerStuk || null
    });
    recent = recent.slice(0, 6);
    localStorage.setItem(RECENT_KEY, JSON.stringify(recent));
  }

  function getRecent() {
    try {
      return JSON.parse(localStorage.getItem(RECENT_KEY)) || [];
    } catch {
      return [];
    }
  }

  function clearAll() {
    localStorage.removeItem(LOG_KEY);
    localStorage.removeItem(RECENT_KEY);
  }

  return {
    getSettings,
    setSettings,
    todayKey,
    getLog,
    addEntry,
    removeEntry,
    getTotals,
    getRecent,
    clearAll
  };
})();
