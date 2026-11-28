import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { useEconomy } from '../../context/EconomyContext';
import { playBubblePop, speakNarration } from '../../utils/soundEffects';

export function WhatIfVisualSimulator({ selectedTreat, isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <WhatIfSimulatorModal
      key={`${selectedTreat?.id || 'default'}-${selectedTreat?.price || 20}`}
      selectedTreat={selectedTreat}
      onClose={onClose}
    />
  );
}

function WhatIfSimulatorModal({ selectedTreat, onClose }) {
  const {
    walletBalance,
    formatMoney,
    anchorTreats,
    goal,
    weeklyAllowance,
    currency,
    recordSpend,
    decideToSave
  } = useEconomy();

  const [priceStr, setPriceStr] = useState(() => (selectedTreat ? selectedTreat.price.toString() : '20'));
  const [itemName] = useState(() => (selectedTreat ? selectedTreat.name.split('/')[0].trim() : 'Glass'));
  const [itemIcon] = useState(() => (selectedTreat ? selectedTreat.icon || '🛍️' : '🍦'));
  const [showCelebration, setShowCelebration] = useState(false);

  const cost = Math.max(0, parseFloat(priceStr) || 0);
  const remaining = walletBalance - cost;
  const canAfford = remaining >= 0;

  // Candies equivalent calculation
  const candyItem = anchorTreats.find((t) => t.id === 'candy') || { price: 5 };
  const candiesLost = Math.floor(cost / candyItem.price);

  // Goal delay calculation (in weeks)
  const weeksDelayed = weeklyAllowance.amount > 0 ? (cost / weeklyAllowance.amount).toFixed(1) : 0;

  // Read aloud narration
  const handleReadAloud = () => {
    playBubblePop();
    const speech = `${itemName} kostar ${formatMoney(cost)}. Om du köper har du ${formatMoney(Math.max(0, remaining))} kvar. Det motsvarar ${candiesLost} klubbor. Vill du spara eller köpa?`;
    speakNarration(speech);
  };

  // Action: "I Decided to Save It!"
  const handleSaveDecision = () => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#10b981', '#fbbf24', '#38bdf8', '#f43f5e']
    });

    decideToSave(cost, itemName);
    speakNarration('Fantastiskt! Du valde att spara dina mynt. Du får en spar-stjärna!');
    setShowCelebration(true);
  };

  // Action: "Buy It"
  const handleBuy = () => {
    if (!canAfford || cost <= 0) return;
    const ok = recordSpend(cost, itemName, itemIcon);
    if (ok) {
      onClose();
    }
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
          maxWidth: '540px',
          maxHeight: '92vh',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
          border: '4px solid #10b981',
          padding: '24px'
        }}
      >
        {/* Top Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '28px' }}>🤔</span>
            <div>
              <h2 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '18px', fontWeight: 700, color: '#1e293b' }}>
                Tänk efter innan du handlar!
              </h2>
              <p style={{ fontSize: '12px', fontWeight: 600, color: '#64748b' }}>
                Vad händer med dina mynt?
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              onClick={handleReadAloud}
              className="cartoon-btn btn-soft"
              style={{ padding: '8px 12px', fontSize: '14px', borderRadius: '14px' }}
              title="Läs upp med röst"
            >
              🔊 Läs upp
            </button>
            <button
              onClick={() => {
                playBubblePop();
                onClose();
              }}
              className="cartoon-btn btn-soft"
              style={{ padding: '8px 12px', fontSize: '14px', borderRadius: '14px' }}
            >
              ✕
            </button>
          </div>
        </div>

        {showCelebration ? (
          /* Victory Celebration Screen */
          <div 
            style={{ 
              background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
              border: '3px solid #6ee7b7',
              borderRadius: '24px',
              padding: '28px 20px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px'
            }}
          >
            <span style={{ fontSize: '64px', animation: 'piggyWiggle 1s infinite alternate' }}>🌟</span>
            <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '24px', fontWeight: 800, color: '#065f46' }}>
              SUPERBRA VAL!
            </h3>
            <p style={{ fontSize: '15px', color: '#047857', fontWeight: 600, lineHeight: 1.4 }}>
              Du valde att behålla dina <strong>{formatMoney(cost)}</strong>!
              Nu är du mycket närmare ditt drömmål <strong>{goal.name}</strong>.
            </p>
            <div style={{ background: '#ffffff', padding: '8px 18px', borderRadius: '999px', fontSize: '16px', fontWeight: 800, color: '#b45309', boxShadow: '0 4px 10px rgba(0,0,0,0.06)' }}>
              ⭐ +1 Ny Spar-stjärna!
            </div>
            <button
              onClick={() => {
                playBubblePop();
                setShowCelebration(false);
                onClose();
              }}
              className="cartoon-btn btn-green"
              style={{ width: '100%', marginTop: '12px', fontSize: '16px', padding: '16px' }}
            >
              🎉 Tillbaka till Spargrisen
            </button>
          </div>
        ) : (
          <>
            {/* The Item Card Display */}
            <div 
              style={{
                background: '#f8fafc',
                border: '3px solid #e2e8f0',
                borderRadius: '20px',
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <span style={{ fontSize: '48px' }}>{itemIcon}</span>
                <div>
                  <div style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '18px', fontWeight: 700, color: '#1e293b' }}>
                    {itemName}
                  </div>
                  <div style={{ fontSize: '13px', color: '#64748b', fontWeight: 600 }}>
                    Pris: <strong style={{ color: '#b45309' }}>{formatMoney(cost)}</strong>
                  </div>
                </div>
              </div>

              {/* Price Editor for custom amounts */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <input
                  type="number"
                  min="1"
                  step="5"
                  value={priceStr}
                  onChange={(e) => setPriceStr(e.target.value)}
                  className="cartoon-input"
                  style={{ width: '90px', padding: '8px 10px', fontSize: '18px', fontWeight: 800, textAlign: 'center' }}
                />
                <span style={{ fontWeight: 700, color: '#64748b' }}>{currency?.symbol || 'kr'}</span>
              </div>
            </div>

            {/* Visual Trade-Offs (Concrete Illustrations) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {/* 1. Candies Lost */}
              <div 
                style={{
                  background: '#fff1f2',
                  border: '2px solid #fecdd3',
                  borderRadius: '18px',
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px'
                }}
              >
                <span style={{ fontSize: '36px' }}>🍭</span>
                <div>
                  <div style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '16px', fontWeight: 700, color: '#be123c' }}>
                    Lika mycket som {candiesLost} klubbor!
                  </div>
                  <p style={{ fontSize: '13px', color: '#9f1239', fontWeight: 500, margin: 0 }}>
                    {candiesLost > 0 ? Array.from({ length: Math.min(candiesLost, 8) }).map(() => '🍭').join(' ') : 'Inga klubbor'} som du inte kan köpa senare.
                  </p>
                </div>
              </div>

              {/* 2. Goal Delay */}
              <div 
                style={{
                  background: '#eff6ff',
                  border: '2px solid #bfdbfe',
                  borderRadius: '18px',
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px'
                }}
              >
                <span style={{ fontSize: '36px' }}>⏳</span>
                <div>
                  <div style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '16px', fontWeight: 700, color: '#1d4ed8' }}>
                    Försenar "{goal.name}" med {weeksDelayed} veckor
                  </div>
                  <p style={{ fontSize: '13px', color: '#1e40af', fontWeight: 500, margin: 0 }}>
                    Dina sparade pengar växer snabbare om du sparar istället!
                  </p>
                </div>
              </div>

              {/* 3. Coins Left After Purchase */}
              <div 
                style={{
                  background: '#f8fafc',
                  border: '2px solid #e2e8f0',
                  borderRadius: '18px',
                  padding: '12px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <span style={{ fontSize: '14px', fontWeight: 600, color: '#64748b' }}>
                  Kvar i Spargrisen efteråt:
                </span>
                <span 
                  style={{ 
                    fontFamily: 'Fredoka, sans-serif', 
                    fontSize: '18px', 
                    fontWeight: 800, 
                    color: canAfford ? '#059669' : '#dc2626' 
                  }}
                >
                  {formatMoney(Math.max(0, remaining))}
                </span>
              </div>

              {!canAfford && (
                <div style={{ background: '#fef2f2', border: '2px solid #fecdd3', borderRadius: '14px', padding: '10px', textAlign: 'center', color: '#b91c1c', fontWeight: 700, fontSize: '13px' }}>
                  ⚠️ Du har tyvärr inte tillräckligt med mynt i spargrisen för detta än!
                </div>
              )}
            </div>

            {/* Big Child-Friendly Decision Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '6px' }}>
              {/* PRIMARY PROMPT: Green Thumbs-up "Jag Sparar!" */}
              <button
                type="button"
                onClick={handleSaveDecision}
                className="cartoon-btn btn-green"
                style={{
                  fontSize: '17px',
                  padding: '18px 24px',
                  borderRadius: '22px'
                }}
              >
                👍 JAG SPARAR! (+1 Stjärna ⭐)
              </button>

              {/* SECONDARY PROMPT: "Handla Nu" */}
              <button
                type="button"
                disabled={!canAfford || cost <= 0}
                onClick={handleBuy}
                className="cartoon-btn btn-soft"
                style={{
                  opacity: canAfford && cost > 0 ? 1 : 0.4,
                  cursor: canAfford && cost > 0 ? 'pointer' : 'not-allowed',
                  fontSize: '14px',
                  padding: '14px'
                }}
              >
                🛍️ Jag vill verkligen ha den — Handla nu
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
