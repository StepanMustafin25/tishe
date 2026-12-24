export function load<T>(key: string, fallback: T): T {
  try { const v = localStorage.getItem(`tishe:${key}`); return v ? (JSON.parse(v) as T) : fallback; }
  catch { return fallback; }
}
export function save<T>(key: string, value: T): boolean {
  try { localStorage.setItem(`tishe:${key}`, JSON.stringify(value)); return true; }
  catch { return false; }
}
