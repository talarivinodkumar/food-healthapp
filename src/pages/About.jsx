import React from 'react';
import { ShieldAlert } from 'lucide-react';
import '../index.css';

const About = () => {
  return (
    <div className="app-container">
      <header className="glass-panel" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
        <ShieldAlert size={48} color="var(--warning)" style={{ margin: '0 auto 1rem' }} />
        <h1 className="header-title gradient-text title-font">About Nutri-Sync</h1>
        <p className="header-subtitle">The science behind behavioral nutrition intelligence.</p>
      </header>
      <section className="glass-panel" style={{ minHeight: '400px', padding: '3rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', lineHeight: '1.8', fontSize: '1.1rem', color: 'rgba(255,255,255,0.9)' }}>
          <p style={{ marginBottom: '1.5rem' }}>
            Nutri-Sync is an advanced AI decision engine designed to bridge the gap between physiological data and human behavior. 
            By analyzing sleep, stress, and eating patterns, the system predicts when you are most vulnerable to making unhealthy choices.
          </p>
          <p>
            Instead of just tracking what you've already eaten, Nutri-Sync intervenes <strong>before</strong> the decision is made, 
            offering smart, context-aware alternatives that satisfy physiological cravings without compromising long-term health goals.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
