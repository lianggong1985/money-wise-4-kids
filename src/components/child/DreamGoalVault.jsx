import React, { useState } from 'react';
import { useEconomy } from '../../context/EconomyContext';
import { ChestIcon, DiamondIcon } from '../common/PixelIcons';
import { playButtonClick, playChestSound, playEmeraldPickup } from '../../utils/soundEffects';

export function DreamGoalVault({ onOpenDepositModal, onOpenWithdrawModal }) {
  const { vaultBalance, goal, formatMoney, toEmeralds, weeklyAllowance, updateSettings } = useEconomy();
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [goalName, setGoalName] = useState(goal.name);
  const [goalPrice, setGoalPrice] = useState(goal.targetPrice);

  const vaultEmeralds = toEmeralds(vaultBalance);
  const targetEmeralds = toEmeralds(goal.targetPrice);
  const percent = Math.min(100, Math.round((vaultBalance / (goal.targetPrice || 1)) * 100));
  const remaining = Math.max(0, goal.targetPrice - vaultBalance);
  const weeksNeeded = weeklyAllowance.amount > 0 ? (remaining / weeklyAllowance.amount).toFixed(1) : 0;
  const isGoalReached = percent >= 100;

  const handleSaveGoal = (e) => {
    e.preventDefault();
    if (!goalName || goalPrice <= 0) return;
    updateSettings({
      goal: {
        ...goal,
        name: goalName,
        targetPrice: parseFloat(goalPrice)
      }
    });
    setIsEditingGoal(false);
  };

  return (
    <section className="mc-panel mc-panel-wood" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '20px' }}>📦</span>
          <h2 className="pixel-title" style={{ fontSize: '13px', color: '#fef3c7' }}>
            Dream Goal Vault
          </h2>
        </div>
        <button
          onClick={() => {
            playButtonClick();
            setIsEditingGoal(!isEditingGoal);
          }}
          className="mc-btn mc-btn-sm"
          style={{ fontSize: '9px', padding: '6px 10px' }}
        >
          {isEditingGoal ? '✖ Close' : '✏️ Edit Goal'}
        </button>
      </div>

      {isEditingGoal ? (
        <form onSubmit={handleSaveGoal} className="mc-panel-dark" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="pixel-subtitle" style={{ color: '#fbbf24' }}>Set Your Target Dream Goal:</div>
          <div>
            <label style={{ fontSize: '12px', color: '#9ca3af', display: 'block', marginBottom: '4px' }}>Goal Item Name:</label>
            <input 
              type="text" 
              className="mc-input" 
              value={goalName} 
              onChange={(e) => setGoalName(e.target.value)} 
              placeholder="e.g. LEGO Set, Nintendo Game, Bicycle" 
            />
          </div>
          <div>
            <label style={{ fontSize: '12px', color: '#9ca3af', display: 'block', marginBottom: '4px' }}>Target Cost ($):</label>
            <input 
              type="number" 
              step="0.5" 
              min="1" 
              className="mc-input" 
              value={goalPrice} 
              onChange={(e) => setGoalPrice(e.target.value)} 
            />
          </div>
          <button type="submit" className="mc-btn mc-btn-emerald" style={{ marginTop: '6px' }}>
            💾 Save Target Goal
          </button>
        </form>
      ) : (
        <div className="mc-panel-dark" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div 
                className="mc-chest-wrapper" 
                onClick={() => {
                  playChestSound();
                }}
                title="Your protected savings chest"
              >
                <ChestIcon size={56} open={isGoalReached} />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '20px' }}>{goal.icon || '🎯'}</span>
                  <span className="pixel-text" style={{ fontSize: '14px', color: '#fef08a' }}>
                    {goal.name}
                  </span>
                </div>
                <div style={{ fontSize: '13px', color: '#9ca3af', marginTop: '4px' }}>
                  Target: <strong style={{ color: '#ffffff' }}>{formatMoney(goal.targetPrice)}</strong> ({targetEmeralds} 🟢)
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div className="pixel-text" style={{ fontSize: '16px', color: '#34d399' }}>
                {formatMoney(vaultBalance)}
              </div>
              <div style={{ fontSize: '12px', color: '#9ca3af', marginTop: '2px' }}>
                {vaultEmeralds} 🟢 Safe in Chest
              </div>
            </div>
          </div>

          {/* Minecraft XP Style Progress Bar */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '12px', fontWeight: 600 }}>
              <span style={{ color: '#d1d5db' }}>Goal Progress: {percent}%</span>
              {isGoalReached ? (
                <span style={{ color: '#34d399', fontWeight: 800 }}>🎉 GOAL REACHED!</span>
              ) : (
                <span style={{ color: '#fbbf24' }}>
                  {formatMoney(remaining)} left (~{weeksNeeded} wks)
                </span>
              )}
            </div>

            <div className="mc-xp-bar-container">
              <div 
                className="mc-xp-bar-fill" 
                style={{ 
                  width: `${percent}%`,
                  background: isGoalReached 
                    ? 'linear-gradient(180deg, #67e8f9 0%, #06b6d4 50%, #0891b2 100%)' 
                    : undefined 
                }} 
              />
              <span className="mc-xp-bar-label">
                {percent}%
              </span>
            </div>
          </div>

          {/* Vault Controls */}
          <div style={{ display: 'flex', gap: '10px', marginTop: '4px', flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                playButtonClick();
                onOpenDepositModal();
              }}
              className="mc-btn mc-btn-sm mc-btn-emerald"
              style={{ flex: 1, minWidth: '130px' }}
            >
              📥 Stash Coins
            </button>
            <button
              onClick={() => {
                playButtonClick();
                onOpenWithdrawModal();
              }}
              className="mc-btn mc-btn-sm"
              style={{ flex: 1, minWidth: '130px' }}
            >
              📤 Take From Chest
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
