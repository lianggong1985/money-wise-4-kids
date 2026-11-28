import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { loadEconomyState, saveEconomyState, resetToCleanState, CLEAN_STATE } from '../utils/storage';
import { playBubblePop, playCoinJingle, playJoyfulFanfare, playPiggySqueak } from '../utils/soundEffects';

const EconomyContext = createContext(null);

export function EconomyProvider({ children }) {
  const [state, setState] = useState(CLEAN_STATE);
  const [isLoading, setIsLoading] = useState(true);
  const [notification, setNotification] = useState(null);
  const saveTimerRef = useRef(null);
  const notifTimerRef = useRef(null);

  // Load state from server on mount
  useEffect(() => {
    loadEconomyState().then((loaded) => {
      setState(loaded);
      setIsLoading(false);
    });
  }, []);

  // Debounced auto-save to server on state change (300ms debounce)
  useEffect(() => {
    if (isLoading) return; // Don't save while initial loading
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      saveEconomyState(state);
    }, 300);
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [state, isLoading]);

  // Check automated weekly allowance on load
  useEffect(() => {
    if (!isLoading) {
      checkAllowanceSchedule();
    }
  }, [isLoading]);

  const showNotification = useCallback((message, type = 'info', icon = '✨') => {
    if (notifTimerRef.current) clearTimeout(notifTimerRef.current);
    setNotification({ message, type, icon, id: Date.now() });
    notifTimerRef.current = setTimeout(() => {
      setNotification(null);
      notifTimerRef.current = null;
    }, 4500);
  }, []);

  useEffect(() => {
    return () => {
      if (notifTimerRef.current) clearTimeout(notifTimerRef.current);
    };
  }, []);

  const checkAllowanceSchedule = () => {
    const { weeklyAllowance } = state;
    if (!weeklyAllowance || !weeklyAllowance.enabled) return;

    const lastDate = new Date(weeklyAllowance.lastPayoutDate);
    const now = new Date();
    const diffDays = (now - lastDate) / (1000 * 60 * 60 * 24);

    if (diffDays >= 7) {
      const weeksToGrant = Math.floor(diffDays / 7);
      const totalAmount = weeksToGrant * weeklyAllowance.amount;
      const newLastPayoutDate = new Date(lastDate.getTime() + weeksToGrant * 7 * 86400000).toISOString();

      setState((prev) => ({
        ...prev,
        walletBalance: prev.walletBalance + totalAmount,
        weeklyAllowance: {
          ...prev.weeklyAllowance,
          lastPayoutDate: newLastPayoutDate
        },
        transactions: [
          {
            id: `tx-allowance-${Date.now()}`,
            date: new Date().toISOString(),
            type: 'allowance',
            amount: totalAmount,
            note: `Veckopeng (+${weeksToGrant} vecka${weeksToGrant > 1 ? 'r' : ''})`,
            icon: '🎁'
          },
          ...prev.transactions
        ]
      }));

      playCoinJingle();
      showNotification(`Veckopengen har kommit! +${formatMoney(totalAmount)}`, 'success', '🎁');
    }
  };

  // Format currency (e.g. "40 kr" or "$40")
  const formatMoney = (amount) => {
    const num = Math.round(Number(amount) || 0);
    const { symbol = 'kr', position = 'suffix' } = state.currency;
    return position === 'suffix' ? `${num} ${symbol}` : `${symbol}${num}`;
  };

  // Convert to physical coin count
  const toCoinCount = (amount) => {
    const coinVal = state.currency.coinValue || 10;
    return Math.max(0, Math.round((Number(amount) || 0) / coinVal));
  };

  // Record a purchase
  const recordSpend = (amount, note, icon = '🛍️') => {
    const parsedAmount = Math.max(0, parseFloat(amount));
    if (parsedAmount <= 0) return false;
    if (parsedAmount > state.walletBalance) {
      showNotification('Inte tillräckligt med mynt i spargrisen!', 'warning', '⚠️');
      return false;
    }

    playCoinJingle();

    setState((prev) => ({
      ...prev,
      walletBalance: Math.max(0, prev.walletBalance - parsedAmount),
      transactions: [
        {
          id: `tx-${Date.now()}`,
          date: new Date().toISOString(),
          type: 'spend',
          amount: parsedAmount,
          note: note || 'Köp',
          icon: icon || '🛍️'
        },
        ...prev.transactions
      ]
    }));

    showNotification(`Handlade för ${formatMoney(parsedAmount)}`, 'spend', '🛍️');
    return true;
  };

  // Reward smart decision
  const decideToSave = (savedAmount, itemName = 'godis') => {
    playJoyfulFanfare();

    setState((prev) => ({
      ...prev,
      wisdomStars: prev.wisdomStars + 1,
      transactions: [
        {
          id: `tx-${Date.now()}`,
          date: new Date().toISOString(),
          type: 'save_decision',
          amount: 0,
          note: `Smart sparat! Sparade ${formatMoney(savedAmount)} istället för "${itemName}" (+1 ⭐)`,
          icon: '⭐'
        },
        ...prev.transactions
      ]
    }));

    showNotification('Superbra sparat! +1 Spar-stjärna ⭐', 'celebrate', '🌟');
  };

  // Deposit to goal vault
  const depositToVault = (amount) => {
    const parsedAmount = Math.max(0, parseFloat(amount));
    if (parsedAmount <= 0) return false;
    if (parsedAmount > state.walletBalance) {
      showNotification('Inte tillräckligt i plånboken!', 'warning', '⚠️');
      return false;
    }

    playCoinJingle();

    setState((prev) => ({
      ...prev,
      walletBalance: prev.walletBalance - parsedAmount,
      vaultBalance: prev.vaultBalance + parsedAmount,
      transactions: [
        {
          id: `tx-${Date.now()}`,
          date: new Date().toISOString(),
          type: 'vault_deposit',
          amount: parsedAmount,
          note: `Lagt i Drömmålet (${prev.goal.name})`,
          icon: '🎯'
        },
        ...prev.transactions
      ]
    }));

    showNotification(`Sparade ${formatMoney(parsedAmount)} till ${state.goal.name}!`, 'success', '🎯');
    return true;
  };

  // Withdraw from goal vault
  const withdrawFromVault = (amount) => {
    const parsedAmount = Math.max(0, parseFloat(amount));
    if (parsedAmount <= 0) return false;
    if (parsedAmount > state.vaultBalance) {
      showNotification('Inte tillräckligt sparat i målet!', 'warning', '⚠️');
      return false;
    }

    playPiggySqueak();

    setState((prev) => ({
      ...prev,
      vaultBalance: prev.vaultBalance - parsedAmount,
      walletBalance: prev.walletBalance + parsedAmount,
      transactions: [
        {
          id: `tx-${Date.now()}`,
          date: new Date().toISOString(),
          type: 'vault_withdraw',
          amount: parsedAmount,
          note: 'Tog från Drömmålet till spargrisen',
          icon: '🐷'
        },
        ...prev.transactions
      ]
    }));

    showNotification(`Flyttade ${formatMoney(parsedAmount)} till spargrisen`, 'info', '🐷');
    return true;
  };

  // Parent adjustment
  const parentAdjustBalance = (amount, note, target = 'wallet') => {
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount === 0) return;

    if (parsedAmount > 0) {
      playCoinJingle();
    } else {
      playBubblePop();
    }

    setState((prev) => {
      let newWallet = prev.walletBalance;
      let newVault = prev.vaultBalance;

      if (target === 'vault') {
        newVault = Math.max(0, newVault + parsedAmount);
      } else {
        newWallet = Math.max(0, newWallet + parsedAmount);
      }

      return {
        ...prev,
        walletBalance: newWallet,
        vaultBalance: newVault,
        transactions: [
          {
            id: `tx-${Date.now()}`,
            date: new Date().toISOString(),
            type: parsedAmount > 0 ? 'parent_bonus' : 'parent_deduct',
            amount: Math.abs(parsedAmount),
            note: note || (parsedAmount > 0 ? 'Syssla / Belöning' : 'Justering'),
            icon: parsedAmount > 0 ? '🌟' : '📝'
          },
          ...prev.transactions
        ]
      };
    });

    showNotification(`Ändrat: ${parsedAmount > 0 ? '+' : ''}${formatMoney(parsedAmount)}`, 'info', '🔧');
  };

  const updateSettings = (updates) => {
    playBubblePop();
    setState((prev) => ({ ...prev, ...updates }));
    showNotification('Inställningar sparade!', 'success', '⚙️');
  };

  const resetData = async () => {
    const clean = await resetToCleanState();
    setState(clean);
    playBubblePop();
    showNotification('Återställt till rent startläge', 'info', '🔄');
  };

  // Periodic refresh from server (every 10 seconds) to keep devices in sync
  useEffect(() => {
    if (isLoading) return;
    const interval = setInterval(async () => {
      try {
        const serverState = await loadEconomyState();
        // Only update if server has newer transactions
        if (serverState.transactions && serverState.transactions.length > 0) {
          const serverLatest = serverState.transactions[0]?.id;
          const localLatest = state.transactions[0]?.id;
          if (serverLatest && serverLatest !== localLatest) {
            setState(serverState);
          }
        }
      } catch {
        // silently ignore sync errors
      }
    }, 10000);
    return () => clearInterval(interval);
  }, [isLoading, state.transactions]);

  if (isLoading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', flexDirection: 'column', gap: '16px' }}>
        <div style={{ fontSize: '72px', animation: 'piggyWiggle 0.8s infinite alternate' }}>🐷</div>
        <div style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '20px', fontWeight: 700, color: '#64748b' }}>
          Laddar PiggyWise...
        </div>
      </div>
    );
  }

  return (
    <EconomyContext.Provider
      value={{
        ...state,
        formatMoney,
        toCoinCount,
        recordSpend,
        decideToSave,
        depositToVault,
        withdrawFromVault,
        parentAdjustBalance,
        updateSettings,
        resetData,
        notification,
        dismissNotification: () => setNotification(null)
      }}
    >
      {children}
    </EconomyContext.Provider>
  );
}

export function useEconomy() {
  const ctx = useContext(EconomyContext);
  if (!ctx) throw new Error('useEconomy must be used within an EconomyProvider');
  return ctx;
}
