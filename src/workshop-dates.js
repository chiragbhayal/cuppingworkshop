const DAY = 864e5;

// Workshop dates and booking cutoffs always use Indian time, wherever the visitor is.
export const batchEnd = (date) => new Date(`${date}T23:59:59+05:30`).getTime();
export const earlyBirdEnd = (date, days) => batchEnd(date) - days * DAY;

/** Only dates published by the API are bookable; an empty schedule stays empty. */
export function getUpcomingBatches(workshop, now = Date.now()) {
  const batches = new Map();
  for (const value of workshop?.batches || []) {
    const batch = typeof value === 'string' ? { date: value } : value;
    const date = batch?.date;
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || batch.enabled === false || batchEnd(date) < now) continue;
    const parsed = new Date(`${date}T00:00:00Z`);
    if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) continue;
    batches.set(date, { ...batch, id: date, date, seatsTaken: batch.seats_taken ?? batch.seatsTaken ?? 0 });
  }
  return [...batches.values()].sort((a, b) => a.date.localeCompare(b.date));
}
