/**
 * Creates fresh default profile and global state objects for PiggyWise.
 * Kept free of browser APIs so both client storage and Vite server middleware can share it.
 */
export function createCleanProfile(childName = 'Mitt Barn', id = 'profile-1', avatar = '🐷') {
  const nowIso = new Date().toISOString();
  return {
    id,
    childName,
    avatar,
    walletBalance: 0,
    vaultBalance: 0,
    goal: {
      name: 'Min Cykel',
      targetPrice: 500,
      icon: '🚲'
    },
    achievedGoals: [],
    weeklyAllowance: {
      amount: 30,
      dayOfWeek: 0,
      enabled: true,
      lastPayoutDate: nowIso
    },
    goalInterest: {
      enabled: false,
      ratePercent: 10,
      lastInterestDate: nowIso
    },
    chores: [
      { id: 'chore-room', label: 'Städat rummet', amount: 10, icon: '🧹' },
      { id: 'chore-dishes', label: 'Hjälpt med disken', amount: 15, icon: '🍽️' },
      { id: 'chore-book', label: 'Läste en bok', amount: 20, icon: '📚' },
      { id: 'chore-tooth', label: 'Tandfen', amount: 20, icon: '🧚' }
    ],
    choreRequests: [],
    transactions: [],
    wisdomStars: 0,
    starBonus: {
      enabled: false,
      everyStars: 10,
      rewardAmount: 20
    }
  };
}

export function createCleanState() {
  const defaultProfile = createCleanProfile('Mitt Barn', 'profile-1', '🐷');
  return {
    ...defaultProfile,
    activeProfileId: defaultProfile.id,
    profiles: [defaultProfile],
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
    parentPin: '1234',
    language: 'sv',
    lastUpdated: 0
  };
}
