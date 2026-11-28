import React from 'react';
import { useEconomy } from '../../context/EconomyContext';
import { GoldenCoin } from '../common/GoldenCoin';
import { playBubblePop, speakNarration } from '../../utils/soundEffects';

export function QuickPictureTreats({ onSelectTreat, onCustomSpend }) {
  const { anchorTreats, formatMoney, toCoinCount } = useEconomy();

  const handleTap = (treat) => {
    playBubblePop();
    speakNarration(`${treat.name} kostar ${formatMoney(treat.price)}.`);
    onSelectTreat(treat);
  };

  return (
    <section className="cartoon-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '24px' }}>🤔</span>
          <div>
            <h2 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '18px', fontWeight: 700, color: '#1e293b' }}>
              Vad vill du köpa? (Testa här!)
            </h2>
            <p style={{ fontSize: '12px', fontWeight: 600, color: '#64748b' }}>
              Klicka på en bild för att se vad som händer innan du handlar
            </p>
          </div>
        </div>
      </div>

      {/* Big Picture Cards Grid */}
      <div 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', 
          gap: '12px' 
        }}
      >
        {anchorTreats.map((treat) => (
          <div
            key={treat.id}
            onClick={() => handleTap(treat)}
            className="treat-card"
            style={{ 
              backgroundColor: treat.bg || '#f8fafc',
              borderColor: treat.color ? `${treat.color}30` : '#e2e8f0'
            }}
          >
            <span style={{ fontSize: '46px', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}>
              {treat.icon}
            </span>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '15px', fontWeight: 700, color: '#1e293b' }}>
                {treat.name.split('/')[0].trim()}
              </div>
              <div 
                style={{ 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  gap: '4px', 
                  marginTop: '4px',
                  background: '#ffffff',
                  padding: '3px 10px',
                  borderRadius: '999px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.06)'
                }}
              >
                <GoldenCoin size="sm" />
                <span style={{ fontWeight: 800, fontSize: '13px', color: '#b45309' }}>
                  {formatMoney(treat.price)}
                </span>
              </div>
            </div>
          </div>
        ))}

        {/* Custom Price Card */}
        <div
          onClick={() => {
            playBubblePop();
            onCustomSpend();
          }}
          className="treat-card"
          style={{ backgroundColor: '#f1f5f9', borderStyle: 'dashed' }}
        >
          <span style={{ fontSize: '42px' }}>🏷️</span>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '14px', fontWeight: 700, color: '#475569' }}>
              Annat köp
            </div>
            <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px', fontWeight: 600 }}>
              Skriv eget pris
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
