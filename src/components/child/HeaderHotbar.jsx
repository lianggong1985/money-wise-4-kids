import React, { useState } from 'react';
import { useEconomy } from '../../context/EconomyContext';
import { toggleMute, getMuteState, toggleSpeech, getSpeechState, playBubblePop, speakNarration } from '../../utils/soundEffects';

export function HeaderHotbar({ onOpenParentGate }) {
  const { childName, wisdomStars } = useEconomy();
  const [isMuted, setIsMuted] = useState(getMuteState());
  const [isSpeechOn, setIsSpeechOn] = useState(getSpeechState());
  const [showStarInfo, setShowStarInfo] = useState(false);

  const handleSoundToggle = () => {
    playBubblePop();
    setIsMuted(toggleMute());
  };

  const handleSpeechToggle = () => {
    playBubblePop();
    const nextState = toggleSpeech();
    setIsSpeechOn(nextState);
    if (nextState) {
      speakNarration('Röstuppläsning är påslagen!');
    }
  };

  const handleStarClick = () => {
    playBubblePop();
    speakNarration(`Du har ${wisdomStars} spar-stjärnor! Du får en stjärna varje gång du väljer att spara dina pengar.`);
    setShowStarInfo(true);
  };

  return (
    <>
      <header 
        className="cartoon-card" 
        style={{ 
          padding: '14px 20px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between', 
          flexWrap: 'wrap', 
          gap: '12px',
          borderRadius: '24px'
        }}
      >
        {/* Brand & Child Identity */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div 
            style={{ 
              fontSize: '34px', 
              background: '#ffe4e6', 
              width: '52px', 
              height: '52px', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              boxShadow: '0 4px 10px rgba(244, 63, 94, 0.2)'
            }}
          >
            🐷
          </div>
          <div>
            <h1 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '22px', fontWeight: 700, color: '#1e293b', margin: 0, lineHeight: 1.1 }}>
              PiggyWise
            </h1>
            <p style={{ fontSize: '13px', fontWeight: 600, color: '#64748b', margin: 0 }}>
              {childName}s Sparbank
            </p>
          </div>
        </div>

        {/* Badges & Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {/* Wisdom Stars Streak */}
          <button
            onClick={handleStarClick}
            className="cartoon-btn btn-soft"
            style={{ 
              background: '#fffbeb', 
              border: '2px solid #fef3c7', 
              padding: '8px 14px', 
              borderRadius: '999px', 
              gap: '6px',
              cursor: 'pointer',
              color: '#b45309'
            }}
            title="Klicka för att se vad Spar-stjärnor betyder!"
          >
            <span style={{ fontSize: '18px' }}>⭐</span>
            <span style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '16px', fontWeight: 800 }}>
              {wisdomStars}
            </span>
            <span style={{ fontSize: '11px', fontWeight: 700, opacity: 0.85 }}>Stjärnor</span>
          </button>

          {/* Speech Read-Aloud Toggle with clear label */}
          <button
            onClick={handleSpeechToggle}
            className="cartoon-btn btn-soft"
            style={{ padding: '8px 14px', fontSize: '13px', borderRadius: '16px', gap: '6px' }}
            title={isSpeechOn ? 'Klicka för att stänga av röstuppläsning' : 'Klicka för att sätta på röstuppläsning'}
          >
            <span>{isSpeechOn ? '🗣️' : '🔇'}</span>
            <span style={{ fontWeight: 700 }}>Röst: {isSpeechOn ? 'På' : 'Av'}</span>
          </button>

          {/* Sound Effects Toggle */}
          <button
            onClick={handleSoundToggle}
            className="cartoon-btn btn-soft"
            style={{ padding: '8px 14px', fontSize: '13px', borderRadius: '16px', gap: '6px' }}
            title={isMuted ? 'Klicka för att sätta på ljudeffekter' : 'Klicka för att stänga av ljudeffekter'}
          >
            <span>{isMuted ? '🔇' : '🔔'}</span>
            <span style={{ fontWeight: 700 }}>Ljud: {isMuted ? 'Av' : 'På'}</span>
          </button>

          {/* Parent Portal Gate */}
          <button
            onClick={() => {
              playBubblePop();
              onOpenParentGate();
            }}
            className="cartoon-btn btn-gold"
            style={{ padding: '10px 18px', fontSize: '13px', borderRadius: '16px' }}
          >
            🔒 Förälder
          </button>
        </div>
      </header>

      {/* Info Modal explaining the Star 5 */}
      {showStarInfo && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.7)',
            backdropFilter: 'blur(4px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}
          onClick={() => setShowStarInfo(false)}
        >
          <div 
            className="cartoon-card" 
            style={{ maxWidth: '420px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px', padding: '26px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <span style={{ fontSize: '56px' }}>⭐</span>
            <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '22px', fontWeight: 800, color: '#b45309' }}>
              Vad är Spar-stjärnor?
            </h3>
            <p style={{ fontSize: '14px', color: '#475569', lineHeight: 1.5, fontWeight: 500 }}>
              Varje gång du väljer att klicka på <strong>"JAG SPARAR! 👍"</strong> istället för att handla godis eller leksaker får du <strong>1 Spar-stjärna</strong>!
            </p>
            <p style={{ fontSize: '14px', color: '#047857', fontWeight: 700 }}>
              Du har samlat ihop {wisdomStars} stjärnor. Fortsätt spara klokt! 🌟
            </p>
            <button
              onClick={() => setShowStarInfo(false)}
              className="cartoon-btn btn-gold"
              style={{ width: '100%', marginTop: '6px' }}
            >
              Jag förstår! 👍
            </button>
          </div>
        </div>
      )}
    </>
  );
}
