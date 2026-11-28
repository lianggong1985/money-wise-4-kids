import React, { useState } from 'react';
import { useEconomy } from '../../context/EconomyContext';
import { playBubblePop } from '../../utils/soundEffects';

export function ParentPinGate({ isOpen, onSuccess, onClose }) {
  const { parentPin } = useEconomy();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [showMathFallback, setShowMathFallback] = useState(false);
  const [mathAnswer, setMathAnswer] = useState('');

  if (!isOpen) return null;

  const MATH_QUESTION = 'Vad är 8 × 7 ?';
  const MATH_CORRECT = 56;

  const handleDigit = (digit) => {
    playBubblePop();
    setError(false);
    if (pin.length < 4) {
      const nextPin = pin + digit;
      setPin(nextPin);
      if (nextPin.length === 4) {
        if (nextPin === (parentPin || '1234')) {
          onSuccess();
          setPin('');
        } else {
          setError(true);
          setTimeout(() => setPin(''), 500);
        }
      }
    }
  };

  const handleClear = () => {
    playBubblePop();
    setPin('');
    setError(false);
  };

  const handleBackspace = () => {
    playBubblePop();
    setPin((prev) => prev.slice(0, -1));
    setError(false);
  };

  const handleClose = () => {
    playBubblePop();
    setPin('');
    setError(false);
    setShowMathFallback(false);
    setMathAnswer('');
    onClose();
  };

  const handleMathSubmit = (e) => {
    e.preventDefault();
    if (parseInt(mathAnswer, 10) === MATH_CORRECT) {
      onSuccess();
      setShowMathFallback(false);
      setMathAnswer('');
    } else {
      setError(true);
    }
  };

  return (
    <div 
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(6px)',
        zIndex: 1000,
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
          maxWidth: '380px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
          border: '4px solid #f59e0b'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '24px' }}>🔒</span>
            <h2 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '18px', fontWeight: 700, color: '#1e293b' }}>
              Föräldralås
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="cartoon-btn btn-soft"
            style={{ padding: '6px 12px', fontSize: '13px', borderRadius: '12px' }}
          >
            ✕
          </button>
        </div>

        {showMathFallback ? (
          <form onSubmit={handleMathSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <p style={{ fontSize: '13px', color: '#64748b', textAlign: 'center', fontWeight: 600 }}>
              Svara på frågan för att logga in som förälder:
            </p>
            <div style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '22px', color: '#0284c7', textAlign: 'center', fontWeight: 800 }}>
              {MATH_QUESTION}
            </div>
            <input
              type="number"
              className="cartoon-input"
              value={mathAnswer}
              onChange={(e) => setMathAnswer(e.target.value)}
              placeholder="Svar..."
              autoFocus
              style={{ textAlign: 'center', fontSize: '22px' }}
            />
            {error && (
              <div style={{ color: '#ef4444', fontSize: '12px', textAlign: 'center', fontWeight: 700 }}>
                Fel svar. Försök igen.
              </div>
            )}
            <button type="submit" className="cartoon-btn btn-gold" style={{ marginTop: '6px' }}>
              Öppna föräldraläge
            </button>
            <button
              type="button"
              onClick={() => {
                setShowMathFallback(false);
                setError(false);
              }}
              style={{ background: 'none', border: 'none', color: '#64748b', fontSize: '12px', cursor: 'pointer', marginTop: '6px' }}
            >
              ← Tillbaka till 4-siffrig PIN
            </button>
          </form>
        ) : (
          <>
            <p style={{ fontSize: '13px', color: '#64748b', textAlign: 'center', fontWeight: 600 }}>
              Ange 4-siffrig PIN (Standard: <strong>1234</strong>)
            </p>

            {/* PIN Dots */}
            <div style={{ display: 'flex', gap: '12px', margin: '6px 0' }}>
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    backgroundColor: pin.length > idx ? '#f59e0b' : '#e2e8f0',
                    transition: 'all 0.15s ease',
                    boxShadow: pin.length > idx ? '0 0 10px rgba(245, 158, 11, 0.5)' : 'none'
                  }}
                />
              ))}
            </div>

            {error && (
              <div style={{ color: '#ef4444', fontSize: '12px', fontWeight: 700 }}>
                Fel PIN-kod! Försök igen.
              </div>
            )}

            {/* Keypad */}
            <div 
              style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(3, 1fr)', 
                gap: '10px', 
                width: '100%', 
                maxWidth: '240px' 
              }}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => handleDigit(num.toString())}
                  className="cartoon-btn btn-soft"
                  style={{ padding: '14px', fontSize: '18px', borderRadius: '16px' }}
                >
                  {num}
                </button>
              ))}
              <button
                type="button"
                onClick={handleClear}
                className="cartoon-btn btn-pink"
                style={{ padding: '14px', fontSize: '14px', borderRadius: '16px' }}
              >
                C
              </button>
              <button
                type="button"
                onClick={() => handleDigit('0')}
                className="cartoon-btn btn-soft"
                style={{ padding: '14px', fontSize: '18px', borderRadius: '16px' }}
              >
                0
              </button>
              <button
                type="button"
                onClick={handleBackspace}
                className="cartoon-btn btn-soft"
                style={{ padding: '14px', fontSize: '16px', borderRadius: '16px' }}
                title="Ta bort sista siffran"
              >
                ⌫
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowMathFallback(true);
                setError(false);
              }}
              style={{ background: 'none', border: 'none', color: '#0284c7', fontSize: '12px', fontWeight: 600, cursor: 'pointer', marginTop: '4px' }}
            >
              Glömt PIN? Lös mattefrågan
            </button>
          </>
        )}
      </div>
    </div>
  );
}
