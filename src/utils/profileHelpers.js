import { createCleanProfile, createCleanState } from './defaultState.js';
import { calculateDueAllowances, calculateDueGoalInterest, formatCurrencyAmount } from './economyHelpers.js';

const PROFILE_FIELDS = [
  'childName',
  'avatar',
  'walletBalance',
  'vaultBalance',
  'goal',
  'achievedGoals',
  'weeklyAllowance',
  'goalInterest',
  'chores',
  'choreRequests',
  'transactions',
  'wisdomStars',
  'starBonus'
];

export function extractProfileData(source, fallbackId = 'profile-1') {
  const cleanProfile = createCleanProfile(source?.childName || 'Mitt Barn', fallbackId);
  return {
    id: source?.id || fallbackId,
    childName: source?.childName ?? cleanProfile.childName,
    avatar: source?.avatar || cleanProfile.avatar,
    walletBalance: Number(source?.walletBalance) || 0,
    vaultBalance: Number(source?.vaultBalance) || 0,
    goal: { ...cleanProfile.goal, ...(source?.goal || {}) },
    achievedGoals: Array.isArray(source?.achievedGoals) ? source.achievedGoals : [],
    weeklyAllowance: { ...cleanProfile.weeklyAllowance, ...(source?.weeklyAllowance || {}) },
    goalInterest: { ...cleanProfile.goalInterest, ...(source?.goalInterest || {}) },
    chores: Array.isArray(source?.chores) ? source.chores : cleanProfile.chores,
    choreRequests: Array.isArray(source?.choreRequests) ? source.choreRequests : [],
    transactions: Array.isArray(source?.transactions) ? source.transactions : [],
    wisdomStars: Number(source?.wisdomStars) || 0,
    starBonus: { ...cleanProfile.starBonus, ...(source?.starBonus || {}) }
  };
}

/**
 * Mirrors the active profile's fields onto the top-level state object so components
 * can read `state.walletBalance`, `state.goal`, etc. directly.
 */
export function syncActiveProfileToRoot(state) {
  const profiles = Array.isArray(state.profiles) && state.profiles.length > 0
    ? state.profiles
    : [extractProfileData(state, 'profile-1')];

  const active = profiles.find((p) => p.id === state.activeProfileId) || profiles[0];
  const mirrored = {};
  for (const key of PROFILE_FIELDS) {
    mirrored[key] = active[key];
  }

  return {
    ...state,
    ...mirrored,
    activeProfileId: active.id,
    profiles
  };
}

/**
 * Normalizes both legacy single-child JSON and multi-profile JSON into a valid state.
 */
export function normalizeEconomyState(data) {
  const clean = createCleanState();
  const hasProfiles = Array.isArray(data?.profiles) && data.profiles.length > 0;

  const profiles = hasProfiles
    ? data.profiles.map((p, idx) => extractProfileData(p, `profile-${idx + 1}`))
    : [extractProfileData(data || clean, 'profile-1')];

  const activeProfileId =
    data?.activeProfileId && profiles.some((p) => p.id === data.activeProfileId)
      ? data.activeProfileId
      : profiles[0].id;

  const base = {
    ...clean,
    ...(data || {}),
    currency: {
      ...clean.currency,
      ...(data?.currency || {}),
      coinValue: Math.max(1, parseInt(data?.currency?.coinValue, 10) || clean.currency.coinValue)
    },
    anchorTreats: Array.isArray(data?.anchorTreats) ? data.anchorTreats : clean.anchorTreats,
    parentPin: data?.parentPin || clean.parentPin,
    language: data?.language === 'en' ? 'en' : 'sv',
    activeProfileId,
    profiles,
    lastUpdated: Number(data?.lastUpdated) || 0
  };

  return syncActiveProfileToRoot(base);
}

/**
 * Updates state via an updater and keeps the active entry in `state.profiles` synchronized.
 */
export function updateActiveProfileState(prev, updater) {
  const next = typeof updater === 'function' ? updater(prev) : updater;
  const activeId = next.activeProfileId || prev.activeProfileId;

  const updatedActive = extractProfileData(next, activeId);
  const nextProfiles = (next.profiles || prev.profiles || []).map((p) =>
    p.id === activeId ? updatedActive : p
  );

  return syncActiveProfileToRoot({
    ...next,
    activeProfileId: activeId,
    profiles: nextProfiles,
    lastUpdated: Date.now()
  });
}

/**
 * Processes due weekly allowance and savings interest across all profiles.
 */
export function applyScheduledPayouts(state, now = new Date()) {
  let changed = false;
  const notices = [];

  const nextProfiles = (state.profiles || []).map((profile) => {
    let nextProfile = { ...profile };
    const newTransactions = [];

    const due = calculateDueAllowances(nextProfile.weeklyAllowance, now);
    if (due.count > 0) {
      changed = true;
      nextProfile = {
        ...nextProfile,
        walletBalance: nextProfile.walletBalance + due.totalAmount,
        weeklyAllowance: {
          ...nextProfile.weeklyAllowance,
          lastPayoutDate: due.newLastPayoutDate
        }
      };
      newTransactions.push({
        id: `tx-allowance-${Date.now()}-${profile.id}`,
        date: now.toISOString(),
        type: 'allowance',
        amount: due.totalAmount,
        note: `Veckopeng (+${due.count} vecka${due.count > 1 ? 'r' : ''})`,
        icon: '🎁'
      });
      if (profile.id === state.activeProfileId) {
        notices.push(
          `Veckopengen har kommit! +${formatCurrencyAmount(due.totalAmount, state.currency)}`
        );
      }
    }

    const dueInterest = calculateDueGoalInterest(nextProfile.vaultBalance, nextProfile.goalInterest, now);
    if (dueInterest.totalInterest > 0) {
      changed = true;
      nextProfile = {
        ...nextProfile,
        vaultBalance: nextProfile.vaultBalance + dueInterest.totalInterest,
        goalInterest: {
          ...nextProfile.goalInterest,
          lastInterestDate: dueInterest.newLastInterestDate
        }
      };
      newTransactions.push({
        id: `tx-interest-${Date.now() + 1}-${profile.id}`,
        date: now.toISOString(),
        type: 'savings_interest',
        amount: dueInterest.totalInterest,
        note: `Sparränta i drömmålet (+${dueInterest.weeks} vecka${dueInterest.weeks > 1 ? 'r' : ''})`,
        icon: '🌱'
      });
      if (profile.id === state.activeProfileId) {
        notices.push(
          `Sparränta! +${formatCurrencyAmount(dueInterest.totalInterest, state.currency)} i drömmålet`
        );
      }
    }

    if (newTransactions.length > 0) {
      nextProfile = {
        ...nextProfile,
        transactions: [...newTransactions, ...nextProfile.transactions]
      };
    }

    return nextProfile;
  });

  if (!changed) {
    return { state, changed: false, notices: [] };
  }

  const nextState = syncActiveProfileToRoot({
    ...state,
    profiles: nextProfiles,
    lastUpdated: Date.now()
  });

  return { state: nextState, changed: true, notices };
}
