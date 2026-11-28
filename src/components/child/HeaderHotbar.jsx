import React, { useState } from 'react';
import { useEconomy } from '../../context/EconomyContext';
import { toggleMute, getMuteState, toggleSpeech, getSpeechState, playBubblePop, speakNarration } from '../../utils/soundEffects';
import { STAR_MILESTONES, getStarMilestoneProgress } from '../../utils/economyHelpers';

export function HeaderHotbar({ onOpenParentGate }) {
  const {
    childName,
    avatar = '🐷',
    profiles = [],
    activeProfileId,
    switchProfile,
    wisdomStars,
    starBonus,
    formatMoney,
    language = 'sv',
    toggleLanguage,
    t
  } = useEconomy();
  const [isMuted, setIsMuted] = useState(getMuteState());
  const [isSpeechOn, setIsSpeechOn] = useState(getSpeechState());
  const [showStarInfo, setShowStarInfo] = useState(false);

  const { currentBadge, nextBadge, starsToNext } = getStarMilestoneProgress(wisdomStars);
  const badgeTitle = (b) => (language === 'en' ? b.titleEn : b.titleSv);

  const handleSoundToggle = () => {
    playBubblePop();
    setIsMuted(toggleMute());
  };

  const handleSpeechToggle = () => {
    playBubblePop();
    const nextState = toggleSpeech();
    setIsSpeechOn(nextState);
    if (nextState) {
      speakNarration(t('voiceOnSpeech'));
    }
  };

  const handleStarClick = () => {
    playBubblePop();
    speakNarration(t('starSpeech', { count: wisdomStars }));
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
            {avatar}
          </div>
          <div>
            <h1 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '22px', fontWeight: 700, color: '#1e293b', margin: 0, lineHeight: 1.1 }}>
              PiggyWise
            </h1>
            <p style={{ fontSize: '13px', fontWeight: 600, color: '#64748b', margin: 0 }}>
              {t('bankSuffix', { name: childName })}
            </p>
            {profiles.length > 1 && (
              <div style={{ display: 'flex', gap: '4px', marginTop: '6px', flexWrap: 'wrap' }}>
                {profiles.map((p) => {
                  const isActive = p.id === activeProfileId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => switchProfile(p.id)}
                      className={`cartoon-btn ${isActive ? 'btn-blue' : 'btn-soft'}`}
                      style={{ padding: '4px 10px', fontSize: '11px', borderRadius: '999px' }}
                    >
                      <span>{p.avatar || '🐷'}</span>
                      <span>{p.childName}</span>
                    </button>
                  );
                })}
              </div>
            )}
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
            title={t('starTitle')}
          >
            <span style={{ fontSize: '18px' }}>{currentBadge ? currentBadge.icon : '⭐'}</span>
            <span style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '16px', fontWeight: 800 }}>
              {wisdomStars}
            </span>
            <span style={{ fontSize: '11px', fontWeight: 700, opacity: 0.85 }}>
              {currentBadge ? badgeTitle(currentBadge) : t('starsLabel')}
            </span>
          </button>

          {/* Language Toggle (SV / EN) */}
          <button
            onClick={toggleLanguage}
            className="cartoon-btn btn-soft"
            style={{ padding: '8px 12px', fontSize: '13px', borderRadius: '16px', gap: '4px' }}
            title="Switch language / Byt språk"
          >
            <span style={{ fontWeight: 700 }}>{t('langToggle')}</span>
          </button>

          {/* Speech Read-Aloud Toggle with clear label */}
          <button
            onClick={handleSpeechToggle}
            className="cartoon-btn btn-soft"
            style={{ padding: '8px 14px', fontSize: '13px', borderRadius: '16px', gap: '6px' }}
          >
            <span>{isSpeechOn ? '🗣️' : '🔇'}</span>
            <span style={{ fontWeight: 700 }}>{isSpeechOn ? t('voiceOn') : t('voiceOff')}</span>
          </button>

          {/* Sound Effects Toggle */}
          <button
            onClick={handleSoundToggle}
            className="cartoon-btn btn-soft"
            style={{ padding: '8px 14px', fontSize: '13px', borderRadius: '16px', gap: '6px' }}
          >
            <span>{isMuted ? '🔇' : '🔔'}</span>
            <span style={{ fontWeight: 700 }}>{isMuted ? t('soundOff') : t('soundOn')}</span>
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
            {t('parentBtn')}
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
            <span style={{ fontSize: '56px' }}>{currentBadge ? currentBadge.icon : '⭐'}</span>
            <h3 style={{ fontFamily: 'Fredoka, sans-serif', fontSize: '22px', fontWeight: 800, color: '#b45309' }}>
              {t('starModalTitle')}
            </h3>
            <p style={{ fontSize: '14px', color: '#475569', lineHeight: 1.5, fontWeight: 500 }}>
              {t('starModalDesc')}
            </p>
            <p style={{ fontSize: '14px', color: '#047857', fontWeight: 700 }}>
              {t('starModalCount', { count: wisdomStars })}{' '}
              {nextBadge
                ? t('starModalNext', {
                    remaining: starsToNext,
                    icon: nextBadge.icon,
                    title: badgeTitle(nextBadge)
                  })
                : t('starModalAllUnlocked')}
            </p>
            {starBonus?.enabled && (
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#92400e', background: '#fef3c7', padding: '6px 12px', borderRadius: '12px' }}>
                {t('starModalBonus', {
                  every: starBonus.everyStars,
                  amount: formatMoney(starBonus.rewardAmount)
                })}
              </div>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', width: '100%' }}>
              {STAR_MILESTONES.map((badge) => {
                const unlocked = wisdomStars >= badge.stars;
                return (
                  <div
                    key={badge.id}
                    style={{
                      padding: '6px 10px',
                      borderRadius: '12px',
                      background: unlocked ? '#fef3c7' : '#f1f5f9',
                      border: unlocked ? '2px solid #f59e0b' : '2px solid #e2e8f0',
                      opacity: unlocked ? 1 : 0.5,
                      fontSize: '12px',
                      fontWeight: 700,
                      color: unlocked ? '#92400e' : '#64748b'
                    }}
                  >
                    {badge.icon} {badgeTitle(badge)} ({badge.stars}⭐)
                  </div>
                );
              })}
            </div>
            <button
              onClick={() => setShowStarInfo(false)}
              className="cartoon-btn btn-gold"
              style={{ width: '100%', marginTop: '6px' }}
            >
              {t('starModalClose')}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
