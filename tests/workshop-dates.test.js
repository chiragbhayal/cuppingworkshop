import test from 'node:test';
import assert from 'node:assert/strict';
import { batchEnd, earlyBirdEnd, getUpcomingBatches } from '../src/workshop-dates.js';

const now = Date.parse('2026-12-11T12:00:00+05:30');

test('uses published admin dates, including weekdays, in chronological order', () => {
  const batches = getUpcomingBatches({ batches: [{ date: '2027-03-17', seats_taken: 4, seats_left: 21 }, { date: '2027-02-09' }] }, now);
  assert.deepEqual(batches.map((b) => b.date), ['2027-02-09', '2027-03-17']);
  assert.equal(batches[1].seatsTaken, 4);
  assert.equal(batches[1].seats_left, 21);
});

test('never invents Sunday dates for empty or unavailable schedules', () => {
  assert.deepEqual(getUpcomingBatches(undefined, now), []);
  assert.deepEqual(getUpcomingBatches({ batches: [] }, now), []);
  assert.deepEqual(getUpcomingBatches({ schedule: { firstDate: '2027-01-10', intervalDays: 7, count: 5 } }, now), []);
});

test('removed or disabled dates do not return after an admin update', () => {
  const previous = { batches: [{ date: '2027-01-10' }, { date: '2027-02-14' }] };
  const updated = { batches: [{ date: '2027-01-10', enabled: false }, { date: '2027-03-03' }] };
  assert.equal(getUpcomingBatches(previous, now).length, 2);
  assert.deepEqual(getUpcomingBatches(updated, now).map((b) => b.date), ['2027-03-03']);
});

test('filters invalid, duplicate and past dates without losing future availability', () => {
  const batches = getUpcomingBatches({ batches: ['2026-01-01', '2027-02-30', 'invalid', '2027-03-03', '2027-03-03', null] }, now);
  assert.deepEqual(batches.map((b) => b.id), ['2027-03-03']);
});

test('uses the same IST end-of-day cutoff as the API', () => {
  const workshop = { batches: ['2027-01-10', '2027-02-14'] };
  assert.equal(getUpcomingBatches(workshop, batchEnd('2027-01-10'))[0].date, '2027-01-10');
  assert.equal(getUpcomingBatches(workshop, batchEnd('2027-01-10') + 1)[0].date, '2027-02-14');
  assert.deepEqual(getUpcomingBatches(workshop, batchEnd('2027-02-14') + 1), []);
});

test('early-bird cutoff is fixed to India rather than the visitor time zone', () => {
  assert.equal(new Date(earlyBirdEnd('2027-01-10', 10)).toISOString(), '2026-12-31T18:29:59.000Z');
});
