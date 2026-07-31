import React from 'react';
import { useSports } from '../context/SportsContext';
import { Trophy, Shield } from 'lucide-react';

export default function StandingsView() {
  const { standings, f1Data, openTeamProfile, selectedSport } = useSports();

  return (
    <div className="container" style={{ padding: '2rem 1.25rem' }}>
      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Trophy size={28} color="var(--accent-gold)" />
        <div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 900 }}>Official Tournament Standings & Rankings</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Real-time league points tables, driver standings, and team rankings for {selectedSport === 'All' ? 'all 7 sports' : selectedSport}.
          </p>
        </div>
      </div>

      {/* Formula 1 Driver Standings */}
      {(selectedSport === 'All' || selectedSport === 'Formula1') && f1Data.drivers.length > 0 && (
        <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', marginBottom: '2rem', border: '1px solid rgba(229, 9, 20, 0.3)' }}>
          <h3 style={{ color: '#E50914', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            🏎️ Formula 1 World Drivers Championship
          </h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)', textAlign: 'left' }}>
                  <th style={{ padding: '10px' }}>Pos</th>
                  <th style={{ padding: '10px' }}>Driver</th>
                  <th style={{ padding: '10px' }}>Constructor</th>
                  <th style={{ padding: '10px' }}>Wins</th>
                  <th style={{ padding: '10px' }}>Points</th>
                </tr>
              </thead>
              <tbody>
                {f1Data.drivers.slice(0, 10).map((d, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '10px', fontWeight: 800, color: idx === 0 ? 'var(--accent-gold)' : '#fff' }}>#{d.position}</td>
                    <td style={{ padding: '10px', fontWeight: 700 }}>{d.Driver?.givenName} {d.Driver?.familyName}</td>
                    <td style={{ padding: '10px', color: 'var(--text-muted)' }}>{d.Constructors[0]?.name}</td>
                    <td style={{ padding: '10px' }}>{d.wins}</td>
                    <td style={{ padding: '10px', fontWeight: 900, color: '#E50914' }}>{d.points} PTS</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Other League Tables */}
      {Object.entries(standings).map(([leagueName, table]) => (
        <div key={leagueName} style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', marginBottom: '2rem', border: '1px solid var(--border-subtle)' }}>
          <h3 style={{ color: '#E50914', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            🏆 {leagueName}
          </h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)', textAlign: 'left' }}>
                  <th style={{ padding: '10px' }}>Pos</th>
                  <th style={{ padding: '10px' }}>Team</th>
                  <th style={{ padding: '10px' }}>P</th>
                  <th style={{ padding: '10px' }}>W</th>
                  <th style={{ padding: '10px' }}>D / L</th>
                  <th style={{ padding: '10px' }}>Points / NRR</th>
                </tr>
              </thead>
              <tbody>
                {table.slice(0, 10).map((row, idx) => (
                  <tr 
                    key={idx} 
                    style={{ borderBottom: '1px solid var(--border-subtle)', cursor: 'pointer' }}
                    onClick={() => openTeamProfile(row.strTeam || row.strTeamBadge, 'General')}
                  >
                    <td style={{ padding: '10px', fontWeight: 800 }}>#{row.intRank || idx + 1}</td>
                    <td style={{ padding: '10px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <img src={row.strBadge || row.strTeamBadge} alt="" style={{ width: '20px', height: '20px', objectFit: 'contain' }} />
                      <span>{row.strTeam}</span>
                    </td>
                    <td style={{ padding: '10px' }}>{row.intPlayed || row.intPlayed}</td>
                    <td style={{ padding: '10px', color: '#10b981' }}>{row.intWin}</td>
                    <td style={{ padding: '10px' }}>{row.intLoss || '0'}</td>
                    <td style={{ padding: '10px', fontWeight: 900, color: '#E50914' }}>{row.intPoints || row.intTotal} PTS</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
