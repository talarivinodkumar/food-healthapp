import React from 'react';
import { HeartPulse } from 'lucide-react';
import '../index.css';

const HealthProfile = () => {
  return (
    <div className="app-container">
      <header className="glass-panel" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
        <HeartPulse size={48} color="var(--danger)" style={{ margin: '0 auto 1rem', animation: 'pulseGlow 2s infinite' }} />
        <h1 className="header-title gradient-text title-font">Health Profile</h1>
        <p className="header-subtitle">Your biometrics and physiological baseline.</p>
      </header>
      <section className="glass-panel" style={{ minHeight: '400px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Syncing Wearable Data...</h2>
          <p>Your personalized health metrics and continuous glucose monitor data will be displayed here.</p>
        </div>
      </section>
    </div>
  );
};

export default HealthProfile;
