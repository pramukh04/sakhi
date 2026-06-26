import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Car, ShieldAlert, Sparkles, CheckCircle2, MapPin } from 'lucide-react';
import './index.css';

// Lazy load components (we will create these next)
import MarketDashboard from './components/MarketDashboard';
import DriverHub from './components/DriverHub';

function Navigation({ onSosClick }) {
  const location = useLocation();
  const path = location.pathname;

  return (
    <nav className="glass-card flex-between" style={{ margin: '24px', position: 'sticky', top: '24px', zIndex: 100 }}>
      <div className="flex-center" style={{ gap: '12px' }}>
        <div style={{ background: 'var(--brand-gradient)', padding: '8px', borderRadius: '12px', display: 'flex' }}>
          <Sparkles color="white" size={24} />
        </div>
        <span style={{ fontSize: '24px', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
          Sakhi<span className="text-gradient">Hub</span>
        </span>
      </div>
      
      <div className="flex-center" style={{ gap: '16px' }}>
        <Link 
          to="/" 
          className={`nav-link ${path === '/' ? 'active' : ''}`}
          style={{ 
            textDecoration: 'none', 
            color: path === '/' ? 'white' : 'var(--text-secondary)',
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '8px 16px', borderRadius: '8px',
            background: path === '/' ? 'var(--bg-glass-light)' : 'transparent',
            fontWeight: 500, transition: 'all 0.3s ease'
          }}
        >
          <LayoutDashboard size={20} />
          Market Intel
        </Link>
        <Link 
          to="/driver-hub" 
          className={`nav-link ${path === '/driver-hub' ? 'active' : ''}`}
          style={{ 
            textDecoration: 'none', 
            color: path === '/driver-hub' ? 'white' : 'var(--text-secondary)',
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '8px 16px', borderRadius: '8px',
            background: path === '/driver-hub' ? 'var(--bg-glass-light)' : 'transparent',
            fontWeight: 500, transition: 'all 0.3s ease'
          }}
        >
          <Car size={20} />
          Driver Portal
        </Link>
      </div>

      <div className="flex-center" style={{ gap: '12px' }}>
        <button className="btn-secondary" onClick={onSosClick} style={{ padding: '8px 16px', fontSize: '14px' }}>
          <ShieldAlert size={16} color="var(--accent-primary)" />
          SOS Emergency
        </button>
      </div>
    </nav>
  );
}

function App() {
  const [sosActive, setSosActive] = useState(false);

  return (
    <BrowserRouter>
      <div style={{ paddingBottom: '40px' }}>
        <Navigation onSosClick={() => setSosActive(true)} />
        
        {/* Global SOS MODAL */}
        {sosActive && (
          <div style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)',
            zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <div className="glass-card" style={{ width: '500px', maxWidth: '90%', border: '2px solid var(--danger)', padding: '40px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{
                position: 'absolute', top: '50%', left: '50%', width: '200%', height: '200%',
                background: 'radial-gradient(circle, transparent 20%, rgba(239, 68, 68, 0.1) 80%)',
                transform: 'translate(-50%, -50%)', borderRadius: '50%',
                animation: 'spin 4s linear infinite', zIndex: -1
              }} />
              
              <ShieldAlert size={80} color="var(--danger)" style={{ animation: 'pulse 1s infinite', margin: '0 auto 24px' }} />
              <h1 style={{ color: 'var(--danger)', fontSize: '32px', marginBottom: '16px' }}>SOS ACTIVATED</h1>
              
              <div style={{ background: 'var(--bg-glass)', padding: '16px', borderRadius: '12px', marginBottom: '24px', textAlign: 'left' }}>
                <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '12px', marginBottom: '12px', color: 'var(--text-primary)' }}>
                  <CheckCircle2 color="var(--success)" /> <span>Location shared with Sakhi Command Center</span>
                </div>
                <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '12px', marginBottom: '12px', color: 'var(--text-primary)' }}>
                  <CheckCircle2 color="var(--success)" /> <span>Emergency Contacts Notified</span>
                </div>
                <div className="flex-center" style={{ justifyContent: 'flex-start', gap: '12px', color: 'var(--text-primary)' }}>
                  <MapPin color="var(--accent-primary)" /> <span>Current: 12.9716° N, 77.5946° E</span>
                </div>
              </div>

              <button 
                className="btn-secondary" 
                onClick={() => setSosActive(false)}
                style={{ borderColor: 'var(--text-secondary)', color: 'var(--text-secondary)' }}
              >
                Cancel Alert (Safe)
              </button>
              <style>{`
                @keyframes spin { 100% { transform: translate(-50%, -50%) rotate(360deg); } }
              `}</style>
            </div>
          </div>
        )}

        <main className="container animate-fade-in delay-100" style={{ marginTop: '32px' }}>
          <Routes>
            <Route path="/" element={<MarketDashboard />} />
            <Route path="/driver-hub" element={<DriverHub onSosClick={() => setSosActive(true)} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
