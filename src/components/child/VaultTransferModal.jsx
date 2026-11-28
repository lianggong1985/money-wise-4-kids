import React, { useState } from 'react';
import { useEconomy } from '../../context/EconomyContext';
import { playBubblePop } from '../../utils/soundEffects';

export function VaultTransferModal({ mode, isOpen, onClose }) {
  const { walletBalance, vaultBalance, formatMoney, goal, currency, depositToVault, withdrawFromVault, t } = useEconomy();
  const [amountStr, setAmountStr] = useState('20');
  const symbol = currency?.symbol || 'kr';

  if (!isOpen) return null;

  const isDeposit = mode === 'deposit';
  const maxAvailable = isDeposit ? walletBalance : vaultBalance;
  const amount = Math.max(0, parseFloat(amountStr) || 0);
  const isValid = amount > 0 && amount <= maxAvailable;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;

    if (isDeposit) {
      depositToVault(amount);
    } else {
      withdrawFromVault(amount);
    }
    onClose();
  };

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(6px)',
        zIndex: 999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px'
      }}
    >
      <div 
        className="cartoon-card"
        style={{
          width: '100%',
          maxWidth: '440px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          border: '4px solid #38bdf8'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '28px' }}>{isDeposit ? '📥' : '📤'}</span>
            <h2 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '18px', fontWeight: 700, color: '#1e293b' }}>
              {isDeposit ? t('vaultDepositTitle', { goal: goal.name }) : t('vaultWithdrawTitle')}
            </h2>
          </div>
          <button
            onClick={() => {
              playBubblePop();
              onClose();
            }}
            className="cartoon-btn btn-soft"
            style={{ padding: '6px 12px', fontSize: '13px', borderRadius: '12px' }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 600, color: '#64748b' }}>
              <span>{t('vaultAvailable')}</span>
              <strong style={{ color: '#059669' }}>{formatMoney(maxAvailable)}</strong>
            </div>

            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>
                {t('vaultAmountLabel', { symbol })}
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                  type="number"
                  min="1"
                  step="5"
                  max={maxAvailable}
                  className="cartoon-input"
                  value={amountStr}
                  onChange={(e) => setAmountStr(e.target.value)}
                  style={{ fontSize: '20px', fontWeight: 800 }}
                />
                <span style={{ fontWeight: 800, color: '#64748b' }}>{symbol}</span>
              </div>
            </div>

            {/* Quick Presets */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {[10, 20, 50, 100].map((val) => (
                <button
                  key={val}
                  type="button"
                  disabled={val > maxAvailable}
                  onClick={() => {
                    playBubblePop();
                    setAmountStr(val.toString());
                  }}
                  className="cartoon-btn btn-soft"
                  style={{ padding: '6px 10px', fontSize: '12px', opacity: val > maxAvailable ? 0.35 : 1, borderRadius: '12px' }}
                >
                  +{formatMoney(val)}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  playBubblePop();
                  setAmountStr(maxAvailable.toString());
                }}
                className="cartoon-btn btn-gold"
                style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '12px' }}
              >
                Max ({formatMoney(maxAvailable)})
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={!isValid}
            className={`cartoon-btn ${isDeposit ? 'btn-green' : 'btn-blue'}`}
            style={{ padding: '16px', fontSize: '16px', opacity: isValid ? 1 : 0.5 }}
          >
            {isDeposit ? t('vaultDepositBtn') : t('vaultWithdrawBtn')}
          </button>
        </form>
      </div>
    </div>
  );
}
