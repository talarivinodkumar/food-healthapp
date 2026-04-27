import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, BrainCircuit } from 'lucide-react';
import '../index.css';

const Welcome = () => {
  return (
    <div className="app-container" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <header className="glass-panel" style={{ padding: '4rem 2rem', maxWidth: '800px', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
          <BrainCircuit size={64} color="var(--primary)" style={{ animation: 'pulseGlow 2s infinite' }} />
        </div>
        <h1 className="header-title gradient-text title-font" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          Welcome to Nutri-Sync
        </h1>
        <p className="header-subtitle" style={{ fontSize: '1.2rem', marginBottom: '3rem', lineHeight: '1.6' }}>
          Your AI-powered predictive behavioral system for nutrition and health.<br/>
          Anticipate unhealthy patterns and intervene before decisions are made.
        </p>
        <Link 
          to="/dashboard" 
          style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '1rem', 
            padding: '1rem 3rem', 
            borderRadius: '50px', 
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)', 
            color: '#000', 
            fontWeight: '800', 
            textDecoration: 'none',
            fontSize: '1.2rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            boxShadow: '0 4px 15px rgba(0, 242, 254, 0.4)',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 242, 254, 0.6)'; }}
          onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 242, 254, 0.4)'; }}
        >
          Enter Dashboard <Activity size={24} />
        </Link>
      </header>
    </div>
  );
};

export default Welcome;
