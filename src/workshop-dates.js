const DAY = 864e5;

// Workshop dates and booking cutoffs always use Indian time, wherever the visitor is.
export const batchStart = (date, time = '09:30') => new Date(`${date}T${time}:00+05:30`).getTime();
export const batchEnd = (date) => new Date(`${date}T23:59:59+05:30`).getTime();
export const earlyBirdEnd = (date, days) => batchEnd(date) - days * DAY;

/** Keep a rolling window of dates, anchored to the configured first workshop. */
export function getUpcomingBatches(workshop, now = Date.now()) {
  const { firstDate, intervalDays = 7, count = 5, startsAt = '09:30' } = workshop.schedule;
  const first = batchStart(firstDate, startsAt);
  const interval = intervalDays * DAY;
  const offset = Math.max(0, Math.floor((now - first) / interval) + 1);
  const overrides = new Map((workshop.batches || []).map((b) => [typeof b === 'string' ? b : b.date, b]));

  return Array.from({ length: count }, (_, index) => {
    const start = first + (offset + index) * interval;
    const date = new Date(start + 330 * 6e4).toISOString().slice(0, 10);
    const override = overrides.get(date);
    return { id: date, date, seatsTaken: 0, ...(typeof override === 'object' ? override : {}) };
  });
}
