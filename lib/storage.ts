export function load<T>(key: string, fallback: T): T {
  try { const v = localStorage.getItem(`tishe:${key}`); if (!v) return fallback;
    const d: unknown = JSON.parse(v);
    // повреждённое значение другого типа не должно ронять страницу
    return d !== null && typeof d === typeof fallback && Array.isArray(d) === Array.isArray(fallback) ? (d as T) : fallback; }
  catch { return fallback; }
}
export function save<T>(key: string, value: T): boolean {
  try { localStorage.setItem(`tishe:${key}`, JSON.stringify(value)); return true; }
  catch { return false; }
}
