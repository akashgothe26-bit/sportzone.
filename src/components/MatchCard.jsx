import React from 'react';
import { useSports } from '../context/SportsContext';
import { MapPin, Calendar, Clock, Trophy } from 'lucide-react';

export default function MatchCard({ match }) {
  const { setActiveMatch } = useSports();

  const isLive = match.status === 'LIVE';
  const isUpcoming = match.status === 'Upcoming';

  return (
    <div
      onClick={() => setActiveMatch(match)}
      style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-md)',
        border: isLive ? '1px solid rgba(229, 9, 20, 0.4)' : '1px solid var(--border-subtle)',
        padding: '1.25rem',
        cursor: 'pointer',
        transition: 'var(--transition-fast)',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: isLive ? 'var(--shadow-glow)' : 'var(--shadow-card)'
      }}
      className="match-card-hover"
    >
      {/* Top Competition & Status Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Trophy size={13} color="var(--accent-gold)" />
          {match.competition}
        </span>

        {isLive ? (
          <span className="live-badge" style={{ fontSize: '0.68rem' }}>
            <span className="live-dot"></span> LIVE
          </span>
        ) : isUpcoming ? (
          <span className="upcoming-badge">
            UPCOMING
          </span>
        ) : (
          <span className="finished-badge">
            FT
          </span>
        )}
      </div>

      {/* Main Teams & Score Section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.25rem' }}>
        {/* Home Team */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src={match.homeBadge} alt={match.homeTeam} style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
            <span style={{ fontWeight: 700, fontSize: '1rem' }}>{match.homeTeam}</span>
          </div>
          <span style={{ fontWeight: 900, fontSize: '1.1rem', color: isLive ? '#E50914' : 'var(--text-primary)' }}>
            {match.homeScore || '-'}
          </span>
        </div>

        {/* Away Team */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src={match.awayBadge} alt={match.awayTeam} style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
            <span style={{ fontWeight: 700, fontSize: '1rem' }}>{match.awayTeam}</span>
          </div>
          <span style={{ fontWeight: 900, fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
            {match.awayScore || '-'}
          </span>
        </div>
      </div>

      {/* Bottom Time, Date & Venue Footer */}
      <div style={{ 
        display: 'flex', 
        justify: 'space-between', 
        alignItems: 'center', 
        paddingTop: '0.75rem', 
        borderTop: '1px solid var(--border-subtle)',
        fontSize: '0.75rem',
        color: 'var(--text-muted)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Clock size={12} color="#E50914" />
          <span>{match.matchTime || match.time}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <MapPin size={12} />
          <span style={{ maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {match.venue}
          </span>
        </div>
      </div>
    </div>
  );
}
