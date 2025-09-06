export function saveToLocal(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }
  export function loadFromLocal(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }