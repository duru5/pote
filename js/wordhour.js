// Mot de l'heure: a new expression every hour from 7h to 22h, paused overnight.
// Shared by the app (home card) and scripts/nudge.mjs (the hourly notification), so both always
// show the same word for the same local hour. No DOM in here.
import { SLANG, PHRASES } from './content.js';

export const FIRST = 7, LAST = 22;   // word hours; 23h–7h keeps the 22h word
const PER_DAY = LAST - FIRST + 1;

const prevDay = date => new Date(Date.parse(date + 'T12:00Z') - 864e5).toISOString().slice(0, 10);
// The word hour a local date + hour belongs to.
export function slotFor(date, hour) {
  if (hour > LAST) return { date, hour: LAST };
  if (hour < FIRST) return { date: prevDay(date), hour: LAST };
  return { date, hour };
}
// Lock-screen safe: never past argot (reg 3), even when swear words are on in the app.
export const pool = level => [...PHRASES, ...SLANG].filter(v => v.reg <= Math.min(level ?? 3, 3));

export function wordOfHour(date, hour, level) {
  const s = slotFor(date, hour);
  const day = Math.round(Date.parse(s.date + 'T00:00Z') / 864e5);
  const n = day * PER_DAY + (s.hour - FIRST);
  const p = pool(level);
  return { ...p[(n * 7919) % p.length], slot: s };
}
// Local date and hour on this device.
export function localNow(d = new Date()) {
  const p = n => String(n).padStart(2, '0');
  return { date: `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`, hour: d.getHours() };
}
