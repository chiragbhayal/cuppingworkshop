import test from 'node:test';
import assert from 'node:assert/strict';
import { batchStart, earlyBirdEnd, getUpcomingBatches } from '../src/workshop-dates.js';
import { WORKSHOP, WORKSHOP_DATES } from '../src/data.js';

test('keeps five Sunday batches from the configured start', () => {
  const batches = getUpcomingBatches(WORKSHOP, Date.parse('2026-12-10T12:00:00+05:30'));
  assert.deepEqual(batches.map((b) => b.date), ['2027-01-10', '2027-01-17', '2027-01-24', '2027-01-31', '2027-02-07']);
  assert.ok(batches.every((b) => new Date(`${b.date}T12:00:00Z`).getUTCDay() === 0));
});

test('rolls forward at Sunday workshop start in India', () => {
  const starts = batchStart('2027-01-10');
  assert.equal(getUpcomingBatches(WORKSHOP, starts - 1)[0].date, '2027-01-10');
  assert.equal(getUpcomingBatches(WORKSHOP, starts)[0].date, '2027-01-17');
  assert.equal(getUpcomingBatches(WORKSHOP, starts + 1)[0].date, '2027-01-17');
  assert.equal(getUpcomingBatches(WORKSHOP, starts)[4].date, '2027-02-14');
});

test('remains current across months, leap years and old hardcoded batch dates', () => {
  const batches = getUpcomingBatches(WORKSHOP, Date.parse('2028-02-27T10:00:00+05:30'));
  assert.equal(batches.length, 5);
  assert.equal(batches[0].date, '2028-03-05');
  assert.ok(batches.every((b) => batchStart(b.date) > Date.parse('2028-02-27T10:00:00+05:30')));
});

test('retains seat overrides only for the matching date', () => {
  const workshop = { ...WORKSHOP, batches: [{ id: '2027-01-10', date: '2027-01-10', seatsTaken: 25 }] };
  assert.equal(getUpcomingBatches(workshop, batchStart('2027-01-10') - 1)[0].seatsTaken, 25);
  assert.equal(getUpcomingBatches(workshop, batchStart('2027-01-10'))[0].seatsTaken, 0);
});

test('supports a four-week rotation through the same schedule configuration', () => {
  const workshop = { ...WORKSHOP, schedule: { ...WORKSHOP.schedule, intervalDays: 28 } };
  assert.deepEqual(getUpcomingBatches(workshop, batchStart('2027-01-10')).map((b) => b.date), ['2027-02-07', '2027-03-07', '2027-04-04', '2027-05-02', '2027-05-30']);
});

test('every combo workshop offers five future dates from its own start', () => {
  const now = Date.parse('2030-12-31T22:00:00Z');
  for (const workshop of Object.values(WORKSHOP_DATES)) {
    const batches = getUpcomingBatches(workshop, now);
    assert.equal(batches.length, 5);
    assert.ok(batches.every((b) => batchStart(b.date, workshop.schedule.startsAt) > now));
    assert.equal(new Set(batches.map((b) => b.id)).size, 5);
  }
});

test('early-bird cutoff is fixed to India rather than the visitor time zone', () => {
  assert.equal(new Date(earlyBirdEnd('2027-01-10', 10)).toISOString(), '2026-12-31T18:29:59.000Z');
});
