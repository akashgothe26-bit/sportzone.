import React from 'react';
import { useSports } from '../context/SportsContext';
import { X, Shield, MapPin, Trophy, Users, UserCheck } from 'lucide-react';

export default function TeamProfileModal() {
  const { activeTeam, setActiveTeam, openPlayerProfile } = useSports();

  if (!activeTeam) return null;

  return (
    <div className="modal-overlay" onClick={() => setActiveTeam(null)}>
      <div 
        className="glass-panel" 
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '800px',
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
            🛡️ Official Team Profile
          </span>

          <button 
            onClick={() => setActiveTeam(null)}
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

        {/* Team Banner Header */}
        <div style={{ padding: '1.5rem', background: 'linear-gradient(180deg, #121722 0%, #1b2234 100%)', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <img 
            src={activeTeam.badge || `https://ui-avatars.com/api/?name=${encodeURIComponent(activeTeam.name)}&size=300&background=1b2234&color=fff`} 
            alt={activeTeam.name}
            style={{
              width: '90px',
              height: '90px',
              objectFit: 'contain'
            }}
          />

          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 900 }}>{activeTeam.name}</h2>
            <div style={{ display: 'flex', gap: '12px', marginTop: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <span><UserCheck size={14} style={{ display: 'inline', marginRight: '4px' }} /> Coach: {activeTeam.coach || 'Head Manager'}</span>
              <span><MapPin size={14} style={{ display: 'inline', marginRight: '4px' }} /> {activeTeam.stadium || 'Home Arena'}</span>
              <span><Trophy size={14} color="var(--accent-gold)" style={{ display: 'inline', marginRight: '4px' }} /> {activeTeam.ranking || 'World Rank #2'}</span>
            </div>
          </div>
        </div>

        {/* Squad List & Team Stats */}
        <div style={{ padding: '1.5rem' }}>
          <h4 style={{ color: '#E50914', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Users size={18} /> Official Squad Roster
          </h4>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' }}>
            {(activeTeam.squad || []).map((player, idx) => (
              <div 
                key={idx}
                onClick={() => openPlayerProfile(player.strPlayer || `Player ${idx + 1}`, activeTeam.name, activeTeam.sport)}
                style={{
                  background: 'var(--bg-card)',
                  padding: '12px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-subtle)',
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
                className="match-card-hover"
              >
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#242d42', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: '#E50914' }}>
                  #{idx + 1}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{player.strPlayer || `Squad Member ${idx + 1}`}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{player.strPosition || 'First Team Player'}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
