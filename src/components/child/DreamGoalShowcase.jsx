import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { useEconomy } from '../../context/EconomyContext';
import { playBubblePop, speakNarration } from '../../utils/soundEffects';

const POPULAR_GOAL_ICONS = [
  { icon: '🚲', label: 'Cykel' },
  { icon: '🚀', label: 'LEGO / Raket' },
  { icon: '🎮', label: 'Nintendo / Spel' },
  { icon: '🛴', label: 'Sparkcykel' },
  { icon: '🛹', label: 'Skateboard' },
  { icon: '🧸', label: 'Gosedjur' },
  { icon: '📱', label: 'Surfplatta' },
  { icon: '⚽', label: 'Fotboll' },
  { icon: '🎸', label: 'Gitarr' },
  { icon: '🏰', label: 'Slott' },
  { icon: '🦄', label: 'Enhörning' },
  { icon: '🏊‍♂️', label: 'Äventyrsbad' }
];

export function DreamGoalShowcase({ onOpenDeposit, onOpenWithdraw }) {
  const {
    vaultBalance,
    goal,
    goalInterest,
    achievedGoals = [],
    formatMoney,
    weeklyAllowance,
    updateSettings,
    claimDreamGoal,
    currency
  } = useEconomy();
  const [isEditing, setIsEditing] = useState(false);
  const [goalName, setGoalName] = useState(goal.name);
  const [goalPrice, setGoalPrice] = useState(goal.targetPrice);
  const [goalIcon, setGoalIcon] = useState(goal.icon || '🚲');

  const percent = Math.min(100, Math.round((vaultBalance / (goal.targetPrice || 1)) * 100));
  const remaining = Math.max(0, goal.targetPrice - vaultBalance);
  const weeksLeft = weeklyAllowance.amount > 0 ? (remaining / weeklyAllowance.amount).toFixed(1) : 0;
  const isComplete = percent >= 100;

  const handleClaimGoal = () => {
    const ok = claimDreamGoal();
    if (!ok) return;
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#10b981', '#fbbf24', '#38bdf8', '#f43f5e']
    });
    speakNarration(`Grattis! Du har sparat ihop till ${goal.name}! Dags att välja ett nytt drömmål.`);
    setGoalName('');
    setGoalPrice(500);
    setGoalIcon('🚲');
    setIsEditing(true);
  };

  const handleStartEdit = () => {
    playBubblePop();
    setGoalName(goal.name);
    setGoalPrice(goal.targetPrice);
    setGoalIcon(goal.icon || '🚲');
    setIsEditing(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!goalName || goalPrice <= 0) return;
    updateSettings({
      goal: {
        ...goal,
        name: goalName,
        targetPrice: parseFloat(goalPrice),
        icon: goalIcon || '🚲'
      }
    });
    setIsEditing(false);
  };

  const handleReadGoal = () => {
    playBubblePop();
    speakNarration(`Ditt drömmål är ${goal.name}. Du har sparat ${formatMoney(vaultBalance)} av ${formatMoney(goal.targetPrice)}. Det är ${percent} procent!`);
  };

  return (
    <section className="cartoon-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '24px' }}>🎯</span>
          <div>
            <h2 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '20px', fontWeight: 700, color: '#1e293b' }}>
              Mitt Stora Drömmål
            </h2>
            <p style={{ fontSize: '12px', fontWeight: 600, color: '#64748b' }}>
              Här sparar du till något du verkligen längtar efter
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            onClick={handleReadGoal}
            className="cartoon-btn btn-soft"
            style={{ padding: '8px 12px', fontSize: '14px', borderRadius: '12px' }}
            title="Lyssna på målet"
          >
            🔊 Lyssna
          </button>
          <button
            onClick={() => {
              if (isEditing) {
                setIsEditing(false);
              } else {
                handleStartEdit();
              }
            }}
            className="cartoon-btn btn-soft"
            style={{ padding: '8px 14px', fontSize: '13px', borderRadius: '12px' }}
          >
            {isEditing ? '✕ Avbryt' : '✏️ Ändra Drömmål'}
          </button>
        </div>
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} style={{ background: '#f8fafc', border: '2px solid #e2e8f0', padding: '20px', borderRadius: '22px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '16px', fontWeight: 700, color: '#0369a1' }}>
            Välj vad du vill spara till:
          </h3>

          {/* Goal Icon Selector */}
          <div>
            <label style={{ fontSize: '13px', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '8px' }}>
              1. Välj en bild för ditt mål:
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(64px, 1fr))', gap: '8px' }}>
              {POPULAR_GOAL_ICONS.map((item) => (
                <button
                  key={item.icon}
                  type="button"
                  onClick={() => {
                    playBubblePop();
                    setGoalIcon(item.icon);
                  }}
                  style={{
                    background: goalIcon === item.icon ? '#dbeafe' : '#ffffff',
                    border: goalIcon === item.icon ? '3px solid #3b82f6' : '2px solid #e2e8f0',
                    borderRadius: '16px',
                    padding: '8px 4px',
                    fontSize: '32px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '2px',
                    transition: 'all 0.15s ease'
                  }}
                  title={item.label}
                >
                  <span>{item.icon}</span>
                  <span style={{ fontSize: '9px', fontWeight: 700, color: '#475569' }}>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                2. Vad heter målet?
              </label>
              <input
                type="text"
                className="cartoon-input"
                value={goalName}
                onChange={(e) => setGoalName(e.target.value)}
                placeholder="t.ex. Ny Cykel, LEGO Rymdraket, Nintendo Switch"
              />
            </div>

            <div>
              <label style={{ fontSize: '13px', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                3. Hur mycket kostar den? ({currency?.symbol || 'kr'})
              </label>
              <input
                type="number"
                min="10"
                step="10"
                className="cartoon-input"
                value={goalPrice}
                onChange={(e) => setGoalPrice(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" className="cartoon-btn btn-green" style={{ padding: '12px 24px', fontSize: '15px' }}>
              💾 Spara mitt nya Drömmål
            </button>
            <button 
              type="button" 
              onClick={() => setIsEditing(false)} 
              className="cartoon-btn btn-soft" 
              style={{ padding: '12px 20px', fontSize: '14px' }}
            >
              Avbryt
            </button>
          </div>
        </form>
      ) : (
        <div 
          style={{
            background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
            borderRadius: '26px',
            border: '3px solid #bbf7d0',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
            boxShadow: '0 8px 20px -4px rgba(16, 185, 129, 0.12)'
          }}
        >
          {/* Goal Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
              <span style={{ fontSize: '64px', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.15))', lineHeight: 1 }}>
                {goal.icon || '🚲'}
              </span>
              <div>
                <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '24px', fontWeight: 800, color: '#166534', margin: 0 }}>
                  {goal.name}
                </h3>
                <p style={{ fontSize: '14px', fontWeight: 600, color: '#15803d', marginTop: '2px' }}>
                  Målpris: <strong>{formatMoney(goal.targetPrice)}</strong>
                </p>
              </div>
            </div>

            <div style={{ textAlign: 'right', background: 'rgba(255, 255, 255, 0.7)', padding: '10px 18px', borderRadius: '18px', border: '1px solid #86efac' }}>
              <div style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '28px', fontWeight: 900, color: '#047857', lineHeight: 1.1 }}>
                {formatMoney(vaultBalance)}
              </div>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#166534' }}>
                Sparat i drömmålet ✨
              </div>
              {goalInterest?.enabled && (
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#047857', marginTop: '4px' }}>
                  🌱 +{goalInterest.ratePercent}% sparränta / vecka
                </div>
              )}
            </div>
          </div>

          {/* Milestone Progress Bar */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: 700, color: '#166534', marginBottom: '8px' }}>
              <span>Framsteg: {percent}% klart</span>
              {isComplete ? (
                <span style={{ color: '#047857', fontWeight: 900 }}>🎉 MÅLET ÄR UPPNÅTT! DU KAN KÖPA DEN!</span>
              ) : (
                <span>{formatMoney(remaining)} kvar (~{weeksLeft} veckor med veckopeng)</span>
              )}
            </div>

            <div className="milestone-bar-container" style={{ height: '26px' }}>
              <div className="milestone-bar-fill" style={{ width: `${percent}%` }} />
            </div>
          </div>

          {/* Deposit & Withdraw Action Buttons */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '6px' }}>
            {isComplete && (
              <button
                onClick={handleClaimGoal}
                className="cartoon-btn btn-gold"
                style={{ width: '100%', fontSize: '17px', padding: '16px' }}
              >
                🏆 Hämta mitt drömmål & välj nästa!
              </button>
            )}
            <button
              onClick={() => {
                playBubblePop();
                onOpenDeposit();
              }}
              className="cartoon-btn btn-green"
              style={{ flex: 1, minWidth: '180px', fontSize: '15px', padding: '16px' }}
            >
              📥 Spara mynt i drömmålet
            </button>
            <button
              onClick={() => {
                playBubblePop();
                onOpenWithdraw();
              }}
              className="cartoon-btn btn-soft"
              style={{ flex: 1, minWidth: '180px', fontSize: '15px', padding: '16px' }}
            >
              📤 Ta ut till spargrisen
            </button>
          </div>
        </div>
      )}

      {/* Trophy Shelf of Achieved Dream Goals */}
      {achievedGoals.length > 0 && (
        <div
          style={{
            background: '#fffbeb',
            borderRadius: '20px',
            border: '2px solid #fde68a',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '20px' }}>🏆</span>
            <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '16px', fontWeight: 700, color: '#92400e', margin: 0 }}>
              Troféhylla ({achievedGoals.length} uppnådda drömmål)
            </h3>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {achievedGoals.map((achieved) => (
              <div
                key={achieved.id}
                style={{
                  background: '#ffffff',
                  border: '2px solid #fcd34d',
                  borderRadius: '14px',
                  padding: '8px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <span style={{ fontSize: '24px' }}>{achieved.icon || '🏆'}</span>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b' }}>{achieved.name}</div>
                  <div style={{ fontSize: '11px', fontWeight: 600, color: '#b45309' }}>
                    {formatMoney(achieved.targetPrice)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
