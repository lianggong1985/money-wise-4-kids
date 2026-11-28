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
