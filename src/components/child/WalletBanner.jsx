import React from 'react';
import { useEconomy } from '../../context/EconomyContext';
import { EmeraldIcon, GoldIcon } from '../common/PixelIcons';
import { playButtonClick } from '../../utils/soundEffects';

export function WalletBanner({ onOpenSimulator, onOpenVaultDeposit }) {
  const { walletBalance, formatMoney, toEmeralds, weeklyAllowance } = useEconomy();

  const emeralds = toEmeralds(walletBalance);

  return (
    <section className="mc-panel" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '20px' }}>👛</span>
          <h2 className="pixel-title" style={{ fontSize: '13px' }}>
            Free-Will Spending Wallet
          </h2>
        </div>
        <span style={{ fontSize: '11px', color: '#10b981', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
          📅 Allowance: {weeklyAllowance.enabled ? `${formatMoney(weeklyAllowance.amount)} / week` : 'Manual'}
        </span>
      </div>

      {/* Main Big Balance Card */}
      <div 
        className="mc-panel-dark" 
        style={{ 
          padding: '20px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          border: '3px solid #047857'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="emerald-pulse" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <EmeraldIcon size={52} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
              <span className="pixel-text" style={{ fontSize: '28px', color: '#34d399', textShadow: '2px 2px #047857' }}>
                {emeralds}
              </span>
              <span style={{ fontSize: '14px', color: '#6ee7b7', fontWeight: 700 }}>
                Emeralds
              </span>
            </div>
            <div style={{ fontSize: '18px', fontWeight: 800, color: '#f3f4f6', marginTop: '2px' }}>
              {formatMoney(walletBalance)} <span style={{ fontSize: '12px', color: '#9ca3af', fontWeight: 500 }}>real money</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            onClick={() => {
              playButtonClick();
              onOpenSimulator();
            }}
            className="mc-btn mc-btn-emerald"
            style={{ fontSize: '11px', padding: '12px 18px' }}
          >
            🤔 What If I Spend...
          </button>

          <button
            onClick={() => {
              playButtonClick();
              onOpenVaultDeposit();
            }}
            className="mc-btn mc-btn-gold"
            style={{ fontSize: '11px', padding: '12px 14px' }}
            title="Move money into your Dream Goal Vault to save for later"
          >
            📦 Stash in Chest
          </button>
        </div>
      </div>
    </section>
  );
}
