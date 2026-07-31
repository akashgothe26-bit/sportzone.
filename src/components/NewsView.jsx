import React from 'react';
import { useSports } from '../context/SportsContext';
import { Newspaper, Calendar, User, ExternalLink, X } from 'lucide-react';

export default function NewsView() {
  const { newsList, activeArticle, setActiveArticle, selectedSport } = useSports();

  return (
    <div className="container" style={{ padding: '2rem 1.25rem' }}>
      <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Newspaper size={28} color="#E50914" />
        <div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 900 }}>Latest Sports News & Breaking Headlines</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Real-time coverage from ESPN, BBC Sport, and Cricbuzz for {selectedSport === 'All' ? 'all 7 sports' : selectedSport}.
          </p>
        </div>
      </div>

      {/* News Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {newsList.map(article => (
          <div
            key={article.id}
            onClick={() => setActiveArticle(article)}
            style={{
              background: 'var(--bg-card)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-subtle)',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'var(--transition-fast)',
              display: 'flex',
              flexDirection: 'column'
            }}
            className="match-card-hover"
          >
            <img 
              src={article.thumbnail} 
              alt={article.title}
              style={{ width: '100%', height: '180px', objectFit: 'cover' }} 
            />

            <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
              <div>
                <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#E50914', textTransform: 'uppercase' }}>
                  {article.sport}
                </span>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, marginTop: '6px', lineHeight: 1.3 }}>
                  {article.title}
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.4 }}>
                  {article.description}
                </p>
              </div>

              <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span><User size={12} style={{ display: 'inline', marginRight: '4px' }} /> {article.author}</span>
                <span><Calendar size={12} style={{ display: 'inline', marginRight: '4px' }} /> {new Date(article.pubDate).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div className="modal-overlay" onClick={() => setActiveArticle(null)}>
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
              position: 'relative',
              padding: '1.75rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span className="live-badge" style={{ background: '#E50914' }}>{activeArticle.sport}</span>
              <button onClick={() => setActiveArticle(null)} style={{ padding: '6px', color: '#fff' }}><X size={20} /></button>
            </div>

            <h2 style={{ fontSize: '1.6rem', fontWeight: 900, marginBottom: '10px' }}>{activeArticle.title}</h2>
            
            <div style={{ display: 'flex', gap: '14px', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              <span>By {activeArticle.author}</span>
              <span>•</span>
              <span>{activeArticle.pubDate}</span>
            </div>

            <img src={activeArticle.thumbnail} alt="" style={{ width: '100%', borderRadius: '8px', marginBottom: '1.25rem' }} />

            <div style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.7 }} 
                 dangerouslySetInnerHTML={{ __html: activeArticle.content || activeArticle.description }} />

            <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
              <a href={activeArticle.link} target="_blank" rel="noreferrer" className="btn-primary" style={{ fontSize: '0.85rem' }}>
                Read Full Story on Original Publisher <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
