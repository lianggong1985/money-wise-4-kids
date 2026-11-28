import React from 'react';

// Emerald Icon
export function EmeraldIcon({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} style={{ imageRendering: 'pixelated' }}>
      <rect x="5" y="1" width="6" height="2" fill="#55ff55" />
      <rect x="3" y="3" width="2" height="2" fill="#55ff55" />
      <rect x="5" y="3" width="6" height="2" fill="#17dd55" />
      <rect x="11" y="3" width="2" height="2" fill="#00aa00" />
      <rect x="1" y="5" width="2" height="6" fill="#55ff55" />
      <rect x="3" y="5" width="2" height="6" fill="#17dd55" />
      <rect x="5" y="5" width="6" height="6" fill="#00aa00" />
      <rect x="11" y="5" width="2" height="6" fill="#007700" />
      <rect x="13" y="5" width="2" height="6" fill="#004400" />
      <rect x="3" y="11" width="2" height="2" fill="#00aa00" />
      <rect x="5" y="11" width="6" height="2" fill="#007700" />
      <rect x="11" y="11" width="2" height="2" fill="#004400" />
      <rect x="5" y="13" width="6" height="2" fill="#004400" />
      {/* Glint Highlight */}
      <rect x="5" y="3" width="2" height="2" fill="#ffffff" />
    </svg>
  );
}

// Gold Ingot Icon
export function GoldIcon({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} style={{ imageRendering: 'pixelated' }}>
      <rect x="4" y="5" width="8" height="2" fill="#fef08a" />
      <rect x="3" y="7" width="10" height="4" fill="#f59e0b" />
      <rect x="4" y="11" width="8" height="2" fill="#b45309" />
      <rect x="5" y="6" width="2" height="2" fill="#ffffff" />
    </svg>
  );
}

// Diamond Icon
export function DiamondIcon({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} style={{ imageRendering: 'pixelated' }}>
      <rect x="6" y="2" width="4" height="2" fill="#a5f3fc" />
      <rect x="4" y="4" width="8" height="2" fill="#38bdf8" />
      <rect x="2" y="6" width="12" height="4" fill="#0284c7" />
      <rect x="4" y="10" width="8" height="2" fill="#0369a1" />
      <rect x="6" y="12" width="4" height="2" fill="#075985" />
      <rect x="6" y="4" width="2" height="2" fill="#ffffff" />
    </svg>
  );
}

// XP Orb Icon
export function XpOrbIcon({ size = 20, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className={className} style={{ imageRendering: 'pixelated' }}>
      <circle cx="8" cy="8" r="6" fill="#a3e635" />
      <circle cx="7" cy="7" r="4" fill="#bef264" />
      <circle cx="6" cy="6" r="2" fill="#ffffff" />
    </svg>
  );
}

// Minecraft Chest Component
export function ChestIcon({ size = 48, open = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" style={{ imageRendering: 'pixelated' }}>
      {/* Chest body */}
      <rect x="4" y="8" width="24" height="20" fill="#8c5827" stroke="#23160a" strokeWidth="2" />
      <rect x="6" y="10" width="20" height="2" fill="#be8348" />
      <rect x="6" y="24" width="20" height="2" fill="#5c3716" />
      {/* Iron Corners */}
      <rect x="4" y="8" width="3" height="20" fill="#374151" />
      <rect x="25" y="8" width="3" height="20" fill="#1f2937" />
      {/* Lock Latch */}
      <rect x="14" y="14" width="4" height="6" fill="#e5e7eb" stroke="#111827" strokeWidth="1" />
      <rect x="15" y="15" width="2" height="2" fill="#ffffff" />
    </svg>
  );
}
