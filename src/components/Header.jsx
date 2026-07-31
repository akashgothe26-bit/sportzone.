import React from 'react';
import { useSports } from '../context/SportsContext';
import { Search, Volume2, VolumeX, Shield, Flame } from 'lucide-react';

export default function Header() {
  const { 
    selectedSport, 
    setSelectedSport, 
    activeView, 
    setActiveView, 
    setIsSearchOpen, 
    soundEnabled, 
    setSoundEnabled 
  } = useSports();

  const sportsList = [
    { id: 'All', label: '🔥 All Sports' },
    { id: 'Cricket', label: '🏏 Cricket' },
    { id: 'Football', label: '⚽ Football' },
    { id: 'Basketball', label: '🏀 Basketball' },
    { id: 'Volleyball', label: '🏐 Volleyball' },
    { id: 'Hockey', label: '🏑 Hockey' },
    { id: 'Kabaddi', label: '🤼 Kabaddi' },
    { id: 'Formula1', label: '🏎️ Formula 1' }
  ];

  return (
    <header className="glass-panel" style={{ position: 'sticky', top: 0, zIndex: 100, borderBottom: '1px solid var(--border-subtle)' }}>
      {/* Top Main Brand Header */}
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.85rem 1.25rem' }}>
        
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveView('home')} 
          style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
        >
          <div style={{
            width: '42px',
            height: '42px',
            background: 'linear-gradient(135deg, #E50914 0%, #b80710 100%)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-glow)'
          }}>
            <Flame color="#ffffff" size={26} />
          </div>
          <div>
            <h1 style={{ fontSize: '1.6rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.02em', background: 'linear-gradient(to right, #ffffff, #cbd5e1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Sport<span style={{ color: '#E50914', WebkitTextFillColor: '#E50914' }}>Zone</span>
            </h1>
            <p style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '-2px' }}>
              Real-Time Global Sports
            </p>
          </div>
        </div>

        {/* Center Main Views Navigation */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button 
            onClick={() => setActiveView('home')}
            style={{ 
              color: activeView === 'home' ? '#E50914' : 'var(--text-secondary)',
              fontWeight: activeView === 'home' ? 800 : 600,
              fontSize: '0.95rem',
              transition: 'var(--transition-fast)'
            }}
          >
            Matches
          </button>
          <button 
            onClick={() => setActiveView('standings')}
            style={{ 
              color: activeView === 'standings' ? '#E50914' : 'var(--text-secondary)',
              fontWeight: activeView === 'standings' ? 800 : 600,
              fontSize: '0.95rem',
              transition: 'var(--transition-fast)'
            }}
          >
            Standings
          </button>
          <button 
            onClick={() => setActiveView('news')}
            style={{ 
              color: activeView === 'news' ? '#E50914' : 'var(--text-secondary)',
              fontWeight: activeView === 'news' ? 800 : 600,
              fontSize: '0.95rem',
              transition: 'var(--transition-fast)'
            }}
          >
            Sports News
          </button>
          <button 
            onClick={() => setActiveView('about')}
            style={{ 
              color: activeView === 'about' ? '#E50914' : 'var(--text-secondary)',
              fontWeight: activeView === 'about' ? 800 : 600,
              fontSize: '0.95rem',
              transition: 'var(--transition-fast)'
            }}
          >
            About
          </button>
          <button 
            onClick={() => setActiveView('contact')}
            style={{ 
              color: activeView === 'contact' ? '#E50914' : 'var(--text-secondary)',
              fontWeight: activeView === 'contact' ? 800 : 600,
              fontSize: '0.95rem',
              transition: 'var(--transition-fast)'
            }}
          >
            Contact
          </button>
        </nav>

        {/* Right Actions: Search & Sound Alert Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="btn-secondary"
            style={{ padding: '8px 14px', fontSize: '0.85rem' }}
          >
            <Search size={16} />
            <span style={{ display: 'inline' }}>Search Teams / Players</span>
          </button>

          <button 
            onClick={() => setSoundEnabled(!soundEnabled)}
            style={{
              padding: '8px',
              borderRadius: 'var(--radius-md)',
              background: soundEnabled ? 'rgba(229, 9, 20, 0.15)' : 'var(--bg-card)',
              color: soundEnabled ? '#E50914' : 'var(--text-muted)',
              border: '1px solid var(--border-subtle)'
            }}
            title={soundEnabled ? 'Live Score Sound Alerts ON' : 'Live Score Sound Alerts OFF'}
          >
            {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>
        </div>
      </div>

      {/* Sub Header: 7 Sports Selector Tabs (Strictly Cricket, Football, Basketball, Volleyball, Hockey, Kabaddi, F1) */}
      <div style={{ background: 'rgba(11, 14, 20, 0.85)', borderTop: '1px solid var(--border-subtle)', padding: '6px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {sportsList.map(sport => {
            const isSelected = selectedSport === sport.id;
            return (
              <button
                key={sport.id}
                onClick={() => setSelectedSport(sport.id)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.85rem',
                  fontWeight: isSelected ? 800 : 600,
                  whiteSpace: 'nowrap',
                  background: isSelected ? 'var(--accent-red)' : 'var(--bg-card)',
                  color: isSelected ? '#ffffff' : 'var(--text-secondary)',
                  border: isSelected ? 'none' : '1px solid var(--border-subtle)',
                  transition: 'var(--transition-fast)',
                  boxShadow: isSelected ? 'var(--shadow-glow)' : 'none'
                }}
              >
                {sport.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
