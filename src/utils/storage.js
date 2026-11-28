// Server-side storage via /api/state endpoints
// All devices share one single JSON database on the server

const API_URL = '/api/state';

export const CLEAN_STATE = {
  childName: 'Mitt Barn',
  walletBalance: 0,
  vaultBalance: 0,
  goal: {
    name: 'Min Cykel',
    targetPrice: 500,
    icon: '🚲'
  },
  weeklyAllowance: {
    amount: 30,
    dayOfWeek: 0,
    enabled: true,
    lastPayoutDate: new Date().toISOString()
  },
  currency: {
    symbol: 'kr',
    code: 'SEK',
    coinValue: 10,
    position: 'suffix'
  },
  anchorTreats: [
    { id: 'candy', name: 'Klubba / Godis', price: 5, icon: '🍭', bg: '#ffebee', color: '#e53935' },
    { id: 'icecream', name: 'Glass', price: 20, icon: '🍦', bg: '#fff8e1', color: '#f57f17' },
    { id: 'toy', name: 'Liten Leksak', price: 50, icon: '🧸', bg: '#e8f5e9', color: '#2e7d32' },
    { id: 'game', name: 'Spel / Robux', price: 100, icon: '🎮', bg: '#e1f5fe', color: '#0277bd' },
    { id: 'cinema', name: 'Bio / Nöje', price: 120, icon: '🍿', bg: '#f3e5f5', color: '#7b1fa2' }
  ],
  transactions: [],
  wisdomStars: 0,
  parentPin: '1234'
};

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
