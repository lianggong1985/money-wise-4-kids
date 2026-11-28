/**
 * Pure domain helpers for PiggyWise allowance scheduling, formatting, and state updates.
 */

/**
 * Computes how many scheduled weekly allowance payouts are due up to `now`
 * based on `weeklyAllowance.dayOfWeek` (0 = Sunday .. 6 = Saturday) and `lastPayoutDate`.
 */
export function calculateDueAllowances(weeklyAllowance, now = new Date()) {
  if (!weeklyAllowance || !weeklyAllowance.enabled) {
    return { count: 0, totalAmount: 0, newLastPayoutDate: weeklyAllowance?.lastPayoutDate };
  }

  const amount = Number(weeklyAllowance.amount) || 0;
  if (amount <= 0) {
    return { count: 0, totalAmount: 0, newLastPayoutDate: weeklyAllowance.lastPayoutDate };
  }

  const lastDate = new Date(weeklyAllowance.lastPayoutDate);
  if (Number.isNaN(lastDate.getTime())) {
    return { count: 0, totalAmount: 0, newLastPayoutDate: now.toISOString() };
  }

  const targetDay = Math.min(6, Math.max(0, parseInt(weeklyAllowance.dayOfWeek ?? 0, 10) || 0));

  // Start from the local calendar day of lastPayoutDate
  const cursor = new Date(lastDate.getFullYear(), lastDate.getMonth(), lastDate.getDate());
  const daysUntilTarget = (targetDay - cursor.getDay() + 7) % 7;
  cursor.setDate(cursor.getDate() + (daysUntilTarget === 0 ? 7 : daysUntilTarget));

  let count = 0;
  let lastCountedDate = null;

  while (cursor.getTime() <= now.getTime()) {
    count += 1;
    lastCountedDate = new Date(cursor.getTime());
    cursor.setDate(cursor.getDate() + 7);
  }

  if (count === 0) {
    return { count: 0, totalAmount: 0, newLastPayoutDate: weeklyAllowance.lastPayoutDate };
  }

  return {
    count,
    totalAmount: count * amount,
    newLastPayoutDate: lastCountedDate.toISOString()
  };
}

/**
 * Formats a numeric money amount according to currency settings.
 */
export function formatCurrencyAmount(amount, currency = { symbol: 'kr', position: 'suffix' }) {
  const num = Math.round(Number(amount) || 0);
  const symbol = currency?.symbol || 'kr';
  const position = currency?.position || 'suffix';
  return position === 'suffix' ? `${num} ${symbol}` : `${symbol}${num}`;
}

export const STAR_MILESTONES = [
  { stars: 1, id: 'sprout', icon: '🌱', titleSv: 'Spar-Frö', titleEn: 'Savings Sprout' },
  { stars: 5, id: 'apprentice', icon: '🐥', titleSv: 'Spar-Lärling', titleEn: 'Savings Apprentice' },
  { stars: 10, id: 'master', icon: '🦊', titleSv: 'Mynt-Mästare', titleEn: 'Coin Master' },
  { stars: 25, id: 'detective', icon: '🦉', titleSv: 'Guld-Detektiv', titleEn: 'Gold Detective' },
  { stars: 50, id: 'legend', icon: '👑', titleSv: 'Spar-Legend', titleEn: 'Savings Legend' }
];

/**
 * Returns the child's current Wisdom Star milestone badge, next milestone, and unlocked list.
 */
export function getStarMilestoneProgress(wisdomStars = 0) {
  const stars = Math.max(0, Number(wisdomStars) || 0);
  const unlockedBadges = STAR_MILESTONES.filter((m) => stars >= m.stars);
  const currentBadge = unlockedBadges.length > 0 ? unlockedBadges[unlockedBadges.length - 1] : null;
  const nextBadge = STAR_MILESTONES.find((m) => stars < m.stars) || null;
  const starsToNext = nextBadge ? nextBadge.stars - stars : 0;

  return {
    currentBadge,
    nextBadge,
    starsToNext,
    unlockedBadges
  };
}

/**
 * Calculates weekly savings interest (parent match) accrued on the Dream Goal vault.
 */
export function calculateDueGoalInterest(vaultBalance, goalInterest, now = new Date()) {
  const balance = Math.max(0, Number(vaultBalance) || 0);
  const rate = Math.max(0, Number(goalInterest?.ratePercent) || 0);

  if (!goalInterest?.enabled || rate <= 0 || balance <= 0) {
    return {
      weeks: 0,
      totalInterest: 0,
      newLastInterestDate: goalInterest?.lastInterestDate || now.toISOString()
    };
  }

  const lastDate = new Date(goalInterest.lastInterestDate);
  if (Number.isNaN(lastDate.getTime())) {
    return {
      weeks: 0,
      totalInterest: 0,
      newLastInterestDate: now.toISOString()
    };
  }

  const weekMs = 7 * 86400000;
  const elapsedMs = now.getTime() - lastDate.getTime();
  const weeks = Math.floor(elapsedMs / weekMs);

  if (weeks <= 0) {
    return {
      weeks: 0,
      totalInterest: 0,
      newLastInterestDate: goalInterest.lastInterestDate
    };
  }

  let runningBalance = balance;
  let totalInterest = 0;

  for (let i = 0; i < weeks; i += 1) {
    const weeklyGain = Math.max(1, Math.round((runningBalance * rate) / 100));
    totalInterest += weeklyGain;
    runningBalance += weeklyGain;
  }

  return {
    weeks,
    totalInterest,
    newLastInterestDate: new Date(lastDate.getTime() + weeks * weekMs).toISOString()
  };
}
