import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDueAllowances,
  calculateDueGoalInterest,
  formatCurrencyAmount,
  getStarMilestoneProgress
} from '../src/utils/economyHelpers.js';
import {
  normalizeEconomyState,
  syncActiveProfileToRoot,
  updateActiveProfileState
} from '../src/utils/profileHelpers.js';
import { STRINGS, getSpeechLocale, translate } from '../src/utils/i18n.js';

test('calculateDueAllowances returns 0 when disabled or amount <= 0', () => {
  const disabled = calculateDueAllowances(
    { enabled: false, amount: 50, dayOfWeek: 0, lastPayoutDate: '2026-10-01T10:00:00.000Z' },
    new Date('2026-11-28T12:00:00.000Z')
  );
  assert.equal(disabled.count, 0);
  assert.equal(disabled.totalAmount, 0);
});

test('calculateDueAllowances aligns payouts to configured dayOfWeek', () => {
  // 2026-11-01 is Sunday (dayOfWeek = 0). From 2026-10-31 (Saturday) through 2026-11-28 (Saturday),
  // Sundays are Nov 1, Nov 8, Nov 15, Nov 22 -> 4 payouts.
  const res = calculateDueAllowances(
    {
      enabled: true,
      amount: 100,
      dayOfWeek: 0,
      lastPayoutDate: new Date(2026, 9, 31, 12, 0, 0).toISOString()
    },
    new Date(2026, 10, 28, 12, 0, 0)
  );
  assert.equal(res.count, 4);
  assert.equal(res.totalAmount, 400);
  assert.equal(new Date(res.newLastPayoutDate).getDay(), 0);
});

test('calculateDueAllowances does not double-pay on the same payout day', () => {
  const sundayMorning = new Date(2026, 10, 22, 9, 0, 0);
  const sundayEvening = new Date(2026, 10, 22, 20, 0, 0);
  const res = calculateDueAllowances(
    {
      enabled: true,
      amount: 50,
      dayOfWeek: 0,
      lastPayoutDate: sundayMorning.toISOString()
    },
    sundayEvening
  );
  assert.equal(res.count, 0);
  assert.equal(res.totalAmount, 0);
});

test('formatCurrencyAmount formats suffix and prefix currencies cleanly', () => {
  assert.equal(formatCurrencyAmount(42.6, { symbol: 'kr', position: 'suffix' }), '43 kr');
  assert.equal(formatCurrencyAmount(25, { symbol: '$', position: 'prefix' }), '$25');
});

test('getStarMilestoneProgress tracks current and next milestone badges', () => {
  const zero = getStarMilestoneProgress(0);
  assert.equal(zero.currentBadge, null);
  assert.equal(zero.nextBadge.id, 'sprout');
  assert.equal(zero.starsToNext, 1);

  const seven = getStarMilestoneProgress(7);
  assert.equal(seven.currentBadge.id, 'apprentice');
  assert.equal(seven.nextBadge.id, 'master');
  assert.equal(seven.starsToNext, 3);
  assert.equal(seven.unlockedBadges.length, 2);

  const legend = getStarMilestoneProgress(60);
  assert.equal(legend.currentBadge.id, 'legend');
  assert.equal(legend.nextBadge, null);
  assert.equal(legend.starsToNext, 0);
});

test('calculateDueGoalInterest compounds weekly interest when enabled', () => {
  const twoWeeksAgo = new Date('2026-11-01T10:00:00.000Z');
  const now = new Date('2026-11-15T12:00:00.000Z');
  const res = calculateDueGoalInterest(
    100,
    { enabled: true, ratePercent: 10, lastInterestDate: twoWeeksAgo.toISOString() },
    now
  );
  // Week 1: 100 -> +10 (110). Week 2: 110 -> +11 (121). Total = 21.
  assert.equal(res.weeks, 2);
  assert.equal(res.totalInterest, 21);

  const disabled = calculateDueGoalInterest(
    100,
    { enabled: false, ratePercent: 10, lastInterestDate: twoWeeksAgo.toISOString() },
    now
  );
  assert.equal(disabled.totalInterest, 0);
});

test('normalizeEconomyState migrates legacy single-child JSON and syncs profile switches', () => {
  const legacy = {
    childName: 'Bocheng',
    walletBalance: 600,
    vaultBalance: 80,
    goal: { name: 'Resa', targetPrice: 1000, icon: '🚀' },
    currency: { symbol: 'kr', coinValue: 20, position: 'suffix' },
    parentPin: '0908'
  };
  const normalized = normalizeEconomyState(legacy);
  assert.equal(normalized.profiles.length, 1);
  assert.equal(normalized.profiles[0].childName, 'Bocheng');
  assert.equal(normalized.walletBalance, 600);
  assert.equal(normalized.currency.coinValue, 20);

  const withSecond = updateActiveProfileState(
    {
      ...normalized,
      profiles: [
        ...normalized.profiles,
        { ...normalized.profiles[0], id: 'profile-2', childName: 'Alice', walletBalance: 120 }
      ]
    },
    (prev) => ({ ...prev, walletBalance: 650 })
  );
  assert.equal(withSecond.profiles[0].walletBalance, 650);

  const switched = syncActiveProfileToRoot({ ...withSecond, activeProfileId: 'profile-2' });
  assert.equal(switched.childName, 'Alice');
  assert.equal(switched.walletBalance, 120);
});

test('i18n dictionaries have matching keys and interpolate placeholders', () => {
  const svKeys = Object.keys(STRINGS.sv).sort();
  const enKeys = Object.keys(STRINGS.en).sort();
  assert.deepEqual(svKeys, enKeys);
  assert.equal(getSpeechLocale('sv'), 'sv-SE');
  assert.equal(getSpeechLocale('en'), 'en-US');
  assert.equal(translate('en', 'bankSuffix', { name: 'Leo' }), "Leo's Bank");
});
