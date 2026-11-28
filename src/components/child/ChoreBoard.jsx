import React from 'react';
import { useEconomy } from '../../context/EconomyContext';
import { playBubblePop, speakNarration } from '../../utils/soundEffects';

export function ChoreBoard() {
  const { chores = [], choreRequests = [], formatMoney, requestChoreCompletion } = useEconomy();

  if (chores.length === 0) return null;

  const pendingIds = new Set(choreRequests.map((req) => req.choreId));

  const handleRequest = (chore) => {
    const ok = requestChoreCompletion(chore);
    if (ok) {
      speakNarration(`Bra jobbat med ${chore.label}! Nu får en vuxen godkänna.`);
    }
  };

  return (
    <section className="cartoon-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '24px' }}>🧹</span>
          <div>
            <h2 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '18px', fontWeight: 700, color: '#1e293b' }}>
              Tjäna Extra Mynt (Sysslor)
            </h2>
            <p style={{ fontSize: '12px', fontWeight: 600, color: '#64748b' }}>
              Hjälp till hemma och säg till när du är klar!
            </p>
          </div>
        </div>
        {choreRequests.length > 0 && (
          <span
            style={{
              fontSize: '12px',
              fontWeight: 700,
              color: '#92400e',
              background: '#fef3c7',
              padding: '6px 12px',
              borderRadius: '999px',
              border: '1px solid #fde68a'
            }}
          >
            ⏳ {choreRequests.length} väntar på godkännande
          </span>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
        {chores.map((chore) => {
          const isPending = pendingIds.has(chore.id);
          return (
            <div
              key={chore.id}
              style={{
                background: isPending ? '#fffbeb' : '#f8fafc',
                border: isPending ? '2px solid #fcd34d' : '2px solid #e2e8f0',
                borderRadius: '18px',
                padding: '14px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '10px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '30px' }}>{chore.icon || '🧹'}</span>
                <div>
                  <div style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '15px', fontWeight: 700, color: '#1e293b' }}>
                    {chore.label}
                  </div>
                  <div style={{ fontSize: '13px', fontWeight: 800, color: '#059669' }}>
                    +{formatMoney(chore.amount)}
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={isPending}
                onClick={() => {
                  playBubblePop();
                  handleRequest(chore);
                }}
                className={`cartoon-btn ${isPending ? 'btn-soft' : 'btn-blue'}`}
                style={{
                  padding: '8px 12px',
                  fontSize: '12px',
                  borderRadius: '12px',
                  opacity: isPending ? 0.75 : 1,
                  cursor: isPending ? 'default' : 'pointer'
                }}
              >
                {isPending ? '⏳ Väntar på förälder' : '🙋 Jag är klar!'}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
