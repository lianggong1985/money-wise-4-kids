import React from 'react';
import { useEconomy } from '../../context/EconomyContext';
import { CoinTray } from '../common/GoldenCoin';
import { playPiggySqueak, speakNarration } from '../../utils/soundEffects';

export function PiggyWalletCard() {
  const { walletBalance, formatMoney, weeklyAllowance, currency, t } = useEconomy();
  const coinValue = Math.max(1, currency?.coinValue || 10);
  const symbol = currency?.symbol || 'kr';
  const fullCoins = Math.floor(walletBalance / coinValue);

  const handlePiggyTap = () => {
    playPiggySqueak();
    speakNarration(t('piggySpeech', { balance: formatMoney(walletBalance), count: fullCoins }));
  };

  return (
    <section className="cartoon-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Header bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '24px' }}>👛</span>
          <h2 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '20px', fontWeight: 700, color: '#1e293b' }}>
            {t('myPiggyBank')}
          </h2>
        </div>
        <span style={{ fontSize: '13px', fontWeight: 700, color: '#059669', background: '#ecfdf5', padding: '6px 14px', borderRadius: '999px', border: '1px solid #a7f3d0' }}>
          {t('weeklyAllowanceBadge', { amount: formatMoney(weeklyAllowance.amount) })}
        </span>
      </div>

      {/* Main Piggy Bank & Coin Showcase Container */}
      <div 
        style={{
          background: 'linear-gradient(135deg, #fff5f5 0%, #fff1f2 50%, #fef2f2 100%)',
          borderRadius: '26px',
          border: '3px solid #fecdd3',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          boxShadow: '0 8px 20px -4px rgba(244, 63, 94, 0.1)'
        }}
      >
        {/* Top: Smiling Piggy + Huge Balance */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div 
              className="piggy-wobble"
              onClick={handlePiggyTap}
              title="Klicka på spargrisen för att höra den nöffa!"
              style={{ 
                fontSize: '76px', 
                filter: 'drop-shadow(0 8px 16px rgba(244, 63, 94, 0.25))',
                lineHeight: 1
              }}
            >
              🐷
            </div>

            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#9f1239', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {t('spendingMoneyLabel')}
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '46px', fontWeight: 900, color: '#e11d48', lineHeight: 1.1 }}>
                  {formatMoney(walletBalance)}
                </span>
              </div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#64748b', marginTop: '2px' }}>
                {t('coinsCountLabel', {
                  count: fullCoins,
                  coinValue,
                  symbol,
                  unit: symbol === 'kr' ? 'kronors' : symbol
                })}
              </div>
            </div>
          </div>

          <div style={{ background: '#ffffff', padding: '10px 16px', borderRadius: '18px', border: '2px solid #fed7aa', boxShadow: '0 4px 10px rgba(0,0,0,0.04)' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#9a3412' }}>{t('tipTitle')}</div>
            <div style={{ fontSize: '13px', fontWeight: 600, color: '#1e293b' }}>
              {t('tipBody')}
            </div>
          </div>
        </div>

        {/* Bottom: Dedicated Golden Coin Tray showing exact coinValue coins */}
        <div>
          <div style={{ fontSize: '13px', fontWeight: 700, color: '#881337', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>🪙</span>
            <span>{t('coinTrayHeader', { coinValue, symbol })}</span>
          </div>
          <CoinTray balance={walletBalance} coinValue={coinValue} symbol={symbol} />
        </div>
      </div>
    </section>
  );
}
