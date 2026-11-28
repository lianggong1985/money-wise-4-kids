import React from 'react';
import { useEconomy } from '../../context/EconomyContext';
import { CoinTray } from '../common/GoldenCoin';
import { playPiggySqueak, speakNarration } from '../../utils/soundEffects';

export function PiggyWalletCard() {
  const { walletBalance, formatMoney, weeklyAllowance } = useEconomy();

  const handlePiggyTap = () => {
    playPiggySqueak();
    speakNarration(`Du har ${formatMoney(walletBalance)} i din spargris! Det är ${Math.floor(walletBalance / 10)} stycken tiokronors guldmynt.`);
  };

  return (
    <section className="cartoon-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Header bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '24px' }}>👛</span>
          <h2 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '20px', fontWeight: 700, color: '#1e293b' }}>
            Min Spargris
          </h2>
        </div>
        <span style={{ fontSize: '13px', fontWeight: 700, color: '#059669', background: '#ecfdf5', padding: '6px 14px', borderRadius: '999px', border: '1px solid #a7f3d0' }}>
          📅 Veckopeng: {formatMoney(weeklyAllowance.amount)} varje vecka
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
                Fickpengar att använda:
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '46px', fontWeight: 900, color: '#e11d48', lineHeight: 1.1 }}>
                  {formatMoney(walletBalance)}
                </span>
              </div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#64748b', marginTop: '2px' }}>
                {Math.floor(walletBalance / 10)} st 10-kronors guldmynt
              </div>
            </div>
          </div>

          <div style={{ background: '#ffffff', padding: '10px 16px', borderRadius: '18px', border: '2px solid #fed7aa', boxShadow: '0 4px 10px rgba(0,0,0,0.04)' }}>
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#9a3412' }}>💡 Tips:</div>
            <div style={{ fontSize: '13px', fontWeight: 600, color: '#1e293b' }}>
              Du bestämmer själv över dina fickpengar!
            </div>
          </div>
        </div>

        {/* Bottom: Dedicated Golden Coin Tray showing exact 1:10 SEK coins */}
        <div>
          <div style={{ fontSize: '13px', fontWeight: 700, color: '#881337', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>🪙</span>
            <span>Dina mynt i spargrisen (1 mynt = 10 kr):</span>
          </div>
          <CoinTray balance={walletBalance} coinValue={10} />
        </div>
      </div>
    </section>
  );
}
