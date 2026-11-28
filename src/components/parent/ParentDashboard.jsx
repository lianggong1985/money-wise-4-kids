import React, { useState } from 'react';
import { useEconomy } from '../../context/EconomyContext';
import { playBubblePop } from '../../utils/soundEffects';

export function ParentDashboard({ onExit }) {
  const {
    childName,
    avatar = '🐷',
    profiles = [],
    activeProfileId,
    goal,
    weeklyAllowance,
    goalInterest = { enabled: false, ratePercent: 10 },
    starBonus = { enabled: false, everyStars: 10, rewardAmount: 20 },
    currency,
    anchorTreats,
    chores = [],
    choreRequests = [],
    walletBalance,
    vaultBalance,
    parentPin,
    formatMoney,
    updateSettings,
    switchProfile,
    addProfile,
    deleteProfile,
    parentAdjustBalance,
    resolveChoreRequest,
    resetData,
    t,
    language = 'sv',
    toggleLanguage
  } = useEconomy();

  const [activeTab, setActiveTab] = useState('allowance');

  // Allowance form state
  const [allowanceAmount, setAllowanceAmount] = useState(weeklyAllowance.amount);
  const [allowanceEnabled, setAllowanceEnabled] = useState(weeklyAllowance.enabled);
  const [allowanceDay, setAllowanceDay] = useState(weeklyAllowance.dayOfWeek);

  // Star bonus form state
  const [starBonusEnabled, setStarBonusEnabled] = useState(Boolean(starBonus?.enabled));
  const [starBonusEvery, setStarBonusEvery] = useState(starBonus?.everyStars || 10);
  const [starBonusReward, setStarBonusReward] = useState(starBonus?.rewardAmount || 20);

  // Weekly goal interest form state
  const [interestEnabled, setInterestEnabled] = useState(Boolean(goalInterest?.enabled));
  const [interestRate, setInterestRate] = useState(goalInterest?.ratePercent || 10);

  // Manual adjustment state
  const [adjustAmount, setAdjustAmount] = useState('20');
  const [adjustReason, setAdjustReason] = useState('Städat rummet och hjälpt till');
  const [adjustTarget, setAdjustTarget] = useState('wallet');

  // Treat creator state
  const [newTreatName, setNewTreatName] = useState('');
  const [newTreatPrice, setNewTreatPrice] = useState('15');
  const [newTreatIcon, setNewTreatIcon] = useState('⭐');

  // Chore creator state
  const [newChoreLabel, setNewChoreLabel] = useState('');
  const [newChoreAmount, setNewChoreAmount] = useState('15');
  const [newChoreIcon, setNewChoreIcon] = useState('🧹');

  // Currency & Settings state
  const [childNameInput, setChildNameInput] = useState(childName);
  const [childAvatarInput, setChildAvatarInput] = useState(avatar);
  const [currencySymbol, setCurrencySymbol] = useState(currency.symbol);
  const [coinValue, setCoinValue] = useState(currency.coinValue || 10);
  const [newPin, setNewPin] = useState(parentPin);
  const [newProfileName, setNewProfileName] = useState('');
  const [newProfileAvatar, setNewProfileAvatar] = useState('🦁');

  const AVATAR_OPTIONS = ['🐷', '🦁', '🐼', '🦊', '🐰', '🦖', '🦄', '🐸'];

  const daysOfWeek = ['Söndag', 'Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lördag'];

  const handleSaveAllowance = (e) => {
    e.preventDefault();
    updateSettings({
      weeklyAllowance: {
        ...weeklyAllowance,
        amount: parseFloat(allowanceAmount) || 0,
        enabled: allowanceEnabled,
        dayOfWeek: parseInt(allowanceDay, 10)
      },
      starBonus: {
        enabled: starBonusEnabled,
        everyStars: Math.max(1, parseInt(starBonusEvery, 10) || 10),
        rewardAmount: Math.max(1, parseFloat(starBonusReward) || 20)
      },
      goalInterest: {
        ...goalInterest,
        enabled: interestEnabled,
        ratePercent: Math.min(100, Math.max(1, parseFloat(interestRate) || 10)),
        lastInterestDate: goalInterest?.lastInterestDate || new Date().toISOString()
      }
    });
  };

  const handleInstantPayout = () => {
    parentAdjustBalance(weeklyAllowance.amount, 'Direktutbetalning av veckopeng', 'wallet');
  };

  const handleQuickChore = (amount, label) => {
    parentAdjustBalance(amount, label, 'wallet');
  };

  const handleCustomAdjust = (isAdd) => {
    const val = parseFloat(adjustAmount);
    if (!val || val <= 0) return;
    const finalAmount = isAdd ? val : -val;
    parentAdjustBalance(finalAmount, adjustReason || (isAdd ? 'Bonus' : 'Justering'), adjustTarget);
  };

  const handleAddTreat = (e) => {
    e.preventDefault();
    if (!newTreatName || parseFloat(newTreatPrice) <= 0) return;
    const newTreat = {
      id: `treat-${Date.now()}`,
      name: newTreatName,
      price: parseFloat(newTreatPrice),
      icon: newTreatIcon || '🎁',
      bg: '#f8fafc',
      color: '#38bdf8'
    };
    updateSettings({
      anchorTreats: [...anchorTreats, newTreat]
    });
    setNewTreatName('');
  };

  const handleDeleteTreat = (id) => {
    updateSettings({
      anchorTreats: anchorTreats.filter((t) => t.id !== id)
    });
  };

  const handleAddChore = (e) => {
    e.preventDefault();
    if (!newChoreLabel.trim() || parseFloat(newChoreAmount) <= 0) return;
    const newChore = {
      id: `chore-${Date.now()}`,
      label: newChoreLabel.trim(),
      amount: parseFloat(newChoreAmount),
      icon: newChoreIcon || '🧹'
    };
    updateSettings({
      chores: [...chores, newChore]
    });
    setNewChoreLabel('');
  };

  const handleDeleteChore = (id) => {
    updateSettings({
      chores: chores.filter((c) => c.id !== id)
    });
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    updateSettings({
      childName: childNameInput,
      avatar: childAvatarInput,
      currency: {
        ...currency,
        symbol: currencySymbol,
        position: currencySymbol === 'kr' ? 'suffix' : 'prefix',
        coinValue: Math.max(1, parseInt(coinValue, 10) || 10)
      },
      parentPin: newPin
    });
  };

  const handleAddProfile = (e) => {
    e.preventDefault();
    if (!newProfileName.trim()) return;
    addProfile(newProfileName, newProfileAvatar);
    setNewProfileName('');
  };

  return (
    <div className="cartoon-card" style={{ display: 'flex', flexDirection: 'column', gap: '18px', border: '3px solid #f59e0b' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '32px' }}>🛡️</span>
          <div>
            <h2 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '20px', fontWeight: 800, color: '#1e293b' }}>
              {t('parentTitle')}
            </h2>
            <p style={{ fontSize: '13px', color: '#64748b', fontWeight: 600 }}>
              {t('parentSubtitle', { name: childName })}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={toggleLanguage}
            className="cartoon-btn btn-soft"
            style={{ fontSize: '13px', padding: '10px 14px', borderRadius: '16px' }}
          >
            {language === 'en' ? '🇬🇧 EN' : '🇸🇪 SV'}
          </button>
          <button
            onClick={() => {
              playBubblePop();
              onExit();
            }}
            className="cartoon-btn btn-green"
            style={{ fontSize: '14px', padding: '12px 20px', borderRadius: '16px' }}
          >
            {t('parentExit')}
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
        <div style={{ background: '#fef2f2', border: '2px solid #fecdd3', borderRadius: '18px', padding: '14px 18px' }}>
          <div style={{ fontSize: '12px', fontWeight: 600, color: '#9f1239' }}>{t('parentWalletLabel')}</div>
          <div style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '24px', fontWeight: 800, color: '#e11d48', marginTop: '2px' }}>
            {formatMoney(walletBalance)}
          </div>
        </div>
        <div style={{ background: '#f0fdf4', border: '2px solid #bbf7d0', borderRadius: '18px', padding: '14px 18px' }}>
          <div style={{ fontSize: '12px', fontWeight: 600, color: '#166534' }}>{t('parentGoalLabel', { goal: goal.name })}</div>
          <div style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '24px', fontWeight: 800, color: '#15803d', marginTop: '2px' }}>
            {formatMoney(vaultBalance)}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', borderBottom: '2px solid #e2e8f0', paddingBottom: '8px' }}>
        {[
          { id: 'allowance', label: t('tabAllowance') },
          { id: 'treats', label: t('tabTreats') },
          {
            id: 'adjust',
            label:
              choreRequests.length > 0
                ? t('tabAdjustPending', { count: choreRequests.length })
                : t('tabAdjust')
          },
          { id: 'settings', label: t('tabSettings') }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              playBubblePop();
              setActiveTab(tab.id);
            }}
            className={`cartoon-btn ${activeTab === tab.id ? 'btn-gold' : 'btn-soft'}`}
            style={{ fontSize: '13px', padding: '10px 16px', borderRadius: '14px' }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Veckopeng */}
      {activeTab === 'allowance' && (
        <form onSubmit={handleSaveAllowance} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input
              type="checkbox"
              id="allowanceEnabled"
              checked={allowanceEnabled}
              onChange={(e) => setAllowanceEnabled(e.target.checked)}
              style={{ width: '20px', height: '20px', accentColor: '#10b981', cursor: 'pointer' }}
            />
            <label htmlFor="allowanceEnabled" style={{ fontSize: '14px', fontWeight: 700, color: '#1e293b', cursor: 'pointer' }}>
              Aktivera automatisk veckopeng
            </label>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>
                Veckobelopp ({currency.symbol}):
              </label>
              <input
                type="number"
                min="0"
                step="5"
                className="cartoon-input"
                value={allowanceAmount}
                onChange={(e) => setAllowanceAmount(e.target.value)}
              />
            </div>

            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>
                Utbetalningsdag:
              </label>
              <select
                className="cartoon-input"
                value={allowanceDay}
                onChange={(e) => setAllowanceDay(e.target.value)}
              >
                {daysOfWeek.map((day, idx) => (
                  <option key={idx} value={idx}>{day}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ borderTop: '2px solid #e2e8f0', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input
                type="checkbox"
                id="starBonusEnabled"
                checked={starBonusEnabled}
                onChange={(e) => setStarBonusEnabled(e.target.checked)}
                style={{ width: '20px', height: '20px', accentColor: '#f59e0b', cursor: 'pointer' }}
              />
              <label htmlFor="starBonusEnabled" style={{ fontSize: '14px', fontWeight: 700, color: '#1e293b', cursor: 'pointer' }}>
                ⭐ Belöna Spar-stjärnor automatiskt
              </label>
            </div>
            {starBonusEnabled && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>
                    Var X:e stjärna:
                  </label>
                  <input
                    type="number"
                    min="1"
                    className="cartoon-input"
                    value={starBonusEvery}
                    onChange={(e) => setStarBonusEvery(e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>
                    Bonusbelopp ({currency.symbol}):
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="5"
                    className="cartoon-input"
                    value={starBonusReward}
                    onChange={(e) => setStarBonusReward(e.target.value)}
                  />
                </div>
              </div>
            )}
          </div>

          <div style={{ borderTop: '2px solid #e2e8f0', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input
                type="checkbox"
                id="interestEnabled"
                checked={interestEnabled}
                onChange={(e) => setInterestEnabled(e.target.checked)}
                style={{ width: '20px', height: '20px', accentColor: '#10b981', cursor: 'pointer' }}
              />
              <label htmlFor="interestEnabled" style={{ fontSize: '14px', fontWeight: 700, color: '#1e293b', cursor: 'pointer' }}>
                🌱 Veckovis sparränta på pengar i Drömmålet
              </label>
            </div>
            {interestEnabled && (
              <div style={{ maxWidth: '240px' }}>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>
                  Ränta per vecka (%):
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  step="1"
                  className="cartoon-input"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                />
              </div>
            )}
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '6px' }}>
            <button type="submit" className="cartoon-btn btn-green">
              💾 Spara Veckopengsregler
            </button>
            <button
              type="button"
              onClick={handleInstantPayout}
              className="cartoon-btn btn-gold"
            >
              ⚡ Betala ut veckopeng nu (+{formatMoney(weeklyAllowance.amount)})
            </button>
          </div>
        </form>
      )}

      {/* Tab 2: Bildkort & Priser */}
      {activeTab === 'treats' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '16px', fontWeight: 700, color: '#1e293b' }}>
              Bildkort i simulatorn
            </h3>
            <p style={{ fontSize: '13px', color: '#64748b' }}>
              Dessa bildkort kan barnet trycka på för att direkt simulera köp och se hur många klubbor/pengar som försvinner.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
            {anchorTreats.map((treat) => (
              <div
                key={treat.id}
                style={{
                  background: '#f8fafc',
                  border: '2px solid #e2e8f0',
                  borderRadius: '16px',
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '28px' }}>{treat.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '14px', color: '#1e293b' }}>
                      {treat.name}
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '13px', color: '#059669' }}>
                      {formatMoney(treat.price)}
                    </div>
                  </div>
                </div>

                {anchorTreats.length > 1 && (
                  <button
                    onClick={() => handleDeleteTreat(treat.id)}
                    className="cartoon-btn btn-pink"
                    style={{ padding: '6px 10px', fontSize: '10px', borderRadius: '10px' }}
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Add custom treat */}
          <form onSubmit={handleAddTreat} style={{ borderTop: '2px solid #e2e8f0', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#0284c7' }}>+ Lägg till eget bildkort</div>
            <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr 120px', gap: '8px' }}>
              <input
                type="text"
                className="cartoon-input"
                value={newTreatIcon}
                onChange={(e) => setNewTreatIcon(e.target.value)}
                placeholder="Emoji (t.ex. 🍓)"
              />
              <input
                type="text"
                className="cartoon-input"
                value={newTreatName}
                onChange={(e) => setNewTreatName(e.target.value)}
                placeholder="Namn (t.ex. Tidning, Jordgubbar)"
              />
              <input
                type="number"
                step="5"
                min="1"
                className="cartoon-input"
                value={newTreatPrice}
                onChange={(e) => setNewTreatPrice(e.target.value)}
                placeholder={`Pris (${currency.symbol})`}
              />
            </div>
            <button type="submit" className="cartoon-btn btn-blue" style={{ alignSelf: 'flex-start', padding: '10px 16px', fontSize: '13px' }}>
              + Lägg till bildkort
            </button>
          </form>
        </div>
      )}

      {/* Tab 3: Sysslor & Belöningar */}
      {activeTab === 'adjust' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Pending Chore Requests from Child */}
          {choreRequests.length > 0 && (
            <div style={{ background: '#fffbeb', border: '2px solid #fcd34d', borderRadius: '18px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '15px', fontWeight: 700, color: '#92400e' }}>
                🙋 Väntar på godkännande ({choreRequests.length})
              </div>
              {choreRequests.map((req) => (
                <div
                  key={req.id}
                  style={{
                    background: '#ffffff',
                    border: '2px solid #fde68a',
                    borderRadius: '14px',
                    padding: '10px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    flexWrap: 'wrap'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '24px' }}>{req.icon}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '14px', color: '#1e293b' }}>{req.label}</div>
                      <div style={{ fontWeight: 800, fontSize: '12px', color: '#059669' }}>+{formatMoney(req.amount)}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      onClick={() => resolveChoreRequest(req.id, true)}
                      className="cartoon-btn btn-green"
                      style={{ padding: '8px 14px', fontSize: '12px', borderRadius: '12px' }}
                    >
                      ✅ Godkänn
                    </button>
                    <button
                      type="button"
                      onClick={() => resolveChoreRequest(req.id, false)}
                      className="cartoon-btn btn-pink"
                      style={{ padding: '8px 14px', fontSize: '12px', borderRadius: '12px' }}
                    >
                      ✕ Avvisa
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div>
            <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '16px', fontWeight: 700, color: '#1e293b' }}>
              Snabba Sysslor & Belöningar
            </h3>
            <p style={{ fontSize: '13px', color: '#64748b' }}>
              Ge snabb belöning direkt, eller hantera sysslorna som barnet ser i sin vy.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '10px' }}>
            {chores.map((chore) => (
              <div key={chore.id} style={{ position: 'relative' }}>
                <button
                  type="button"
                  onClick={() => handleQuickChore(chore.amount, `${chore.icon} ${chore.label}`)}
                  className="cartoon-btn btn-green"
                  style={{ width: '100%', padding: '12px 10px', fontSize: '12px', display: 'flex', flexDirection: 'column', gap: '4px', borderRadius: '16px' }}
                >
                  <span style={{ fontSize: '22px' }}>{chore.icon}</span>
                  <span>{chore.label} (+{formatMoney(chore.amount)})</span>
                </button>
                {chores.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleDeleteChore(chore.id)}
                    title="Ta bort syssla"
                    style={{
                      position: 'absolute',
                      top: '-6px',
                      right: '-6px',
                      width: '22px',
                      height: '22px',
                      borderRadius: '50%',
                      border: 'none',
                      background: '#f43f5e',
                      color: '#ffffff',
                      fontSize: '11px',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Add custom chore */}
          <form onSubmit={handleAddChore} style={{ borderTop: '2px solid #e2e8f0', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#0284c7' }}>+ Lägg till egen syssla</div>
            <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr 120px', gap: '8px' }}>
              <input
                type="text"
                className="cartoon-input"
                value={newChoreIcon}
                onChange={(e) => setNewChoreIcon(e.target.value)}
                placeholder="Emoji"
              />
              <input
                type="text"
                className="cartoon-input"
                value={newChoreLabel}
                onChange={(e) => setNewChoreLabel(e.target.value)}
                placeholder="Syssla (t.ex. Duka bordet)"
              />
              <input
                type="number"
                step="5"
                min="1"
                className="cartoon-input"
                value={newChoreAmount}
                onChange={(e) => setNewChoreAmount(e.target.value)}
                placeholder={`Belopp (${currency.symbol})`}
              />
            </div>
            <button type="submit" className="cartoon-btn btn-blue" style={{ alignSelf: 'flex-start', padding: '10px 16px', fontSize: '13px' }}>
              + Lägg till syssla
            </button>
          </form>

          {/* Custom adjustment */}
          <div style={{ borderTop: '2px solid #e2e8f0', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: '#0284c7' }}>Anpassad justering</div>
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 140px', gap: '8px' }}>
              <input
                type="number"
                step="5"
                min="1"
                className="cartoon-input"
                value={adjustAmount}
                onChange={(e) => setAdjustAmount(e.target.value)}
                placeholder="Belopp"
              />
              <input
                type="text"
                className="cartoon-input"
                value={adjustReason}
                onChange={(e) => setAdjustReason(e.target.value)}
                placeholder="Anledning"
              />
              <select
                className="cartoon-input"
                value={adjustTarget}
                onChange={(e) => setAdjustTarget(e.target.value)}
              >
                <option value="wallet">Spargrisen</option>
                <option value="vault">Drömmålet</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                onClick={() => handleCustomAdjust(true)}
                className="cartoon-btn btn-green"
                style={{ padding: '10px 18px', fontSize: '13px' }}
              >
                + Ge pengar
              </button>
              <button
                type="button"
                onClick={() => handleCustomAdjust(false)}
                className="cartoon-btn btn-pink"
                style={{ padding: '10px 18px', fontSize: '13px' }}
              >
                - Dra av pengar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Valuta & PIN */}
      {activeTab === 'settings' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {/* Multi-child Profile Switcher & Manager */}
          <div style={{ background: '#f8fafc', border: '2px solid #e2e8f0', borderRadius: '18px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '15px', fontWeight: 700, color: '#1e293b' }}>
              👨‍👩‍👧‍👦 Barnprofiler ({profiles.length})
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {profiles.map((p) => {
                const isActive = p.id === activeProfileId;
                return (
                  <div
                    key={p.id}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: isActive ? '#dbeafe' : '#ffffff',
                      border: isActive ? '2px solid #3b82f6' : '2px solid #e2e8f0',
                      borderRadius: '14px',
                      padding: '6px 10px'
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => switchProfile(p.id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 700, fontSize: '13px', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '6px' }}
                    >
                      <span>{p.avatar || '🐷'}</span>
                      <span>{p.childName}</span>
                      <span style={{ fontSize: '11px', color: '#059669' }}>({formatMoney(p.walletBalance)})</span>
                    </button>
                    {profiles.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Ta bort profilen för ${p.childName}?`)) {
                            deleteProfile(p.id);
                          }
                        }}
                        style={{ background: '#fee2e2', border: 'none', borderRadius: '50%', width: '20px', height: '20px', color: '#dc2626', fontWeight: 800, fontSize: '11px', cursor: 'pointer' }}
                        title="Ta bort profil"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
            <form onSubmit={handleAddProfile} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
              <select
                className="cartoon-input"
                value={newProfileAvatar}
                onChange={(e) => setNewProfileAvatar(e.target.value)}
                style={{ width: '76px', padding: '8px' }}
              >
                {AVATAR_OPTIONS.map((av) => (
                  <option key={av} value={av}>{av}</option>
                ))}
              </select>
              <input
                type="text"
                className="cartoon-input"
                value={newProfileName}
                onChange={(e) => setNewProfileName(e.target.value)}
                placeholder="Nytt barns namn..."
                style={{ flex: 1, minWidth: '160px', padding: '8px 12px' }}
              />
              <button type="submit" className="cartoon-btn btn-blue" style={{ padding: '10px 14px', fontSize: '13px' }}>
                + Lägg till barn
              </button>
            </form>
          </div>

          <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '16px', fontWeight: 700, color: '#1e293b' }}>
              System, Valuta & PIN-kod
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Barnets namn:</label>
                <input
                  type="text"
                  className="cartoon-input"
                  value={childNameInput}
                  onChange={(e) => setChildNameInput(e.target.value)}
                />
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Barnets avatar:</label>
                <select
                  className="cartoon-input"
                  value={childAvatarInput}
                  onChange={(e) => setChildAvatarInput(e.target.value)}
                >
                  {AVATAR_OPTIONS.map((av) => (
                    <option key={av} value={av}>{av}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Valutasymbol:</label>
                <select
                  className="cartoon-input"
                  value={currencySymbol}
                  onChange={(e) => setCurrencySymbol(e.target.value)}
                >
                  <option value="kr">kr (Svenska Kronor - Standard)</option>
                  <option value="$">$ (USD / CAD)</option>
                  <option value="€">€ (Euro)</option>
                  <option value="£">£ (Pund)</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>
                  Myntvärde (1 guldmynt = X {currencySymbol}):
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  className="cartoon-input"
                  value={coinValue}
                  onChange={(e) => setCoinValue(e.target.value)}
                />
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>4-siffrig Föräldra-PIN:</label>
                <input
                  type="text"
                  maxLength={4}
                  className="cartoon-input"
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px', flexWrap: 'wrap', gap: '10px' }}>
              <button type="submit" className="cartoon-btn btn-green">
                💾 Spara Inställningar
              </button>

              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Vill du återställa alla saldon och mål till standard-demo?')) {
                    resetData();
                  }
                }}
                className="cartoon-btn btn-pink"
              >
                🔄 Återställ Demo-data
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
