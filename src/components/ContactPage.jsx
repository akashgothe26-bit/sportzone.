import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', category: 'General Query', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container" style={{ padding: '3rem 1.25rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '8px' }}>Get in Touch with SportZone</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Have a inquiry, feature request, or sports media feedback? Our support team is here to assist 24/7.
          </p>
        </div>

        {submitted ? (
          <div style={{ background: 'var(--bg-card)', padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid #10b981', textAlign: 'center' }}>
            <CheckCircle size={56} color="#10b981" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#10b981' }}>Thank You for Reaching Out!</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
              Your message has been received. Our SportZone media team will get back to you shortly at {formData.email}.
            </p>
            <button onClick={() => setSubmitted(false)} className="btn-secondary" style={{ marginTop: '1.5rem' }}>
              Send Another Message
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            
            {/* Contact Form */}
            <form onSubmit={handleSubmit} style={{ background: 'var(--bg-card)', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '4px' }}>Your Name</label>
                <input 
                  type="text" 
                  required 
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  style={{ width: '100%', padding: '10px', background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#fff', outline: 'none' }}
                  placeholder="Enter full name"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '4px' }}>Email Address</label>
                <input 
                  type="email" 
                  required 
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  style={{ width: '100%', padding: '10px', background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#fff', outline: 'none' }}
                  placeholder="name@example.com"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '4px' }}>Inquiry Category</label>
                <select 
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value })}
                  style={{ width: '100%', padding: '10px', background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#fff', outline: 'none' }}
                >
                  <option>General Query</option>
                  <option>Live Data Feedback</option>
                  <option>Press & Media Partnerships</option>
                  <option>Bug Report</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '4px' }}>Message</label>
                <textarea 
                  rows={4} 
                  required 
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  style={{ width: '100%', padding: '10px', background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#fff', outline: 'none' }}
                  placeholder="Write your message here..."
                ></textarea>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '6px' }}>
                <Send size={16} /> Send Message
              </button>
            </form>

            {/* Direct Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', justifyContent: 'center' }}>
              <div style={{ background: 'var(--bg-card)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                <Mail color="#E50914" size={24} style={{ marginBottom: '8px' }} />
                <h4 style={{ fontWeight: 800 }}>Email Support</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>support@sportzone.com</p>
              </div>

              <div style={{ background: 'var(--bg-card)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                <Phone color="#10b981" size={24} style={{ marginBottom: '8px' }} />
                <h4 style={{ fontWeight: 800 }}>Media Line</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>+1 (800) 555-SPORT</p>
              </div>

              <div style={{ background: 'var(--bg-card)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
                <MapPin color="var(--accent-gold)" size={24} style={{ marginBottom: '8px' }} />
                <h4 style={{ fontWeight: 800 }}>Headquarters</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>SportZone Stadium Towers, London, UK</p>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
