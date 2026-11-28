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
    // Merge with clean state to fill in any missing fields
    const state = { ...CLEAN_STATE, ...data };
    // Ensure coinValue is 10
    if (!state.currency || state.currency.coinValue !== 10) {
      state.currency = { ...(state.currency || CLEAN_STATE.currency), coinValue: 10 };
    }
    return state;
  } catch (err) {
    console.warn('Failed to load from server, using clean state:', err);
    return CLEAN_STATE;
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
