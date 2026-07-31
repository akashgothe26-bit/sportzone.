import React from 'react';

export default function CricketPitch({ homeTeam = 'IND', awayTeam = 'AUS' }) {
  return (
    <div style={{ background: '#0b1610', borderRadius: '12px', padding: '1.25rem', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h4 style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span>🏟️</span> Dynamic Pitch & Wagon Wheel
        </h4>
        <span style={{ fontSize: '0.8rem', background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', padding: '2px 8px', borderRadius: '4px' }}>
          Live Field Tracking
        </span>
      </div>

      {/* Oval Cricket Field Graphic */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '240px',
        background: 'radial-gradient(circle, #1a4d2e 0%, #0d2b1a 100%)',
        borderRadius: '50%',
        border: '3px solid #2d7a4d',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        {/* Boundary 30-yard Circle */}
        <div style={{
          position: 'absolute',
          width: '140px',
          height: '140px',
          borderRadius: '50%',
          border: '1px dashed rgba(255, 255, 255, 0.25)'
        }}></div>

        {/* Pitch Rectangle */}
        <div style={{
          width: '28px',
          height: '80px',
          background: '#8b5cf6',
          borderRadius: '2px',
          border: '1px solid #c4b5fd',
          position: 'relative',
          boxShadow: '0 0 12px rgba(139, 92, 246, 0.4)'
        }}>
          {/* Stumps */}
          <div style={{ position: 'absolute', top: '2px', left: '6px', right: '6px', height: '2px', background: '#fff' }}></div>
          <div style={{ position: 'absolute', bottom: '2px', left: '6px', right: '6px', height: '2px', background: '#fff' }}></div>
        </div>

        {/* Wagon Wheel Shot Vector Lines */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
          {/* 6 Shot */}
          <line x1="50%" y1="50%" x2="20%" y2="25%" stroke="#E50914" strokeWidth="2.5" strokeDasharray="4" />
          {/* 4 Shot */}
          <line x1="50%" y1="50%" x2="80%" y2="35%" stroke="#f59e0b" strokeWidth="2" />
          {/* Single */}
          <line x1="50%" y1="50%" x2="35%" y2="80%" stroke="#10b981" strokeWidth="1.5" />
        </svg>

        {/* Floating Shot Labels */}
        <span style={{ position: 'absolute', top: '15%', left: '18%', background: '#E50914', color: '#fff', fontSize: '0.7rem', fontWeight: 800, padding: '2px 6px', borderRadius: '4px' }}>
          SIX (94m)
        </span>
        <span style={{ position: 'absolute', top: '28%', right: '15%', background: '#f59e0b', color: '#000', fontSize: '0.7rem', fontWeight: 800, padding: '2px 6px', borderRadius: '4px' }}>
          FOUR
        </span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '1rem', fontSize: '0.8rem', color: '#94a3b8' }}>
        <span>🔴 Off Side: 54% Shots</span>
        <span>🟢 Leg Side: 46% Shots</span>
      </div>
    </div>
  );
}
