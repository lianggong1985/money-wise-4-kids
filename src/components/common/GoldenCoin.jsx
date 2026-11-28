import React from 'react';
import { playCoinJingle } from '../../utils/soundEffects';
import { useEconomy } from '../../context/EconomyContext';

// Shiny Golden Coin (1 coin = coinValue in active currency)
export function GoldenCoin({ 
  value = 10, 
  symbol = 'kr',
  size = 'md', 
  interactive = false, 
  onClick = null,
  className = '' 
}) {
  const { t } = useEconomy();
  const sizeMap = {
    sm: { width: 34, height: 34, fontSize: 10, borderWidth: 2 },
    md: { width: 48, height: 48, fontSize: 13, borderWidth: 3 },
    lg: { width: 62, height: 62, fontSize: 16, borderWidth: 4 }
  };

  const config = sizeMap[size] || sizeMap.md;

  const handleClick = (e) => {
    if (interactive) {
      e.stopPropagation();
      playCoinJingle();
    }
    if (onClick) onClick(e);
  };

  return (
    <div
      onClick={handleClick}
      className={`krona-coin ${interactive ? 'krona-coin-interactive' : ''} ${className}`}
      style={{
        width: `${config.width}px`,
        height: `${config.height}px`,
        fontSize: `${config.fontSize}px`,
        borderWidth: `${config.borderWidth}px`,
        cursor: interactive ? 'pointer' : 'default'
      }}
      title={t('coinTitle', { value, symbol })}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1 }}>
        <span style={{ fontSize: `${config.fontSize * 0.7}px`, opacity: 0.85, fontWeight: 700 }}>👑</span>
        <span style={{ fontWeight: 800, letterSpacing: '-0.5px' }}>{value}</span>
      </div>
    </div>
  );
}

// Visual Coin Tray / Display showing exact number of coins
export function CoinTray({ balance = 40, coinValue = 10, symbol = 'kr' }) {
  const { t } = useEconomy();
  const safeCoinValue = Math.max(1, Number(coinValue) || 10);
  const total = Math.max(0, Number(balance) || 0);
  const fullCoins = Math.floor(total / safeCoinValue);
  const remainder = total % safeCoinValue;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div 
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          flexWrap: 'wrap', 
          gap: '10px',
          background: 'rgba(255, 255, 255, 0.75)',
          padding: '12px 16px',
          borderRadius: '20px',
          border: '2px dashed #fcd34d',
          minHeight: '70px'
        }}
      >
        {fullCoins === 0 && remainder === 0 ? (
          <div style={{ fontSize: '13px', color: '#94a3b8', fontWeight: 600 }}>
            {t('coinTrayEmpty')}
          </div>
        ) : (
          <>
            {Array.from({ length: Math.min(fullCoins, 20) }).map((_, idx) => (
              <div
                key={idx}
                style={{
                  transition: 'transform 0.15s ease',
                  animation: `popIn 0.25s ease ${idx * 0.04}s forwards`
                }}
              >
                <GoldenCoin value={safeCoinValue} symbol={symbol} size="md" interactive={true} />
              </div>
            ))}

            {/* Extra indicator if many coins */}
            {fullCoins > 20 && (
              <span style={{ fontSize: '13px', fontWeight: 800, color: '#b45309' }}>
                {t('coinTrayMore', { count: fullCoins - 20 })}
              </span>
            )}

            {/* Remainder coin */}
            {remainder > 0 && (
              <div title={`${remainder} ${symbol}`}>
                <GoldenCoin value={remainder} symbol={symbol} size="sm" interactive={true} />
              </div>
            )}
          </>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 4px', fontSize: '12px', fontWeight: 600, color: '#b45309' }}>
        <span>{t('coinTrayFooter', { coinValue: safeCoinValue, symbol, count: fullCoins })}</span>
        <span style={{ color: '#64748b' }}>{t('coinTrayHint')}</span>
      </div>
    </div>
  );
}
