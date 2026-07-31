import React, { useState } from 'react';
import { useSports } from '../context/SportsContext';
import { searchSportsDB } from '../services/sportsApi';
import { Search, X, Shield, User } from 'lucide-react';

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, openPlayerProfile, openTeamProfile } = useSports();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState({ teams: [], players: [] });
  const [isSearching, setIsSearching] = useState(false);

  if (!isSearchOpen) return null;

  const handleSearch = async (e) => {
    const val = e.target.value;
    setQuery(val);

    if (val.trim().length >= 2) {
      setIsSearching(true);
      const res = await searchSportsDB(val);
      setResults(res);
      setIsSearching(false);
    } else {
      setResults({ teams: [], players: [] });
    }
  };

  return (
    <div className="modal-overlay" onClick={() => setIsSearchOpen(false)}>
      <div 
        className="glass-panel" 
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '650px',
          maxHeight: '80vh',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          border: '1px solid rgba(229, 9, 20, 0.4)',
          boxShadow: 'var(--shadow-card)'
        }}
      >
        {/* Search Input Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '1.25rem', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-subtle)' }}>
          <Search size={20} color="#E50914" />
          <input
            type="text"
            placeholder="Search players (e.g. Kohli, Messi), teams (e.g. Arsenal, India)..."
            value={query}
            onChange={handleSearch}
            autoFocus
            style={{
              width: '100%',
              background: 'none',
              border: 'none',
              color: '#fff',
              fontSize: '1rem',
              outline: 'none'
            }}
          />
          <button onClick={() => setIsSearchOpen(false)} style={{ color: '#fff' }}><X size={20} /></button>
        </div>

        {/* Results List */}
        <div style={{ padding: '1.25rem', overflowY: 'auto', maxHeight: '400px' }}>
          {isSearching && <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Searching global database...</p>}

          {results.teams.length > 0 && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ color: '#E50914', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '8px' }}>Teams</h4>
              {results.teams.map(team => (
                <div 
                  key={team.idTeam} 
                  onClick={() => { setIsSearchOpen(false); openTeamProfile(team.strTeam, team.strSport); }}
                  style={{ padding: '10px', background: 'var(--bg-card)', borderRadius: '6px', marginBottom: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}
                >
                  <img src={team.strTeamBadge} alt="" style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
                  <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{team.strTeam}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>{team.strSport}</span>
                </div>
              ))}
            </div>
          )}

          {results.players.length > 0 && (
            <div>
              <h4 style={{ color: '#10b981', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '8px' }}>Players</h4>
              {results.players.map(player => (
                <div 
                  key={player.idPlayer} 
                  onClick={() => { setIsSearchOpen(false); openPlayerProfile(player.strPlayer, player.strTeam, player.strSport); }}
                  style={{ padding: '10px', background: 'var(--bg-card)', borderRadius: '6px', marginBottom: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}
                >
                  <User size={18} color="#10b981" />
                  <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{player.strPlayer}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>{player.strTeam}</span>
                </div>
              ))}
            </div>
          )}

          {query.trim().length >= 2 && !isSearching && results.teams.length === 0 && results.players.length === 0 && (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No results found for "{query}". Try searching another name.</p>
          )}
        </div>
      </div>
    </div>
  );
}
