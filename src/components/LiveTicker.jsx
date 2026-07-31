import React from 'react';
import { useSports } from '../context/SportsContext';

export default function LiveTicker() {
  const { liveMatches, setActiveMatch } = useSports();

  if (liveMatches.length === 0) return null;

  return (
    <div style={{ background: '#0e121a', borderBottom: '1px solid var(--border-subtle)', padding: '8px 0' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        
        {/* Ticker Label */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap', paddingRight: '8px', borderRight: '1px solid var(--border-subtle)' }}>
          <span className="live-badge" style={{ fontSize: '0.7rem', padding: '2px 6px' }}>
            <span className="live-dot"></span> LIVE NOW
          </span>
        </div>

        {/* Horizontal Ticker Matches Stream */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', overflowX: 'auto', scrollbarWidth: 'none', padding: '4px 0' }}>
          {liveMatches.map(match => (
            <div
              key={match.id}
              onClick={() => setActiveMatch(match)}
              style={{
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-md)',
                padding: '8px 14px',
                minWidth: '250px',
                border: '1px solid var(--border-subtle)',
                cursor: 'pointer',
                transition: 'var(--transition-fast)',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px'
              }}
              className="ticker-card"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                <span style={{ fontWeight: 700, color: 'var(--accent-red)' }}>{match.sport} • {match.competition}</span>
                <span style={{ fontSize: '0.68rem', background: 'rgba(229, 9, 20, 0.15)', color: '#E50914', padding: '1px 6px', borderRadius: '4px', fontWeight: 800 }}>
                  {match.matchTime}
                </span>
              </div>

              {/* Team Scores Row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 700, fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <img src={match.homeBadge} alt={match.homeTeam} style={{ width: '18px', height: '18px', objectFit: 'contain' }} />
                  <span>{match.homeTeam}</span>
                </div>
                <span style={{ color: '#E50914', fontSize: '0.95rem', fontWeight: 900 }}>{match.homeScore}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 700, fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <img src={match.awayBadge} alt={match.awayTeam} style={{ width: '18px', height: '18px', objectFit: 'contain' }} />
                  <span>{match.awayTeam}</span>
                </div>
                <span style={{ color: 'var(--text-secondary)' }}>{match.awayScore}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
