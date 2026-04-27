import React from 'react';
import { BrainCircuit } from 'lucide-react';
import '../index.css';

const Predictions = () => {
  return (
    <div className="app-container">
      <header className="glass-panel" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
        <BrainCircuit size={48} color="var(--accent)" style={{ margin: '0 auto 1rem', animation: 'pulseGlow 2s infinite' }} />
        <h1 className="header-title gradient-text title-font">Predictive Analytics</h1>
        <p className="header-subtitle">Advanced forecasting for your nutritional habits.</p>
      </header>
      <section className="glass-panel" style={{ minHeight: '400px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>AI Models Training...</h2>
          <p>Predictive charts and long-term trajectory simulations will appear here.</p>
        </div>
      </section>
    </div>
  );
};

export default Predictions;
