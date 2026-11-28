import { createCleanState } from './defaultState';

// Server-side storage via /api/state endpoints
// All devices share one single JSON database on the server

const API_URL = '/api/state';

export const CLEAN_STATE = createCleanState();

// Load state from server (shared across all devices)
export async function loadEconomyState() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const clean = createCleanState();
    // Merge with clean state to fill in any missing fields
    const state = {
      ...clean,
      ...data,
      goal: { ...clean.goal, ...(data?.goal || {}) },
      achievedGoals: Array.isArray(data?.achievedGoals) ? data.achievedGoals : [],
      chores: Array.isArray(data?.chores) ? data.chores : clean.chores,
      choreRequests: Array.isArray(data?.choreRequests) ? data.choreRequests : [],
      starBonus: { ...clean.starBonus, ...(data?.starBonus || {}) },
      weeklyAllowance: { ...clean.weeklyAllowance, ...(data?.weeklyAllowance || {}) },
      goalInterest: { ...clean.goalInterest, ...(data?.goalInterest || {}) },
      currency: {
        ...clean.currency,
        ...(data?.currency || {}),
        coinValue: Math.max(1, parseInt(data?.currency?.coinValue, 10) || clean.currency.coinValue)
      }
    };
    return state;
  } catch (err) {
    console.warn('Failed to load from server, using clean state:', err);
    return createCleanState();
  }
}

// Save state to server (instantly available to all devices)
export async function saveEconomyState(state) {
  try {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state)
    });
  } catch (err) {
    console.error('Failed to save state to server:', err);
  }
}

// Reset to clean state (no demo data)
export async function resetToCleanState() {
  await saveEconomyState(CLEAN_STATE);
  return CLEAN_STATE;
}
