import React from 'react';
import { useSports } from '../context/SportsContext';
import { Flame, Heart } from 'lucide-react';

export default function Footer() {
  const { setSelectedSport, setActiveView } = useSports();

  return (
    <footer style={{ background: '#07090e', borderTop: '1px solid var(--border-subtle)', padding: '3rem 0 1.5rem', marginTop: '4rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', marginBottom: '2.5rem' }}>
          
          {/* Brand Col */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <div style={{ width: '32px', height: '32px', background: '#E50914', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Flame color="#fff" size={20} />
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 900, textTransform: 'uppercase' }}>
                Sport<span style={{ color: '#E50914' }}>Zone</span>
              </h3>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Your ultimate platform for real-time live scores, ongoing matches, upcoming fixtures, team standings, player stats, and news across 7 core sports.
            </p>
          </div>

          {/* Quick Sports */}
          <div>
            <h4 style={{ fontSize: '0.9rem', color: '#E50914', textTransform: 'uppercase', marginBottom: '12px' }}>Covered Sports</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <span style={{ cursor: 'pointer' }} onClick={() => { setSelectedSport('Cricket'); setActiveView('home'); }}>🏏 Cricket</span>
              <span style={{ cursor: 'pointer' }} onClick={() => { setSelectedSport('Football'); setActiveView('home'); }}>⚽ Football</span>
              <span style={{ cursor: 'pointer' }} onClick={() => { setSelectedSport('Basketball'); setActiveView('home'); }}>🏀 Basketball</span>
              <span style={{ cursor: 'pointer' }} onClick={() => { setSelectedSport('Volleyball'); setActiveView('home'); }}>🏐 Volleyball</span>
              <span style={{ cursor: 'pointer' }} onClick={() => { setSelectedSport('Hockey'); setActiveView('home'); }}>🏑 Hockey</span>
              <span style={{ cursor: 'pointer' }} onClick={() => { setSelectedSport('Kabaddi'); setActiveView('home'); }}>🤼 Kabaddi</span>
              <span style={{ cursor: 'pointer' }} onClick={() => { setSelectedSport('Formula1'); setActiveView('home'); }}>🏎️ Formula 1</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.9rem', color: '#E50914', textTransform: 'uppercase', marginBottom: '12px' }}>Navigation</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              <span style={{ cursor: 'pointer' }} onClick={() => setActiveView('home')}>Live Scores & Fixtures</span>
              <span style={{ cursor: 'pointer' }} onClick={() => setActiveView('standings')}>League Standings</span>
              <span style={{ cursor: 'pointer' }} onClick={() => setActiveView('news')}>Sports News</span>
              <span style={{ cursor: 'pointer' }} onClick={() => setActiveView('about')}>About SportZone</span>
              <span style={{ cursor: 'pointer' }} onClick={() => setActiveView('contact')}>Contact & Support</span>
            </div>
          </div>

          {/* Live Engine Status */}
          <div>
            <h4 style={{ fontSize: '0.9rem', color: '#E50914', textTransform: 'uppercase', marginBottom: '12px' }}>Live Score Engine</h4>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Status: <span style={{ color: '#10b981', fontWeight: 700 }}>● Online (5s Auto-Poll)</span>
            </p>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '8px' }}>
              Data Sources: TheSportsDB, OpenF1, Ergast, Balldontlie NBA, Wikipedia REST API.
            </p>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--border-subtle)', textAlign: 'center', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          © 2026 SportZone Media Platform. All rights reserved. Built with precision & modern web technologies.
        </div>
      </div>
    </footer>
  );
}
