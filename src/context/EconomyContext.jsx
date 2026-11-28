import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { loadEconomyState, saveEconomyState, resetToCleanState, CLEAN_STATE } from '../utils/storage';
import { playBubblePop, playCoinJingle, playJoyfulFanfare, playPiggySqueak, setSpeechLanguage } from '../utils/soundEffects';
import { formatCurrencyAmount } from '../utils/economyHelpers';
import { translate } from '../utils/i18n';
import { createCleanProfile } from '../utils/defaultState';
import {
  applyScheduledPayouts,
  syncActiveProfileToRoot,
  updateActiveProfileState
} from '../utils/profileHelpers';

const EconomyContext = createContext(null);

export function EconomyProvider({ children }) {
  const [state, setState] = useState(CLEAN_STATE);
  const [isLoading, setIsLoading] = useState(true);
  const [notification, setNotification] = useState(null);
  const saveTimerRef = useRef(null);
  const notifTimerRef = useRef(null);
  const hasPendingSaveRef = useRef(false);
  const stateRef = useRef(state);

  useEffect(() => {
    stateRef.current = state;
    setSpeechLanguage(state.language || 'sv');
  }, [state]);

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

  const commitStateUpdate = useCallback((updater) => {
    hasPendingSaveRef.current = true;
    setState((prev) => updateActiveProfileState(prev, updater));
  }, []);

  // Load state from server on mount and apply any due weekly allowance & savings interest
  useEffect(() => {
    let active = true;
    loadEconomyState().then((loaded) => {
      if (!active) return;

      const { state: processed, changed, notices } = applyScheduledPayouts(loaded, new Date());
      if (changed) {
        hasPendingSaveRef.current = true;
        setState(processed);
        if (notices.length > 0) {
          playCoinJingle();
          showNotification(notices.join(' • '), 'success', '🎁');
        }
      } else {
        setState(loaded);
      }
      setIsLoading(false);
    });
    return () => {
      active = false;
    };
  }, [showNotification]);

  // Debounced auto-save to server on state change (300ms debounce)
  useEffect(() => {
    if (isLoading || !hasPendingSaveRef.current) return;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(async () => {
      await saveEconomyState(state);
      hasPendingSaveRef.current = false;
    }, 300);
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [state, isLoading]);

  // Format currency (e.g. "40 kr" or "$40")
  const formatMoney = (amount) => formatCurrencyAmount(amount, state.currency);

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

    commitStateUpdate((prev) => ({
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

    const currentStars = state.wisdomStars || 0;
    const nextStars = currentStars + 1;
    const bonusCfg = state.starBonus || {};
    const everyStars = Math.max(1, parseInt(bonusCfg.everyStars, 10) || 10);
    const rewardAmount = Number(bonusCfg.rewardAmount) || 0;
    const earnedBonus = Boolean(bonusCfg.enabled && rewardAmount > 0 && nextStars % everyStars === 0);

    commitStateUpdate((prev) => {
      const baseTx = {
        id: `tx-${Date.now()}`,
        date: new Date().toISOString(),
        type: 'save_decision',
        amount: 0,
        note: `Smart sparat! Sparade ${formatMoney(savedAmount)} istället för "${itemName}" (+1 ⭐)`,
        icon: '⭐'
      };
      const nextTransactions = [baseTx, ...prev.transactions];
      if (earnedBonus) {
        nextTransactions.unshift({
          id: `tx-star-bonus-${Date.now()}`,
          date: new Date().toISOString(),
          type: 'parent_bonus',
          amount: rewardAmount,
          note: `Stjärnbonus vid ${nextStars} Spar-stjärnor!`,
          icon: '🌟'
        });
      }

      return {
        ...prev,
        wisdomStars: (prev.wisdomStars || 0) + 1,
        walletBalance: earnedBonus ? prev.walletBalance + rewardAmount : prev.walletBalance,
        transactions: nextTransactions
      };
    });

    if (earnedBonus) {
      playCoinJingle();
      showNotification(
        `Miljstolpe! ${nextStars} ⭐ gav +${formatMoney(rewardAmount)} stjärnbonus!`,
        'celebrate',
        '🌟'
      );
    } else {
      showNotification('Superbra sparat! +1 Spar-stjärna ⭐', 'celebrate', '🌟');
    }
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

    commitStateUpdate((prev) => ({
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

    commitStateUpdate((prev) => ({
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

  // Claim completed Dream Goal
  const claimDreamGoal = () => {
    const targetPrice = Number(state.goal?.targetPrice) || 0;
    if (targetPrice <= 0 || state.vaultBalance < targetPrice) {
      showNotification('Du behöver spara lite till först!', 'warning', '⚠️');
      return false;
    }

    playJoyfulFanfare();
    const claimedGoal = {
      id: `goal-${Date.now()}`,
      name: state.goal.name,
      icon: state.goal.icon || '🏆',
      targetPrice,
      achievedAt: new Date().toISOString()
    };

    commitStateUpdate((prev) => ({
      ...prev,
      vaultBalance: Math.max(0, prev.vaultBalance - targetPrice),
      achievedGoals: [claimedGoal, ...(prev.achievedGoals || [])],
      transactions: [
        {
          id: `tx-${Date.now()}`,
          date: new Date().toISOString(),
          type: 'goal_claimed',
          amount: targetPrice,
          note: `Uppnådde drömmålet: ${prev.goal.name}!`,
          icon: '🏆'
        },
        ...prev.transactions
      ]
    }));

    showNotification(`Grattis! Du klarade ${state.goal.name}! 🏆`, 'celebrate', '🏆');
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

    commitStateUpdate((prev) => {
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

  // Child marks a chore done for parent approval
  const requestChoreCompletion = (chore) => {
    const existing = (state.choreRequests || []).some((req) => req.choreId === chore.id);
    if (existing) {
      showNotification('Väntar redan på att föräldern godkänner denna syssla!', 'info', '⏳');
      return false;
    }

    playBubblePop();
    const request = {
      id: `req-${Date.now()}`,
      choreId: chore.id,
      label: chore.label,
      amount: Number(chore.amount) || 0,
      icon: chore.icon || '🧹',
      requestedAt: new Date().toISOString()
    };

    commitStateUpdate((prev) => ({
      ...prev,
      choreRequests: [request, ...(prev.choreRequests || [])]
    }));

    showNotification(`Skickade "${chore.label}" till föräldern! 🙋`, 'success', '🙋');
    return true;
  };

  // Parent approves or declines a pending chore request
  const resolveChoreRequest = (requestId, approved) => {
    const targetReq = (state.choreRequests || []).find((req) => req.id === requestId);
    if (!targetReq) return;

    if (approved) {
      playCoinJingle();
      commitStateUpdate((prev) => ({
        ...prev,
        walletBalance: prev.walletBalance + targetReq.amount,
        choreRequests: (prev.choreRequests || []).filter((req) => req.id !== requestId),
        transactions: [
          {
            id: `tx-${Date.now()}`,
            date: new Date().toISOString(),
            type: 'parent_bonus',
            amount: targetReq.amount,
            note: `${targetReq.icon} ${targetReq.label}`,
            icon: targetReq.icon || '🌟'
          },
          ...prev.transactions
        ]
      }));
      showNotification(`Godkänd! +${formatMoney(targetReq.amount)} för ${targetReq.label}`, 'success', '✅');
    } else {
      playBubblePop();
      commitStateUpdate((prev) => ({
        ...prev,
        choreRequests: (prev.choreRequests || []).filter((req) => req.id !== requestId)
      }));
      showNotification(`Avvisade "${targetReq.label}"`, 'info', '📝');
    }
  };

  const updateSettings = (updates) => {
    playBubblePop();
    commitStateUpdate((prev) => ({ ...prev, ...updates }));
    showNotification('Inställningar sparade!', 'success', '⚙️');
  };

  const toggleLanguage = () => {
    playBubblePop();
    const nextLang = state.language === 'en' ? 'sv' : 'en';
    setSpeechLanguage(nextLang);
    commitStateUpdate((prev) => ({ ...prev, language: nextLang }));
    showNotification(
      nextLang === 'en' ? 'Switched to English 🇬🇧' : 'Bytte till Svenska 🇸🇪',
      'info',
      nextLang === 'en' ? '🇬🇧' : '🇸🇪'
    );
  };

  const t = useCallback(
    (key, vars) => translate(state.language || 'sv', key, vars),
    [state.language]
  );

  const switchProfile = (profileId) => {
    if (profileId === state.activeProfileId) return;
    playBubblePop();
    hasPendingSaveRef.current = true;
    setState((prev) => {
      const target = (prev.profiles || []).find((p) => p.id === profileId);
      if (!target) return prev;
      return syncActiveProfileToRoot({
        ...prev,
        activeProfileId: target.id,
        lastUpdated: Date.now()
      });
    });
    const nextProfile = (state.profiles || []).find((p) => p.id === profileId);
    if (nextProfile) {
      showNotification(`Bytte till ${nextProfile.childName}s sparbank`, 'info', nextProfile.avatar || '🐷');
    }
  };

  const addProfile = (name, avatar = '🦁') => {
    const trimmed = (name || '').trim();
    if (!trimmed) return null;
    playBubblePop();
    const newProfile = createCleanProfile(trimmed, `profile-${Date.now()}`, avatar);
    hasPendingSaveRef.current = true;
    setState((prev) =>
      syncActiveProfileToRoot({
        ...prev,
        profiles: [...(prev.profiles || []), newProfile],
        activeProfileId: newProfile.id,
        lastUpdated: Date.now()
      })
    );
    showNotification(`Skapade sparbank för ${trimmed}!`, 'success', avatar);
    return newProfile.id;
  };

  const deleteProfile = (profileId) => {
    if ((state.profiles || []).length <= 1) return;
    playBubblePop();
    hasPendingSaveRef.current = true;
    setState((prev) => {
      const remaining = (prev.profiles || []).filter((p) => p.id !== profileId);
      if (remaining.length === 0) return prev;
      const nextActiveId =
        prev.activeProfileId === profileId ? remaining[0].id : prev.activeProfileId;
      return syncActiveProfileToRoot({
        ...prev,
        profiles: remaining,
        activeProfileId: nextActiveId,
        lastUpdated: Date.now()
      });
    });
    showNotification('Tog bort profil', 'info', '🗑️');
  };

  const resetData = async () => {
    const clean = await resetToCleanState();
    hasPendingSaveRef.current = false;
    setState(clean);
    playBubblePop();
    showNotification('Återställt till rent startläge', 'info', '🔄');
  };

  // Periodic refresh from server (every 10 seconds) to keep devices in sync
  useEffect(() => {
    if (isLoading) return;
    const interval = setInterval(async () => {
      if (hasPendingSaveRef.current) return;
      try {
        const serverState = await loadEconomyState();
        const localState = stateRef.current;
        const serverUpdated = serverState.lastUpdated || 0;
        const localUpdated = localState.lastUpdated || 0;

        if (serverUpdated > localUpdated) {
          setState(serverState);
        } else if (serverUpdated === 0 && localUpdated === 0 && JSON.stringify(serverState) !== JSON.stringify(localState)) {
          setState(serverState);
        }
      } catch {
        // silently ignore sync errors
      }
    }, 10000);
    return () => clearInterval(interval);
  }, [isLoading]);

  if (isLoading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', flexDirection: 'column', gap: '16px' }}>
        <div style={{ fontSize: '72px', animation: 'piggyWiggle 0.8s infinite alternate' }}>🐷</div>
        <div style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '20px', fontWeight: 700, color: '#64748b' }}>
          {translate(state.language || 'sv', 'loading')}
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
        claimDreamGoal,
        parentAdjustBalance,
        requestChoreCompletion,
        resolveChoreRequest,
        switchProfile,
        addProfile,
        deleteProfile,
        updateSettings,
        toggleLanguage,
        t,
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
