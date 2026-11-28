import React, { useState } from 'react';
import { useEconomy } from '../../context/EconomyContext';
import { playBubblePop } from '../../utils/soundEffects';

export function VisualAdventureLedger() {
  const { transactions, formatMoney, t, language = 'sv' } = useEconomy();
  const [filter, setFilter] = useState('all');

  const filtered = transactions.filter((tx) => {
    if (filter === 'all') return true;
    if (filter === 'spends') return tx.type === 'spend';
    if (filter === 'saves') return tx.type === 'save_decision';
    if (filter === 'income') {
      return tx.type === 'allowance' || tx.type === 'parent_bonus' || tx.type === 'savings_interest';
    }
    return true;
  });

  const formatDate = (isoStr) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString(language === 'en' ? 'en-US' : 'sv-SE', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return '';
    }
  };

  return (
    <section className="cartoon-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '22px' }}>📖</span>
          <h2 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '18px', fontWeight: 700, color: '#1e293b' }}>
            {t('ledgerTitle')}
          </h2>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '6px' }}>
          {[
            { id: 'all', label: t('filterAll') },
            { id: 'saves', label: t('filterSaves') },
            { id: 'spends', label: t('filterSpends') },
            { id: 'income', label: t('filterIncome') }
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => {
                playBubblePop();
                setFilter(f.id);
              }}
              className={`cartoon-btn ${filter === f.id ? 'btn-green' : 'btn-soft'}`}
              style={{ padding: '6px 12px', fontSize: '12px', borderRadius: '12px' }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div 
        style={{ 
          maxHeight: '280px', 
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}
      >
        {filtered.length === 0 ? (
          <div style={{ padding: '24px', textAlign: 'center', color: '#94a3b8', fontSize: '13px', fontWeight: 600 }}>
            {t('ledgerEmpty')}
          </div>
        ) : (
          filtered.map((tx) => {
            const isSaveChoice = tx.type === 'save_decision';
            const isIncome =
              tx.type === 'allowance' || tx.type === 'parent_bonus' || tx.type === 'savings_interest';
            const isSpend = tx.type === 'spend';

            return (
              <div
                key={tx.id}
                style={{
                  background: isSaveChoice ? '#f0fdf4' : '#f8fafc',
                  border: isSaveChoice ? '2px solid #86efac' : '2px solid #e2e8f0',
                  borderRadius: '16px',
                  padding: '12px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div 
                    style={{ 
                      width: '40px', 
                      height: '40px', 
                      borderRadius: '50%',
                      background: '#ffffff',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.06)',
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      fontSize: '20px'
                    }}
                  >
                    {tx.icon || '🪙'}
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: '#1e293b' }}>
                      {tx.note}
                    </div>
                    <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px', fontWeight: 500 }}>
                      {formatDate(tx.date)}
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  {isSaveChoice ? (
                    <span style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '14px', fontWeight: 800, color: '#b45309' }}>
                      {t('ledgerStarBadge')}
                    </span>
                  ) : tx.amount > 0 ? (
                    <span 
                      style={{ 
                        fontFamily: 'Fredoka, sans-serif', 
                        fontSize: '16px', 
                        fontWeight: 800, 
                        color: isIncome ? '#059669' : isSpend ? '#e11d48' : '#0284c7' 
                      }}
                    >
                      {isIncome ? '+' : isSpend ? '-' : ''}
                      {formatMoney(tx.amount)}
                    </span>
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
