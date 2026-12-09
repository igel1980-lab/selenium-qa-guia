export const TOTAL_DAYS = 7;

export function parseRoute(hash) {
  const path = (hash || '').replace(/^#\/?/, '');
  const m = path.match(/^dia\/(\d+)$/);
  if (m) {
    const n = Number(m[1]);
    return n >= 1 && n <= TOTAL_DAYS ? { name: 'day', n } : { name: 'home' };
  }
  if (path === 'preguntas') return { name: 'questions' };
  if (path === 'chuleta') return { name: 'cheat' };
  return { name: 'home' };
}

// Días naturales entre dos fechas ISO (YYYY-MM-DD), sin líos de husos horarios.
export function daysUntil(todayISO, targetISO) {
  const toUTC = (s) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  return Math.round((toUTC(targetISO) - toUTC(todayISO)) / 86400000);
}

export function todayISO(date = new Date()) {
  const p = (x) => String(x).padStart(2, '0');
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}
