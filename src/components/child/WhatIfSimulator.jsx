import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { useEconomy } from '../../context/EconomyContext';
import { EmeraldIcon } from '../common/PixelIcons';
import { playButtonClick, playLevelUpFanfare } from '../../utils/soundEffects';

export function WhatIfSimulator({ isOpen, onClose }) {
  const {
    walletBalance,
    formatMoney,
    toEmeralds,
    anchorTreats,
    goal,
    weeklyAllowance,
    recordSpend,
    decideToSave
  } = useEconomy();

  const [amountStr, setAmountStr] = useState('4.00');
  const [itemName, setItemName] = useState('');
  const [showCelebrationModal, setShowCelebrationModal] = useState(false);

  if (!isOpen) return null;

  const spendAmount = Math.max(0, parseFloat(amountStr) || 0);
  const remainingBalance = Number((walletBalance - spendAmount).toFixed(2));
  const canAfford = remainingBalance >= 0;

  // Opportunity cost calculations
  const candyTreat = anchorTreats.find(t => t.id === 'candy') || anchorTreats[0];
  const candiesLost = candyTreat ? Math.floor(spendAmount / candyTreat.price) : 0;

  // Weeks setback toward goal
  const weeksDelayed = weeklyAllowance.amount > 0 
    ? (spendAmount / weeklyAllowance.amount).toFixed(1) 
    : 0;

  // Quick preset chips
  const quickAmounts = [1.00, 2.50, 5.00, 8.00, 12.00];

  // Handler: "I Decided to Save It!"
  const handleSaveDecision = () => {
    // Launch celebratory confetti burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10b981', '#fbbf24', '#38bdf8', '#a855f7']
    });

    decideToSave(spendAmount, itemName || 'treat');
    setShowCelebrationModal(true);
  };

  // Handler: "Commit Purchase"
  const handleCommitSpend = () => {
    if (!canAfford) return;
    const success = recordSpend(spendAmount, itemName || 'Store purchase', '🛒');
    if (success) {
      onClose();
    }
  };

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(4px)',
        zIndex: 999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
    >
      <div 
        className="mc-panel"
        style={{
          width: '100%',
          maxWidth: '560px',
          maxHeight: '90vh',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          border: '4px solid #10b981'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '24px' }}>🔮</span>
            <div>
              <h2 className="pixel-title" style={{ fontSize: '14px', color: '#6ee7b7' }}>
                Opportunity Cost Simulator
              </h2>
              <p className="pixel-subtitle" style={{ fontSize: '9px', marginTop: '2px' }}>
                Think Before You Spend!
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              playButtonClick();
              onClose();
            }}
            className="mc-btn mc-btn-sm"
            style={{ padding: '6px 10px' }}
          >
            ✕
          </button>
        </div>

        {showCelebrationModal ? (
          /* Victory Screen when choosing to save */
          <div className="mc-panel-dark" style={{ padding: '24px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px', border: '3px solid #10b981' }}>
            <div style={{ fontSize: '48px' }}>🌟</div>
            <div className="pixel-title" style={{ color: '#fbbf24', fontSize: '15px' }}>
              SMART FINANCIAL HERO!
            </div>
            <p style={{ fontSize: '14px', color: '#d1d5db', lineHeight: 1.5 }}>
              You chose to keep your <strong style={{ color: '#34d399' }}>{formatMoney(spendAmount)}</strong> safe!
              Your self-control keeps your dream goal closer.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '16px', color: '#fbbf24', fontWeight: 800 }}>
              <span>⭐ +1 Wisdom Star Earned!</span>
            </div>
            <button
              onClick={() => {
                playButtonClick();
                setShowCelebrationModal(false);
                onClose();
              }}
              className="mc-btn mc-btn-emerald"
              style={{ width: '100%', marginTop: '10px' }}
            >
              🎉 Awesome! Back to Wallet
            </button>
          </div>
        ) : (
          <>
            {/* Input Section */}
            <div className="mc-panel-dark" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '12px', color: '#9ca3af', display: 'block', marginBottom: '4px' }}>
                  What are you thinking of buying? (Optional)
                </label>
                <input
                  type="text"
                  className="mc-input"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder="e.g. Mystery Pokemon Pack, Comic, Soda"
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', color: '#9ca3af', display: 'block', marginBottom: '4px' }}>
                  Price Tag: ({formatMoney(spendAmount)})
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    className="mc-input"
                    value={amountStr}
                    onChange={(e) => setAmountStr(e.target.value)}
                    style={{ fontSize: '20px', fontWeight: 800, color: '#fbbf24' }}
                  />
                  <div className="pixel-text" style={{ fontSize: '12px', color: '#34d399', whiteSpace: 'nowrap' }}>
                    ≈ {toEmeralds(spendAmount)} 🟢
                  </div>
                </div>
              </div>

              {/* Quick Preset Buttons */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '10px', color: '#9ca3af' }}>Quick:</span>
                {quickAmounts.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => {
                      playButtonClick();
                      setAmountStr(q.toFixed(2));
                    }}
                    className={`mc-btn mc-btn-sm ${spendAmount === q ? 'mc-btn-emerald' : ''}`}
                    style={{ padding: '4px 8px', fontSize: '9px' }}
                  >
                    ${q.toFixed(2)}
                  </button>
                ))}
              </div>
            </div>

            {/* Opportunity Cost Real-World Breakdown */}
            <div className="mc-panel-dark" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', border: '2px solid #374151' }}>
              <div className="pixel-subtitle" style={{ color: '#fef08a' }}>
                REAL-WORLD TRADE-OFFS:
              </div>

              {/* Candy / Treat Equivalent */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: '#18181b', padding: '10px', border: '2px solid #27272a' }}>
                <span style={{ fontSize: '28px' }}>🍭</span>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#f43f5e' }}>
                    That equals {candiesLost} {candiesLost === 1 ? 'Candy' : 'Candies'}!
                  </div>
                  <div style={{ fontSize: '12px', color: '#9ca3af' }}>
                    If you spend this, you give up {candiesLost} sweet treats you could enjoy later.
                  </div>
                </div>
              </div>

              {/* Other Anchor Comparisons */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '8px' }}>
                {anchorTreats
                  .filter((t) => t.id !== 'candy')
                  .slice(0, 3)
                  .map((treat) => {
                    const count = (spendAmount / treat.price).toFixed(1);
                    return (
                      <div
                        key={treat.id}
                        style={{
                          backgroundColor: '#1f1f23',
                          border: '2px solid #3f3f46',
                          padding: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                      >
                        <span style={{ fontSize: '20px' }}>{treat.icon}</span>
                        <div>
                          <div style={{ fontSize: '12px', fontWeight: 700, color: '#e5e7eb' }}>
                            {count}×
                          </div>
                          <div style={{ fontSize: '10px', color: '#9ca3af' }}>
                            {treat.name}
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>

              {/* Goal Delay Alert */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#2e1065', padding: '10px', border: '2px solid #6b21a8' }}>
                <span style={{ fontSize: '24px' }}>⏳</span>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#d8b4fe' }}>
                    Sets back "{goal.name}" by {weeksDelayed} weeks!
                  </div>
                  <div style={{ fontSize: '11px', color: '#c084fc' }}>
                    Every coin spent here is one less coin in your dream vault.
                  </div>
                </div>
              </div>

              {/* Wallet After-Purchase Simulation */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', backgroundColor: '#09090b', border: '2px solid #27272a' }}>
                <span style={{ fontSize: '12px', color: '#9ca3af' }}>
                  Wallet Balance After:
                </span>
                <span 
                  className="pixel-text" 
                  style={{ 
                    fontSize: '13px', 
                    color: canAfford ? '#34d399' : '#ef4444' 
                  }}
                >
                  {formatMoney(Math.max(0, remainingBalance))} ({toEmeralds(Math.max(0, remainingBalance))} 🟢)
                </span>
              </div>

              {!canAfford && (
                <div style={{ color: '#f87171', fontSize: '12px', fontWeight: 700, textAlign: 'center' }}>
                  ⚠️ You do not have enough emeralds in your wallet for this!
                </div>
              )}
            </div>

            {/* Decision Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '6px' }}>
              {/* PRIMARY PROMPT: Reward Delayed Gratification */}
              <button
                type="button"
                onClick={handleSaveDecision}
                className="mc-btn mc-btn-emerald"
                style={{
                  fontSize: '12px',
                  padding: '16px',
                  boxShadow: '0 0 16px rgba(16, 185, 129, 0.4)'
                }}
              >
                ✨ I Decided to Save It! (+1 Wisdom Star ⭐)
              </button>

              {/* SECONDARY PROMPT: Commit Purchase */}
              <button
                type="button"
                disabled={!canAfford || spendAmount <= 0}
                onClick={handleCommitSpend}
                className="mc-btn"
                style={{
                  opacity: canAfford && spendAmount > 0 ? 1 : 0.5,
                  cursor: canAfford && spendAmount > 0 ? 'pointer' : 'not-allowed',
                  fontSize: '10px',
                  padding: '12px'
                }}
              >
                🛒 I Really Want It — Commit Purchase
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
