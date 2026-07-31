import React, { useState } from 'react';
import { useSports } from '../context/SportsContext';
import CricketPitch from './Visualizers/CricketPitch';
import FootballPitch from './Visualizers/FootballPitch';
import F1TrackMap from './Visualizers/F1TrackMap';
import { X, MapPin, Trophy, Clock, Share2, Award, User, Shield } from 'lucide-react';

export default function LiveMatchModal() {
  const { activeMatch, setActiveMatch, openPlayerProfile, openTeamProfile } = useSports();
  const [activeTab, setActiveTab] = useState('scorecard'); // 'scorecard' | 'visualizer' | 'lineups' | 'commentary'

  if (!activeMatch) return null;

  const sport = activeMatch.sport || 'Cricket';

  return (
    <div className="modal-overlay" onClick={() => setActiveMatch(null)}>
      <div 
        className="glass-panel" 
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '900px',
          maxHeight: '90vh',
          borderRadius: 'var(--radius-lg)',
          overflowY: 'auto',
          border: '1px solid rgba(229, 9, 20, 0.4)',
          boxShadow: 'var(--shadow-card)',
          position: 'relative'
        }}
      >
        {/* Top Sticky Header Bar */}
        <div style={{
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          padding: '1rem 1.5rem',
          background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border-subtle)',
          position: 'sticky',
          top: 0,
          zIndex: 10
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Trophy size={16} color="var(--accent-gold)" />
            <span style={{ fontWeight: 800, fontSize: '0.9rem', color: '#E50914' }}>
              {activeMatch.sport} • {activeMatch.competition}
            </span>
          </div>

          <button 
            onClick={() => setActiveMatch(null)}
            style={{
              padding: '6px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.1)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Match Header Scoreboard */}
        <div style={{ padding: '1.5rem', background: 'linear-gradient(180deg, #121722 0%, #1b2234 100%)', borderBottom: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: '1rem', textAlign: 'center' }}>
            
            {/* Home Team */}
            <div 
              onClick={() => openTeamProfile(activeMatch.homeTeam, sport)}
              style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <img src={activeMatch.homeBadge} alt={activeMatch.homeTeam} style={{ width: '64px', height: '64px', objectFit: 'contain', marginBottom: '8px' }} />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>{activeMatch.homeTeam}</h3>
              <span style={{ fontSize: '1.6rem', fontWeight: 900, color: '#E50914', marginTop: '4px' }}>
                {activeMatch.homeScore || '-'}
              </span>
            </div>

            {/* Match Status & Time */}
            <div>
              <div style={{ fontSize: '1rem', fontWeight: 900, color: 'var(--text-muted)', marginBottom: '6px' }}>VS</div>
              <span className={activeMatch.status === 'LIVE' ? 'live-badge' : 'upcoming-badge'}>
                {activeMatch.status === 'LIVE' && <span className="live-dot"></span>}
                {activeMatch.matchTime || activeMatch.status}
              </span>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                <MapPin size={12} /> {activeMatch.venue}
              </div>
            </div>

            {/* Away Team */}
            <div 
              onClick={() => openTeamProfile(activeMatch.awayTeam, sport)}
              style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <img src={activeMatch.awayBadge} alt={activeMatch.awayTeam} style={{ width: '64px', height: '64px', objectFit: 'contain', marginBottom: '8px' }} />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>{activeMatch.awayTeam}</h3>
              <span style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--text-secondary)', marginTop: '4px' }}>
                {activeMatch.awayScore || '-'}
              </span>
            </div>

          </div>
        </div>

        {/* Modal Tab Switcher */}
        <div style={{ display: 'flex', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-subtle)', padding: '0 1.5rem' }}>
          {['scorecard', 'visualizer', 'lineups', 'commentary'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '12px 18px',
                fontWeight: activeTab === tab ? 800 : 600,
                fontSize: '0.9rem',
                color: activeTab === tab ? '#E50914' : 'var(--text-muted)',
                borderBottom: activeTab === tab ? '3px solid #E50914' : '3px solid transparent',
                textTransform: 'capitalize',
                transition: 'var(--transition-fast)'
              }}
            >
              {tab === 'visualizer' ? 'Field Visualizer' : tab}
            </button>
          ))}
        </div>

        {/* Modal Tab Content */}
        <div style={{ padding: '1.5rem' }}>
          
          {/* 1. SCORECARD TAB */}
          {activeTab === 'scorecard' && (
            <div>
              {sport === 'Cricket' && (
                <div>
                  <h4 style={{ color: '#E50914', marginBottom: '1rem' }}>🏏 Detailed Innings Scorecard</h4>
                  <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
                    <thead>
                      <tr style={{ background: 'var(--bg-card)', color: 'var(--text-muted)', textAlign: 'left' }}>
                        <th style={{ padding: '8px' }}>Batter</th>
                        <th style={{ padding: '8px' }}>R</th>
                        <th style={{ padding: '8px' }}>B</th>
                        <th style={{ padding: '8px' }}>4s</th>
                        <th style={{ padding: '8px' }}>6s</th>
                        <th style={{ padding: '8px' }}>SR</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: '1px solid var(--border-subtle)', cursor: 'pointer' }} onClick={() => openPlayerProfile('Hardik Pandya', activeMatch.homeTeam, 'Cricket')}>
                        <td style={{ padding: '10px', color: '#10b981', fontWeight: 700 }}>Hardik Pandya *</td>
                        <td style={{ padding: '10px', fontWeight: 800 }}>42</td>
                        <td style={{ padding: '10px' }}>22</td>
                        <td style={{ padding: '10px' }}>3</td>
                        <td style={{ padding: '10px' }}>3</td>
                        <td style={{ padding: '10px' }}>190.9</td>
                      </tr>
                      <tr style={{ borderBottom: '1px solid var(--border-subtle)', cursor: 'pointer' }} onClick={() => openPlayerProfile('Rinku Singh', activeMatch.homeTeam, 'Cricket')}>
                        <td style={{ padding: '10px', color: '#10b981', fontWeight: 700 }}>Rinku Singh *</td>
                        <td style={{ padding: '10px', fontWeight: 800 }}>18</td>
                        <td style={{ padding: '10px' }}>9</td>
                        <td style={{ padding: '10px' }}>2</td>
                        <td style={{ padding: '10px' }}>1</td>
                        <td style={{ padding: '10px' }}>200.0</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {sport === 'Football' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ background: 'var(--bg-card)', padding: '1rem', borderRadius: '8px' }}>
                    <h5 style={{ color: '#E50914', marginBottom: '8px' }}>⚽ Match Stats</h5>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Possession: 54% - 46%</p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Shots on Target: 6 - 4</p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Corner Kicks: 5 - 3</p>
                  </div>
                  <div style={{ background: 'var(--bg-card)', padding: '1rem', borderRadius: '8px' }}>
                    <h5 style={{ color: '#10b981', marginBottom: '8px' }}>🎯 Goal Scorers</h5>
                    <p style={{ fontSize: '0.85rem' }}>B. Saka (34')</p>
                    <p style={{ fontSize: '0.85rem' }}>K. De Bruyne (58')</p>
                    <p style={{ fontSize: '0.85rem' }}>G. Martinelli (72')</p>
                  </div>
                </div>
              )}

              {sport !== 'Cricket' && sport !== 'Football' && (
                <div style={{ background: 'var(--bg-card)', padding: '1.25rem', borderRadius: '8px', textAlign: 'center' }}>
                  <h4 style={{ color: '#E50914', marginBottom: '8px' }}>📊 Live Period & Game Breakdown</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    Current Leader: {activeMatch.homeTeam} ({activeMatch.homeScore}) vs {activeMatch.awayTeam} ({activeMatch.awayScore})
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 2. VISUALIZER TAB */}
          {activeTab === 'visualizer' && (
            <div>
              {sport === 'Cricket' && <CricketPitch homeTeam={activeMatch.homeTeam} awayTeam={activeMatch.awayTeam} />}
              {sport === 'Football' && <FootballPitch homeTeam={activeMatch.homeTeam} awayTeam={activeMatch.awayTeam} />}
              {sport === 'Formula1' && <F1TrackMap grandPrix={activeMatch.competition} />}
              {sport !== 'Cricket' && sport !== 'Football' && sport !== 'Formula1' && (
                <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: '8px', textAlign: 'center' }}>
                  <h4>🏟️ Live Court & Arena Tracking</h4>
                  <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>Real-time 2D positioning active for {activeMatch.competition}</p>
                </div>
              )}
            </div>
          )}

          {/* 3. LINEUPS TAB */}
          {activeTab === 'lineups' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div style={{ background: 'var(--bg-card)', padding: '1rem', borderRadius: '8px' }}>
                <h4 style={{ color: '#E50914', marginBottom: '10px' }}>{activeMatch.homeTeam} XI</h4>
                {['Captain / Key Player', 'Vice Captain', 'Opening Striker', 'Lead Defender', 'Goalkeeper / Keeper'].map((role, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => openPlayerProfile(`${activeMatch.homeTeam} Star ${idx + 1}`, activeMatch.homeTeam, sport)}
                    style={{ padding: '6px 0', borderBottom: '1px solid var(--border-subtle)', cursor: 'pointer', fontSize: '0.85rem', display: 'flex', justifyContent: 'space-between' }}
                  >
                    <span>Player #{idx + 1}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{role}</span>
                  </div>
                ))}
              </div>

              <div style={{ background: 'var(--bg-card)', padding: '1rem', borderRadius: '8px' }}>
                <h4 style={{ color: 'var(--text-secondary)', marginBottom: '10px' }}>{activeMatch.awayTeam} XI</h4>
                {['Star Forward', 'Playmaker', 'Defender', 'Midfielder', 'Keeper'].map((role, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => openPlayerProfile(`${activeMatch.awayTeam} Star ${idx + 1}`, activeMatch.awayTeam, sport)}
                    style={{ padding: '6px 0', borderBottom: '1px solid var(--border-subtle)', cursor: 'pointer', fontSize: '0.85rem', display: 'flex', justifyContent: 'space-between' }}
                  >
                    <span>Player #{idx + 1}</span>
                    <span style={{ color: 'var(--text-muted)' }}>{role}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. COMMENTARY TAB */}
          {activeTab === 'commentary' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ background: 'var(--bg-card)', padding: '10px 14px', borderRadius: '8px', borderLeft: '4px solid #E50914' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#E50914' }}>LIVE COMMENTARY</span>
                <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>
                  What a shot! High into the stands for a massive hit. The crowd is roaring!
                </p>
              </div>
              <div style={{ background: 'var(--bg-card)', padding: '10px 14px', borderRadius: '8px', borderLeft: '4px solid #10b981' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#10b981' }}>2 MINS AGO</span>
                <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>
                  Brilliant tactical play. Defensive wall holds firm under intense pressure.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
