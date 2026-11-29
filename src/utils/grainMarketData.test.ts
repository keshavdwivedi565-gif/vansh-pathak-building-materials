import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GRAIN_COMMODITIES,
  getGrainMarketSeries,
  summarizeMarketTrend,
  formatInrPerQuintal,
} from './grainMarketData';

const FIXED_DATE = new Date('2026-11-29T10:00:00Z');

test('generates exact 30-day, 14-day, and 7-day deterministic price series', () => {
  const s30 = getGrainMarketSeries('wheat', 30, FIXED_DATE);
  const s14 = getGrainMarketSeries('wheat', 14, FIXED_DATE);
  const s7 = getGrainMarketSeries('wheat', 7, FIXED_DATE);

  assert.equal(s30.length, 30);
  assert.equal(s14.length, 14);
  assert.equal(s7.length, 7);

  // Latest point matches FIXED_DATE
  assert.equal(s30[29].isoDate, '2026-11-29');
  assert.equal(s30[29].shortDate, '29 Nov');
  assert.equal(s30[0].isoDate, '2026-10-31');

  // 7-day tail matches the final 7 entries of the 30-day series
  assert.deepEqual(s7, s30.slice(-7));
});

test('maintains low <= modal <= high price invariants for all commodities', () => {
  for (const commodity of GRAIN_COMMODITIES) {
    const series = getGrainMarketSeries(commodity.id, 30, FIXED_DATE);
    assert.equal(series.length, 30);
    for (const pt of series) {
      assert.ok(pt.lowPrice <= pt.modalPrice, `${commodity.id} low > modal on ${pt.isoDate}`);
      assert.ok(pt.modalPrice <= pt.highPrice, `${commodity.id} modal > high on ${pt.isoDate}`);
      assert.ok(pt.modalPrice > 1000, `${commodity.id} modal rate unexpectedly low`);
    }
  }
});

test('summarizes upward and downward 30-day market trends accurately', () => {
  const wheatSummary = summarizeMarketTrend(getGrainMarketSeries('wheat', 30, FIXED_DATE));
  assert.equal(wheatSummary.startPrice, 2440);
  assert.equal(wheatSummary.latestPrice, 2548);
  assert.equal(wheatSummary.netChange, 108);
  assert.equal(wheatSummary.direction, 'up');
  assert.ok(wheatSummary.periodHigh >= wheatSummary.latestPrice);
  assert.ok(wheatSummary.periodLow <= wheatSummary.startPrice);
  assert.ok(
    wheatSummary.periodAverage >= wheatSummary.periodLow &&
      wheatSummary.periodAverage <= wheatSummary.periodHigh
  );

  const bajraSummary = summarizeMarketTrend(getGrainMarketSeries('bajra', 30, FIXED_DATE));
  assert.equal(bajraSummary.direction, 'down');
  assert.ok(bajraSummary.netChange < 0);
  assert.ok(bajraSummary.changePercent < 0);
});

test('formats INR per quintal cleanly with Indian grouping', () => {
  assert.equal(formatInrPerQuintal(2548), '₹2,548');
  assert.equal(formatInrPerQuintal(5930), '₹5,930');
});
