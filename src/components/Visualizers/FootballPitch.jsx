import React from 'react';

export default function FootballPitch({ homeTeam = 'Arsenal', awayTeam = 'Man City' }) {
  return (
    <div style={{ background: '#0a1d12', borderRadius: '12px', padding: '1.25rem', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <h4 style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span>⚽</span> Tactical Pitch & Action Heatmap
        </h4>
        <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Formations: 4-3-3 vs 4-2-3-1</span>
      </div>

      {/* Football Pitch Graphic */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '220px',
        background: 'linear-gradient(to right, #14472b, #1b5e39)',
        borderRadius: '8px',
        border: '2px solid #2d8a54',
        overflow: 'hidden'
      }}>
        {/* Center Line & Circle */}
        <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: '2px', background: 'rgba(255,255,255,0.4)' }}></div>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '70px', height: '70px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.4)' }}></div>

        {/* Penalty Boxes */}
        <div style={{ position: 'absolute', top: '25%', bottom: '25%', left: 0, width: '45px', border: '2px solid rgba(255,255,255,0.4)', borderLeft: 'none' }}></div>
        <div style={{ position: 'absolute', top: '25%', bottom: '25%', right: 0, width: '45px', border: '2px solid rgba(255,255,255,0.4)', borderRight: 'none' }}></div>

        {/* Action Dots */}
        <div style={{ position: 'absolute', top: '40%', left: '68%', width: '12px', height: '12px', background: '#E50914', borderRadius: '50%', boxShadow: '0 0 10px #E50914' }}></div>
        <div style={{ position: 'absolute', top: '60%', left: '32%', width: '12px', height: '12px', background: '#3b82f6', borderRadius: '50%', boxShadow: '0 0 10px #3b82f6' }}></div>
      </div>
    </div>
  );
}
