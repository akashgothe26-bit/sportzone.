import React, { useState } from 'react';
import { SportsProvider, useSports } from './context/SportsContext';
import Header from './components/Header';
import LiveTicker from './components/LiveTicker';
import HeroSection from './components/HeroSection';
import MatchCard from './components/MatchCard';
import LiveMatchModal from './components/LiveMatchModal';
import TeamProfileModal from './components/TeamProfileModal';
import PlayerProfileModal from './components/PlayerProfileModal';
import StandingsView from './components/StandingsView';
import NewsView from './components/NewsView';
import SearchModal from './components/SearchModal';
import ContactPage from './components/ContactPage';
import AboutPage from './components/AboutPage';
import Footer from './components/Footer';
import { Play, Calendar, CheckCircle2, Trophy, Flame } from 'lucide-react';

function MainContent() {
  const { 
    selectedSport, 
    activeView, 
    liveMatches, 
    upcomingMatches, 
    recentResults, 
    isLoading 
  } = useSports();

  const [matchFilterTab, setMatchFilterTab] = useState('live'); // 'live' | 'upcoming' | 'results'

  if (activeView === 'standings') return <StandingsView />;
  if (activeView === 'news') return <NewsView />;
  if (activeView === 'about') return <AboutPage />;
  if (activeView === 'contact') return <ContactPage />;

  return (
    <main>
      {/* Hero Broadcast Spotlight */}
      <HeroSection />

      {/* Main Matches Container */}
      <div className="container" style={{ padding: '2.5rem 1.25rem' }}>
        
        {/* Match View Filter Tabs */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={() => setMatchFilterTab('live')}
              className="btn-secondary"
              style={{
                background: matchFilterTab === 'live' ? '#E50914' : 'var(--bg-card)',
                color: matchFilterTab === 'live' ? '#fff' : 'var(--text-secondary)',
                border: matchFilterTab === 'live' ? 'none' : '1px solid var(--border-subtle)',
                fontWeight: 800
              }}
            >
              <Play size={16} fill={matchFilterTab === 'live' ? '#fff' : 'none'} />
              Live Matches ({liveMatches.length})
            </button>

            <button
              onClick={() => setMatchFilterTab('upcoming')}
              className="btn-secondary"
              style={{
                background: matchFilterTab === 'upcoming' ? '#E50914' : 'var(--bg-card)',
                color: matchFilterTab === 'upcoming' ? '#fff' : 'var(--text-secondary)',
                border: matchFilterTab === 'upcoming' ? 'none' : '1px solid var(--border-subtle)',
                fontWeight: 800
              }}
            >
              <Calendar size={16} />
              Upcoming Fixtures
            </button>

            <button
              onClick={() => setMatchFilterTab('results')}
              className="btn-secondary"
              style={{
                background: matchFilterTab === 'results' ? '#E50914' : 'var(--bg-card)',
                color: matchFilterTab === 'results' ? '#fff' : 'var(--text-secondary)',
                border: matchFilterTab === 'results' ? 'none' : '1px solid var(--border-subtle)',
                fontWeight: 800
              }}
            >
              <CheckCircle2 size={16} />
              Recent Results
            </button>
          </div>

          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Showing {selectedSport === 'All' ? 'All 7 Sports' : selectedSport}
          </span>
        </div>

        {/* Loading Indicator */}
        {isLoading && (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            <div style={{ display: 'inline-block', width: '32px', height: '32px', border: '3px solid rgba(229,9,20,0.3)', borderTopColor: '#E50914', borderRadius: '50%', animation: 'liveDotPulse 1s infinite' }}></div>
            <p style={{ marginTop: '12px', fontSize: '0.9rem' }}>Fetching live sports network data...</p>
          </div>
        )}

        {/* Matches Grid */}
        {!isLoading && (
          <div>
            {matchFilterTab === 'live' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
                {liveMatches.map(match => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </div>
            )}

            {matchFilterTab === 'upcoming' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
                {upcomingMatches.length > 0 ? (
                  upcomingMatches.map(match => <MatchCard key={match.id} match={match} />)
                ) : (
                  <p style={{ color: 'var(--text-muted)' }}>No upcoming matches scheduled for this sport.</p>
                )}
              </div>
            )}

            {matchFilterTab === 'results' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
                {recentResults.length > 0 ? (
                  recentResults.map(match => <MatchCard key={match.id} match={match} />)
                ) : (
                  <p style={{ color: 'var(--text-muted)' }}>No recent match results found.</p>
                )}
              </div>
            )}
          </div>
        )}

      </div>
    </main>
  );
}

export default function App() {
  return (
    <SportsProvider>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header />
        <LiveTicker />
        <div style={{ flex: 1 }}>
          <MainContent />
        </div>
        <LiveMatchModal />
        <TeamProfileModal />
        <PlayerProfileModal />
        <SearchModal />
        <Footer />
      </div>
    </SportsProvider>
  );
}
