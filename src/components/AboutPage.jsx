import React from 'react';
import { Flame, ShieldCheck, Zap, Globe, Cpu } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container" style={{ padding: '3rem 1.25rem' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            width: '60px',
            height: '60px',
            background: 'linear-gradient(135deg, #E50914 0%, #b80710 100%)',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.25rem',
            boxShadow: 'var(--shadow-glow)'
          }}>
            <Flame color="#ffffff" size={36} />
          </div>
          <h2 style={{ fontSize: '2.4rem', fontWeight: 900, textTransform: 'uppercase' }}>
            About <span style={{ color: '#E50914' }}>SportZone</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '8px', maxWidth: '650px', margin: '8px auto 0' }}>
            The Next-Generation Broadcast & Live Sports Score Platform. Delivering real-time scores, detailed scorecards, statistics, standings, and breaking news.
          </p>
        </div>

        {/* 7 Sports Highlight */}
        <div style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)', marginBottom: '2rem' }}>
          <h3 style={{ color: '#E50914', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Globe size={22} /> Exclusive 7 Sports Coverage
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
            SportZone is dedicated exclusively to delivering world-class, uncompromised real-time coverage for 7 iconic sports:
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            {['🏏 Cricket (IPL & ICC World Cups)', '⚽ Football (Premier League & UCL)', '🏀 Basketball (NBA & FIBA)', '🏐 Volleyball (Nations League)', '🏑 Hockey (FIH Pro League)', '🤼 Kabaddi (Pro Kabaddi League)', '🏎️ Formula 1 (Grand Prix Telemetry)'].map((sport, i) => (
              <div key={i} style={{ background: 'var(--bg-secondary)', padding: '12px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 700, border: '1px solid var(--border-subtle)' }}>
                {sport}
              </div>
            ))}
          </div>
        </div>

        {/* Technical Architecture & Free Data Sources */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ background: 'var(--bg-card)', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
            <Zap color="#E50914" size={28} style={{ marginBottom: '10px' }} />
            <h4 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Ultra-Fast 5s Auto-Polling</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.5 }}>
              Engineered with custom state management and auto-polling timers for 5-second score updates, Web Audio sound FX alerts, and dynamic pitch visualizers.
            </p>
          </div>

          <div style={{ background: 'var(--bg-card)', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)' }}>
            <Cpu color="#10b981" size={28} style={{ marginBottom: '10px' }} />
            <h4 style={{ fontSize: '1.2rem', fontWeight: 800 }}>100% Real Free Public APIs</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.5 }}>
              Powered by TheSportsDB API, OpenF1 & Ergast F1 API, Balldontlie NBA API, Wikipedia REST API, and Live Sports RSS feeds without mock data.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
