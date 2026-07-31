import React from 'react';
import { useSports } from '../context/SportsContext';
import { Play, TrendingUp, MapPin, Trophy, ChevronRight } from 'lucide-react';

export default function HeroSection() {
  const { liveMatches, setActiveMatch } = useSports();
  const featuredMatch = liveMatches[0] || {
    sport: 'Cricket',
    competition: 'ICC T20 World Cup 2026',
    homeTeam: 'India',
    awayTeam: 'Australia',
    homeScore: '186/4 (18.2 ov)',
    awayScore: '182/8 (20.0 ov)',
    homeBadge: 'https://www.thesportsdb.com/images/media/team/badge/1k85ly1546855132.png',
    awayBadge: 'https://www.thesportsdb.com/images/media/team/badge/5u907x1546855191.png',
    status: 'LIVE',
    matchTime: '2nd Innings • IND need 5 runs off 10 balls',
    venue: 'Eden Gardens, Kolkata'
  };

  return (
    <section style={{ 
      position: 'relative', 
      padding: '2.5rem 0', 
      background: 'linear-gradient(180deg, rgba(11, 14, 20, 0.95) 0%, rgba(18, 23, 34, 0.95) 100%)',
      borderBottom: '1px solid var(--border-subtle)',
      overflow: 'hidden'
    }}>
      {/* Background Subtle Stadium Glow Overlay */}
      <div style={{
        position: 'absolute',
        top: '-20%',
        right: '10%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(229, 9, 20, 0.15) 0%, rgba(11, 14, 20, 0) 70%)',
        pointerEvents: 'none'
      }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
          
          {/* Spotlight Hero Card */}
          <div style={{
            background: 'var(--bg-glass-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid rgba(229, 9, 20, 0.3)',
            padding: '2rem',
            boxShadow: 'var(--shadow-card)',
            backdropFilter: 'blur(16px)'
          }}>
            {/* Top Match Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="live-badge">
                  <span className="live-dot"></span> MATCH SPOTLIGHT
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                  <Trophy size={14} style={{ display: 'inline', marginRight: '4px', color: 'var(--accent-gold)' }} />
                  {featuredMatch.competition}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <MapPin size={14} color="#E50914" />
                <span>{featuredMatch.venue}</span>
              </div>
            </div>

            {/* Main Broadcast Score Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
              
              {/* Home Team */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <img 
                  src={featuredMatch.homeBadge} 
                  alt={featuredMatch.homeTeam} 
                  style={{ width: '80px', height: '80px', objectFit: 'contain', filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.5))', marginBottom: '10px' }} 
                />
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{featuredMatch.homeTeam}</h3>
                <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#E50914', marginTop: '6px' }}>{featuredMatch.homeScore}</span>
              </div>

              {/* Center Vs / Status */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 900, color: 'var(--text-muted)', marginBottom: '8px' }}>VS</div>
                <div style={{ 
                  background: 'rgba(229, 9, 20, 0.15)', 
                  color: '#E50914', 
                  fontSize: '0.85rem', 
                  fontWeight: 800, 
                  padding: '4px 14px', 
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid rgba(229, 9, 20, 0.3)'
                }}>
                  {featuredMatch.matchTime}
                </div>
              </div>

              {/* Away Team */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <img 
                  src={featuredMatch.awayBadge} 
                  alt={featuredMatch.awayTeam} 
                  style={{ width: '80px', height: '80px', objectFit: 'contain', filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.5))', marginBottom: '10px' }} 
                />
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>{featuredMatch.awayTeam}</h3>
                <span style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--text-secondary)', marginTop: '6px' }}>{featuredMatch.awayScore}</span>
              </div>
            </div>

            {/* Win Probability Momentum Bar */}
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700, marginBottom: '6px' }}>
                <span style={{ color: '#E50914' }}>{featuredMatch.homeTeam} Win Probability 68%</span>
                <span style={{ color: 'var(--text-muted)' }}>{featuredMatch.awayTeam} Win Probability 32%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'var(--bg-card)', borderRadius: '4px', overflow: 'hidden', display: 'flex' }}>
                <div style={{ width: '68%', height: '100%', background: '#E50914', borderRadius: '4px 0 0 4px' }}></div>
                <div style={{ width: '32%', height: '100%', background: '#64748b' }}></div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
              <button 
                onClick={() => setActiveMatch(featuredMatch)} 
                className="btn-primary" 
                style={{ padding: '12px 28px', fontSize: '1rem' }}
              >
                <Play size={18} fill="#ffffff" /> Open Live Scorecard & Commentary
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
