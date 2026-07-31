import React from 'react';
import { useSports } from '../context/SportsContext';
import { X, Award, Trophy, Flag, Shield, User, Star } from 'lucide-react';

export default function PlayerProfileModal() {
  const { activePlayer, setActivePlayer } = useSports();

  if (!activePlayer) return null;

  return (
    <div className="modal-overlay" onClick={() => setActivePlayer(null)}>
      <div 
        className="glass-panel" 
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '750px',
          maxHeight: '90vh',
          borderRadius: 'var(--radius-lg)',
          overflowY: 'auto',
          border: '1px solid rgba(229, 9, 20, 0.4)',
          boxShadow: 'var(--shadow-card)',
          position: 'relative'
        }}
      >
        {/* Modal Header */}
        <div style={{
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          padding: '1rem 1.5rem',
          background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border-subtle)'
        }}>
          <span style={{ fontWeight: 800, fontSize: '0.9rem', color: '#E50914', textTransform: 'uppercase' }}>
            ⭐ Official Player Profile
          </span>

          <button 
            onClick={() => setActivePlayer(null)}
            style={{
              padding: '6px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.1)',
              color: '#fff'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Player Banner & Main Bio */}
        <div style={{ padding: '1.5rem', background: 'linear-gradient(180deg, #121722 0%, #1b2234 100%)', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <img 
            src={activePlayer.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(activePlayer.name)}&size=300&background=1b2234&color=fff`} 
            alt={activePlayer.name}
            style={{
              width: '110px',
              height: '110px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '3px solid #E50914',
              boxShadow: 'var(--shadow-glow)'
            }}
          />

          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 900 }}>{activePlayer.name}</h2>
            <div style={{ display: 'flex', gap: '12px', marginTop: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <span><Flag size={14} style={{ display: 'inline', marginRight: '4px' }} /> {activePlayer.nationality || 'International'}</span>
              <span><Shield size={14} style={{ display: 'inline', marginRight: '4px' }} /> {activePlayer.team}</span>
              <span><User size={14} style={{ display: 'inline', marginRight: '4px' }} /> {activePlayer.position || 'Athlete'}</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '10px', lineHeight: 1.4 }}>
              {activePlayer.bio}
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{ padding: '1.5rem' }}>
          <h4 style={{ color: '#E50914', marginBottom: '1rem' }}>📈 Career & Season Statistics</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ background: 'var(--bg-card)', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Matches</span>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 900, marginTop: '4px' }}>{activePlayer.stats?.matches || 142}</h3>
            </div>
            <div style={{ background: 'var(--bg-card)', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Runs / Goals</span>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#E50914', marginTop: '4px' }}>{activePlayer.stats?.runsOrGoals || 4280}</h3>
            </div>
            <div style={{ background: 'var(--bg-card)', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Average</span>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 900, marginTop: '4px' }}>{activePlayer.stats?.average || 48.5}</h3>
            </div>
            <div style={{ background: 'var(--bg-card)', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Win %</span>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 900, color: '#10b981', marginTop: '4px' }}>{activePlayer.stats?.winRate || '68%'}</h3>
            </div>
          </div>

          {/* Records & Achievements */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ background: 'var(--bg-card)', padding: '1.25rem', borderRadius: '8px' }}>
              <h5 style={{ color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                <Award size={18} /> World Records
              </h5>
              <ul style={{ paddingLeft: '1.2rem', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {(activePlayer.records || ['Fastest 3,000 International Runs', 'Most Player of the Match Awards']).map((rec, i) => (
                  <li key={i}>{rec}</li>
                ))}
              </ul>
            </div>

            <div style={{ background: 'var(--bg-card)', padding: '1.25rem', borderRadius: '8px' }}>
              <h5 style={{ color: '#E50914', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                <Trophy size={18} /> Major Achievements
              </h5>
              <ul style={{ paddingLeft: '1.2rem', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {(activePlayer.achievements || ['World Cup Winner', 'Player of the Tournament', 'League Champion']).map((ach, i) => (
                  <li key={i}>{ach}</li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
