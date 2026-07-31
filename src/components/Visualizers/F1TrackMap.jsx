import React from 'react';

export default function F1TrackMap({ trackName = 'Monza Circuit', grandPrix = 'Italian Grand Prix' }) {
  return (
    <div style={{ background: '#181214', borderRadius: '12px', padding: '1.25rem', border: '1px solid rgba(229, 9, 20, 0.25)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <h4 style={{ color: '#E50914', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span>🏎️</span> {grandPrix} Track Telemetry
        </h4>
        <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Sector 1 - 2 - 3 Status</span>
      </div>

      <div style={{
        position: 'relative',
        width: '100%',
        height: '200px',
        background: '#0d0a0b',
        borderRadius: '8px',
        border: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {/* Track Outline SVG */}
        <svg viewBox="0 0 400 200" style={{ width: '85%', height: '85%' }}>
          <path d="M 50 150 L 150 150 C 220 150, 260 100, 320 100 C 370 100, 370 30, 300 30 L 120 30 C 60 30, 30 90, 50 150 Z" 
                fill="none" stroke="#E50914" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          {/* Driver Telemetry Dots */}
          <circle cx="150" cy="150" r="7" fill="#f59e0b" />
          <circle cx="320" cy="100" r="7" fill="#3b82f6" />
          <circle cx="200" cy="30" r="7" fill="#10b981" />
        </svg>

        <div style={{ position: 'absolute', bottom: '10px', left: '15px', fontSize: '0.75rem', color: '#94a3b8' }}>
          <span>🟡 VER #1</span> | <span style={{ marginLeft: '8px' }}>🔵 NOR +1.4s</span> | <span style={{ marginLeft: '8px' }}>🟢 LEC +3.1s</span>
        </div>
      </div>
    </div>
  );
}
