import React, { useState } from 'react';
import { useEconomy } from '../../context/EconomyContext';
import { playButtonClick } from '../../utils/soundEffects';

export function AdventureLedger() {
  const { transactions, formatMoney, toEmeralds } = useEconomy();
  const [filter, setFilter] = useState('all');

  const filtered = transactions.filter((tx) => {
    if (filter === 'all') return true;
    if (filter === 'spends') return tx.type === 'spend';
    if (filter === 'saves') return tx.type === 'save_decision';
    if (filter === 'income') return tx.type === 'allowance' || tx.type === 'parent_bonus';
    return true;
  });

  const formatDate = (isoStr) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  };

  return (
    <section className="mc-panel" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '20px' }}>📜</span>
          <h2 className="pixel-title" style={{ fontSize: '13px' }}>
            Adventure Ledger
          </h2>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '6px' }}>
          {[
            { id: 'all', label: 'All' },
            { id: 'spends', label: '💸 Spends' },
            { id: 'saves', label: '⭐ Saves' },
            { id: 'income', label: '💎 Earned' }
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => {
                playButtonClick();
                setFilter(f.id);
              }}
              className={`mc-btn mc-btn-sm ${filter === f.id ? 'mc-btn-emerald' : ''}`}
              style={{ padding: '4px 8px', fontSize: '9px' }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div 
        className="mc-panel-dark" 
        style={{ 
          padding: '8px', 
          maxHeight: '320px', 
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}
      >
        {filtered.length === 0 ? (
          <div style={{ padding: '24px', textAlign: 'center', color: '#9ca3af', fontSize: '12px' }}>
            No quest records found in this category yet.
          </div>
        ) : (
          filtered.map((tx) => {
            const isPositive = tx.type === 'allowance' || tx.type === 'parent_bonus';
            const isSaveChoice = tx.type === 'save_decision';
            const isSpend = tx.type === 'spend';

            return (
              <div
                key={tx.id}
                style={{
                  backgroundColor: isSaveChoice ? 'rgba(16, 185, 129, 0.1)' : '#19191d',
                  border: isSaveChoice ? '2px solid #059669' : '2px solid #2e2e34',
                  padding: '10px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div 
                    style={{ 
                      width: '36px', 
                      height: '36px', 
                      backgroundColor: '#27272a', 
                      border: '2px solid #3f3f46',
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      fontSize: '18px'
                    }}
                  >
                    {tx.icon || '🪙'}
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#f3f4f6' }}>
                      {tx.note}
                    </div>
                    <div style={{ fontSize: '10px', color: '#9ca3af', marginTop: '2px' }}>
                      {formatDate(tx.date)}
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  {isSaveChoice ? (
                    <span className="pixel-text" style={{ fontSize: '10px', color: '#fbbf24' }}>
                      +1 ⭐ STAR
                    </span>
                  ) : tx.amount > 0 ? (
                    <div>
                      <div 
                        className="pixel-text" 
                        style={{ 
                          fontSize: '12px', 
                          color: isPositive ? '#34d399' : isSpend ? '#f87171' : '#93c5fd' 
                        }}
                      >
                        {isPositive ? '+' : isSpend ? '-' : ''}
                        {formatMoney(tx.amount)}
                      </div>
                      <div style={{ fontSize: '10px', color: '#9ca3af', marginTop: '2px' }}>
                        {toEmeralds(tx.amount)} 🟢
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
