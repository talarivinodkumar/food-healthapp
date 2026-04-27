import React from 'react';
import { Activity, BrainCircuit, HeartPulse, ShieldAlert, Zap, RefreshCw, CheckCircle2, Droplets } from 'lucide-react';
import './index.css';

const Dashboard = () => {
  const [mounted, setMounted] = React.useState(false);
  const [foodInput, setFoodInput] = React.useState('');
  const [contextInput, setContextInput] = React.useState('Night');
  const [analysisResult, setAnalysisResult] = React.useState(null);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const handleAnalyze = () => {
    if (!foodInput.trim()) return;
    // Simulated AI processing
    if (foodInput.toLowerCase().includes('pizza') || foodInput.toLowerCase().includes('burger')) {
      setAnalysisResult({
        score: '3/10',
        suggestion: 'Almonds + Dark Chocolate (70% cocoa)',
        reasoning: contextInput === 'Night'
          ? 'Late-night eating increases fat storage risk. The body is craving quick energy, but processing heavy carbs at night disrupts sleep architecture.'
          : 'User likely to crave junk due to stress. The body seeks dopamine release via high‑sodium/fat content.',
        badgeClass: 'low'
      });
    } else {
      setAnalysisResult({
        score: '8/10',
        suggestion: 'Add a glass of water before consuming.',
        reasoning: contextInput === 'Night'
          ? 'Light snack acceptable, but monitor portion size close to sleep.'
          : 'Good choice. Aligns with current energy requirements.',
        badgeClass: 'optimal'
      });
    }
  };

  return (
    <div className={`app-container ${mounted ? 'opacity-100' : 'opacity-0'} transition-opacity duration-1000`}>
      {/* HEADER */}
      <header className="glass-panel" style={{ padding: '2rem', textAlign: 'center', marginBottom: '1.5rem' }}>
        <h1 className="header-title gradient-text title-font">NUTRI-SYNC AI DECISION ENGINE</h1>
        <p className="header-subtitle" style={{ maxWidth: '800px', margin: '0.5rem auto 0 auto', lineHeight: '1.6', fontSize: '1.1rem' }}>
          Nutri-Sync is an AI-powered predictive behavioral system that anticipates unhealthy eating patterns and intervenes before decisions are made.
        </p>
      </header>

      {/* INTERACTIVE DEMO SECTION (PREMIUM UPGRADE) */}
      <section className="glass-panel" style={{ marginBottom: '2rem', background: 'linear-gradient(135deg, rgba(20, 20, 25, 0.9) 0%, rgba(10, 15, 30, 0.8) 100%)', border: '1px solid rgba(0, 242, 254, 0.5)', position: 'relative', overflow: 'hidden', boxShadow: '0 0 30px rgba(0, 242, 254, 0.15)' }}>
        {/* Decorative background glow */}
        <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', background: 'var(--primary)', filter: 'blur(100px)', opacity: '0.3', pointerEvents: 'none' }}></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
          <div style={{ background: 'rgba(0, 242, 254, 0.2)', padding: '0.5rem', borderRadius: '50%' }}>
            <Zap size={24} color="var(--primary)" style={{ animation: 'pulseGlow 2s infinite' }} />
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '800', letterSpacing: '0.5px' }} className="gradient-text title-font">
            LIVE DEMO: AI IN ACTION
          </h2>
          <div className="badge" style={{ marginLeft: 'auto', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', color: '#000', border: 'none', boxShadow: '0 0 10px var(--primary)' }}>INTERACTIVE SIMULATION</div>
        </div>
        <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: '1.5rem', fontSize: '1.05rem', lineHeight: '1.5' }}>
          Let's simulate a real user scenario. Enter a food craving and select a context to witness the AI's real-time reasoning and intervention capabilities.
        </p>
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '1.5rem', background: 'rgba(0,0,0,0.4)', padding: '1.5rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ flex: '1 1 250px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--primary)', marginBottom: '0.5rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>
              <Activity size={14} /> Enter Food Craving
            </label>
            <input
              type="text"
              value={foodInput}
              onChange={(e) => setFoodInput(e.target.value)}
              placeholder="e.g., Pizza, Burger, Chips"
              style={{ width: '100%', padding: '1rem', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(0, 242, 254, 0.3)', color: 'white', outline: 'none', fontSize: '1rem', transition: 'all 0.3s ease', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5)' }}
              onFocus={(e) => { e.target.style.background = 'rgba(0, 242, 254, 0.05)'; e.target.style.boxShadow = '0 0 15px rgba(0, 242, 254, 0.2)'; }}
              onBlur={(e) => { e.target.style.background = 'rgba(255,255,255,0.03)'; e.target.style.boxShadow = 'inset 0 2px 4px rgba(0,0,0,0.5)'; }}
            />
          </div>
          <div style={{ flex: '1 1 250px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--accent)', marginBottom: '0.5rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>
              <HeartPulse size={14} /> Physiological Context
            </label>
            <select
              value={contextInput}
              onChange={(e) => setContextInput(e.target.value)}
              style={{ width: '100%', padding: '1rem', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(240, 147, 251, 0.3)', color: 'white', outline: 'none', appearance: 'none', fontSize: '1rem', cursor: 'pointer', transition: 'all 0.3s ease' }}
              onFocus={(e) => { e.target.style.background = 'rgba(240, 147, 251, 0.05)'; e.target.style.boxShadow = '0 0 15px rgba(240, 147, 251, 0.2)'; }}
              onBlur={(e) => { e.target.style.background = 'rgba(255,255,255,0.03)'; e.target.style.boxShadow = 'none'; }}
            >
              <option value="Night" style={{ background: '#111' }}>🕒 Time: Late Night (11:30 PM)</option>
              <option value="Stressed" style={{ background: '#111' }}>📈 Mood: Highly Stressed</option>
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', flex: '0 0 auto', paddingBottom: '2px' }}>
            <button
              onClick={handleAnalyze}
              style={{ padding: '1rem 2.5rem', borderRadius: '10px', background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)', color: '#000', fontWeight: '800', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.75rem', transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)', outline: 'none', fontSize: '1.05rem', textTransform: 'uppercase', letterSpacing: '1px', boxShadow: '0 4px 15px rgba(0, 242, 254, 0.4)' }}
              onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 242, 254, 0.6)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 242, 254, 0.4)'; }}
            >
              Run AI Engine <BrainCircuit size={20} />
            </button>
          </div>
        </div>
        {analysisResult && (
          <div style={{ background: 'linear-gradient(180deg, rgba(255, 23, 68, 0.08) 0%, rgba(0,0,0,0.5) 100%)', padding: '2rem', borderRadius: '16px', border: '1px solid rgba(255, 23, 68, 0.3)', borderTop: '4px solid var(--danger)', marginTop: '2rem', animation: 'pulseGlow 1s ease-out', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '1px', background: 'linear-gradient(90deg, transparent, var(--danger), transparent)' }}></div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
              <div>
                <h3 style={{ color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: '800' }}>
                  <ShieldAlert size={24} style={{ animation: 'pulseGlow 1.5s infinite' }} /> SYSTEM INTERVENTION
                </h3>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0,0,0,0.4)', padding: '0.5rem 1rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase' }}>Predicted Health Impact:</span>
                  <span className={`badge ${analysisResult.badgeClass}`} style={{ fontSize: '1rem' }}>{analysisResult.score}</span>
                </div>
              </div>
              <div style={{ textAlign: 'right', background: 'rgba(0,0,0,0.4)', padding: '0.75rem 1.25rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Context Detected</span>
                <span style={{ color: 'var(--warning)', fontWeight: '800', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Activity size={16} /> {contextInput === 'Night' ? 'LATE-NIGHT METABOLISM' : 'ELEVATED CORTISOL'}
                </span>
              </div>
            </div>
            <div style={{ marginBottom: '2rem', padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', borderLeft: '3px solid var(--primary)' }}>
              <strong style={{ color: 'var(--primary)', fontSize: '0.9rem', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <BrainCircuit size={16} /> AI Real-time Reasoning
              </strong>
              <p style={{ fontSize: '1.15rem', color: 'rgba(255,255,255,0.95)', lineHeight: '1.7', fontStyle: 'italic' }}>
                "{analysisResult.reasoning}"
              </p>
            </div>
            <div style={{ background: 'linear-gradient(90deg, rgba(0, 230, 118, 0.1) 0%, rgba(0, 230, 118, 0.02) 100%)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(0, 230, 118, 0.3)', borderLeft: '4px solid var(--success)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', right: '-20px', top: '-20px', opacity: '0.1' }}>
                <CheckCircle2 size={100} color="var(--success)" />
              </div>
              <div style={{ color: 'var(--success)', fontSize: '0.85rem', fontWeight: '800', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Zap size={16} /> Dynamic Recommendation
              </div>
              <p style={{ fontSize: '1.4rem', fontWeight: '700', color: '#fff', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>{analysisResult.suggestion}</p>
            </div>
          </div>
        )}
      </section>

      {/* MAIN CONTENT GRID */}
      <main className="grid">
        {/* REAL-TIME ALERT SYSTEM */}
        <div className="col-12" style={{ background: 'rgba(255, 23, 68, 0.15)', borderLeft: '4px solid var(--danger)', padding: '1.25rem', borderRadius: '12px', display: 'flex', alignItems: 'flex-start', gap: '1rem', boxShadow: '0 4px 20px rgba(255, 23, 68, 0.2)' }}>
          <ShieldAlert size={28} color="var(--danger)" style={{ animation: 'pulseGlow 1.5s infinite', flexShrink: 0 }} />
          <div>
            <h3 style={{ color: 'var(--danger)', fontSize: '1.1rem', textTransform: 'uppercase', marginBottom: '0.35rem', fontWeight: '800', letterSpacing: '1px' }}>⚠ AI ALERT: UNHEALTHY PATTERN DETECTED</h3>
            <p style={{ color: 'rgba(255,255,255,0.95)', fontSize: '1rem', lineHeight: '1.5' }}>
              User entering high-risk eating window (late night).<br />
              <strong style={{ color: 'var(--warning)', marginTop: '0.25rem', display: 'inline-block' }}>Suggested Action:</strong> Avoid heavy meals. Choose light alternatives.
            </p>
          </div>
        </div>

        {/* PREDICTIVE ENGINE PANEL */}
        <section className="glass-panel col-12 col-lg-6" style={{ border: '1px solid rgba(0, 242, 254, 0.4)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem', textTransform: 'uppercase', fontWeight: '800' }} className="gradient-text">
              <BrainCircuit size={22} /> Predictive Engine
            </h2>
            <div className="badge active" style={{ background: 'rgba(0, 242, 254, 0.1)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>
              PREDICTIVE MODE: NEXT ACTION FORECAST
            </div>
          </div>
          <div style={{ marginBottom: '1.5rem', background: 'rgba(0,0,0,0.3)', padding: '1.25rem', borderRadius: '12px', borderLeft: '3px solid var(--primary)' }}>
            <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>AI Prediction:</h4>
            <p style={{ fontSize: '1.15rem', fontWeight: '600', marginBottom: '1.25rem' }}>User is likely to crave salty snacks in the next 30 minutes.</p>
            <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.85rem', textTransform: 'uppercase' }}>Reason:</h4>
            <div className="list-item"><CheckCircle2 size={16} className="list-icon" /><span>Sleep deficit detected</span></div>
            <div className="list-item"><CheckCircle2 size={16} className="list-icon" /><span>High cortisol (stress)</span></div>
            <div className="list-item"><CheckCircle2 size={16} className="list-icon" /><span>Evening time pattern</span></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255, 23, 68, 0.08)', padding: '1rem 1.25rem', borderRadius: '8px', borderLeft: '4px solid var(--danger)', marginBottom: '1.5rem' }}>
            <span style={{ fontWeight: '600', textTransform: 'uppercase', fontSize: '0.9rem' }}>Risk Level</span>
            <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--danger)' }}>HIGH</span>
          </div>
          <h4 style={{ color: 'var(--success)', marginBottom: '0.75rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Prevention Strategy:</h4>
          <div className="list-item"><div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--success)', marginTop: '0.4rem' }}></div><span style={{ fontWeight: '500' }}>Recommend hydration</span></div>
          <div className="list-item"><div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--success)', marginTop: '0.4rem' }}></div><span style={{ fontWeight: '500' }}>Suggest light protein snack</span></div>
          <div className="list-item"><div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--success)', marginTop: '0.4rem' }}></div><span style={{ fontWeight: '500' }}>Trigger notification alert</span></div>
        </section>

        {/* BEHAVIOR TIMELINE & DIGITAL TWIN */}
        <section className="glass-panel col-12 col-lg-6" style={{ border: '1px solid rgba(240, 147, 251, 0.4)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem', textTransform: 'uppercase', fontWeight: '800' }} className="gradient-text-alt">
              <Activity size={22} /> Behavior Timeline
            </h2>
            <div className="badge" style={{ background: 'rgba(240, 147, 251, 0.1)', color: 'var(--accent)', border: '1px solid var(--accent)', animation: 'pulseGlow 2s infinite' }}>DIGITAL TWIN SIMULATION ACTIVE</div>
          </div>
          {/* TIMELINE */}
          <div style={{ marginBottom: '1.5rem', background: 'rgba(0,0,0,0.3)', padding: '1.5rem', borderRadius: '12px', position: 'relative' }}>
            <div style={{ position: 'absolute', left: '34px', top: '34px', bottom: '34px', width: '2px', background: 'linear-gradient(to bottom, var(--warning), var(--danger), var(--primary)' }}></div>
            <div style={{ position: 'relative', paddingLeft: '3rem', marginBottom: '1rem' }}>
              <div style={{ position: 'absolute', left: '6px', top: '5px', width: '12px', height: '12px', borderRadius: '50%', background: 'var(--warning)', border: '2px solid var(--panel-bg)', zIndex: 2 }}></div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 'bold' }}>6:00 PM</span>
              <p style={{ fontWeight: '600', fontSize: '1.05rem' }}>Stress Level ↑</p>
            </div>
            <div style={{ position: 'relative', paddingLeft: '3rem', marginBottom: '1rem' }}>
              <div style={{ position: 'absolute', left: '6px', top: '5px', width: '12px', height: '12px', borderRadius: '50%', background: 'var(--orange)', border: '2px solid var(--panel-bg)', zIndex: 2 }}></div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 'bold' }}>7:00 PM</span>
              <p style={{ fontWeight: '600', fontSize: '1.05rem' }}>Hunger Signals ↑</p>
            </div>
            <div style={{ position: 'relative', paddingLeft: '3rem', marginBottom: '1.5rem' }}>
              <div style={{ position: 'absolute', left: '6px', top: '5px', width: '12px', height: '12px', borderRadius: '50%', background: 'var(--danger)', border: '2px solid var(--panel-bg)', zIndex: 2 }}></div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 'bold' }}>8:00 PM</span>
              <p style={{ fontWeight: '700', color: 'var(--danger)', fontSize: '1.05rem' }}>Junk Food Craving ↑</p>
            </div>
            <div style={{ position: 'relative', paddingLeft: '3rem', background: 'rgba(0, 242, 254, 0.1)', padding: '0.75rem 0.75rem 0.75rem 3rem', borderRadius: '8px', border: '1px solid rgba(0, 242, 254, 0.3)' }}>
              <div style={{ position: 'absolute', left: '2px', top: '15px', width: '20px', height: '20px', borderRadius: '50%', background: 'var(--primary)', border: '3px solid var(--panel-bg)', zIndex: 2, boxShadow: '0 0 10px var(--primary)' }}></div>
              <strong style={{ color: 'var(--primary)', fontSize: '0.85rem', textTransform: 'uppercase', display: 'block', letterSpacing: '1px' }}>AI Intervention Point</strong>
              <p style={{ fontWeight: '800', fontSize: '1.25rem' }}>7:30 PM</p>
            </div>
          </div>
          {/* DIGITAL TWIN */}
          <div style={{ padding: '1.25rem', borderRadius: '12px', borderLeft: '4px solid var(--accent)', background: 'linear-gradient(90deg, rgba(240, 147, 251, 0.08) 0%, transparent 100%)' }}>
            <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)', marginBottom: '1rem', lineHeight: '1.5' }}>
              <strong>AI is simulating user's future health outcomes</strong> based on current habits.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255, 23, 68, 0.15)', padding: '0.85rem 1.25rem', borderRadius: '8px' }}>
                <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>If continues...</span>
                <span style={{ color: 'var(--danger)', fontWeight: '800' }}>Unhealthy Trajectory 📉</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0, 230, 118, 0.15)', padding: '0.85rem 1.25rem', borderRadius: '8px' }}>
                <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>If follows AI...</span>
                <span style={{ color: 'var(--success)', fontWeight: '800' }}>Improved Baseline 📈</span>
              </div>
            </div>
          </div>
        </section>

        {/* PHYSIOLOGICAL TELEMETRY HUD */}
        <section className="glass-panel col-12 col-lg-4">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <HeartPulse size={20} color="var(--primary)" /> PHYSIOLOGICAL TELEMETRY HUD
            </h2>
            <div className="badge active">
              <span className="status-dot"></span> SYSTEM STATUS: ACTIVE
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div className="stat-row">
              <span className="stat-label">Sleep Duration</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="stat-value">5h</span>
                <span className="badge low">LOW</span>
              </div>
            </div>
            <div className="stat-row">
              <span className="stat-label">Stress Level</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="stat-value">8/10</span>
                <span className="badge high">HIGH</span>
              </div>
            </div>
            <div className="stat-row">
              <span className="stat-label">Daily Steps</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="stat-value">10,240</span>
                <span className="badge optimal">OPTIMAL</span>
              </div>
            </div>
          </div>
          <div className="insight-box">
            <strong>AI Insight:</strong> User is experiencing physiological imbalance due to sleep deficit and elevated stress levels.
          </div>
        </section>

        {/* AI CONTEXTUAL ANALYSIS (MAIN CARD) */}
        <section className="glass-panel main-card col-12 col-lg-8">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }} className="gradient-text title-font">
              <BrainCircuit size={24} color="var(--accent)" /> AI CONTEXTUAL ANALYSIS
            </h2>
            <div className="badge" style={{ background: 'rgba(255,126,95,0.15)', color: 'var(--orange)', border: '1px solid var(--orange)' }}>
              CRAVING ANALYSIS: SALTY / CRUNCHY FOOD DETECTED
            </div>
          </div>
          <div className="grid">
            <div className="col-12 col-md-6" style={{ background: 'rgba(0,0,0,0.2)', padding: '1.25rem', borderRadius: '12px' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--primary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Activity size={18} /> AI Reasoning
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                Low sleep duration combined with high stress levels is triggering a craving for high‑sodium and high‑fat foods. The body is seeking quick energy and dopamine release.
              </p>
            </div>
            <div className="col-12 col-md-6" style={{ background: 'rgba(0,0,0,0.2)', padding: '1.25rem', borderRadius: '12px' }}>
              <h3 style={{ fontSize: '1rem', color: 'var(--danger)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldAlert size={18} /> Risk Assessment
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                Frequent consumption of such foods may lead to fatigue, poor digestion, and long‑term health issues.
              </p>
              <div style={{ marginTop: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Confidence Level</span>
                  <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>92%</span>
                </div>
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: mounted ? '92%' : '0%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SMART INTERVENTION PANEL */}
        <section className="glass-panel col-12 col-lg-6">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Zap size={20} color="var(--warning)" /> SMART INTERVENTION PANEL
            </h2>
            <div className="badge active">STATUS: OPTIMIZED</div>
          </div>
          <div style={{ marginBottom: '1.5rem', borderLeft: '3px solid var(--success)', paddingLeft: '1rem' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '1px', marginBottom: '0.25rem' }}>RECOMMENDED ACTION</div>
            <div className="gradient-text" style={{ fontSize: '1.25rem', fontWeight: '700' }}>HEALTHY SUBSTITUTE</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '1.25rem', borderRadius: '12px', marginBottom: '1.5rem' }}>
            <h4 style={{ color: 'var(--primary)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Primary Suggestion:</h4>
            <p style={{ fontSize: '1.1rem', fontWeight: '600' }}>Almonds + Dark Chocolate <span style={{ color: 'var(--text-muted)', fontWeight: 'normal', fontSize: '0.9rem' }}>(70% cocoa)</span></p>
          </div>
          <h4 style={{ color: 'var(--text-main)', marginBottom: '1rem', fontSize: '0.95rem' }}>Why This Works:</h4>
          <div className="list-item"><CheckCircle2 size={16} className="list-icon" /><span>Provides healthy fats and magnesium</span></div>
          <div className="list-item"><CheckCircle2 size={16} className="list-icon" /><span>Supports stress reduction</span></div>
          <div className="list-item"><CheckCircle2 size={16} className="list-icon" /><span>Delivers controlled energy release</span></div>
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(0, 230, 118, 0.05)', borderRadius: '8px', border: '1px solid rgba(0, 230, 118, 0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: '600' }}>Health Impact Score</span>
              <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--success)' }}>9/10</span>
            </div>
          </div>
        </section>

        {/* HABIT ENGINE PANEL */}
        <section className="glass-panel col-12 col-lg-6" style={{ border: '1px solid rgba(240, 147, 251, 0.3)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }} className="gradient-text-alt">
              <RefreshCw size={20} color="var(--orange)" /> HABIT ENGINE PANEL
            </h2>
            <div className="badge" style={{ background: 'rgba(240, 147, 251, 0.1)', color: 'var(--accent)', border: '1px solid var(--accent)' }}>IN PROGRESS</div>
          </div>
          <div style={{ marginBottom: '1.5rem', padding: '1rem', background: 'rgba(255, 126, 95, 0.05)', borderRadius: '8px', borderLeft: '3px solid var(--orange)' }}>
            <strong style={{ color: 'var(--orange)', display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.25rem' }}>BEHAVIOR CORRECTION ACTIVE</strong>
            <span style={{ fontSize: '1rem' }}>Detected Pattern: <strong>Late-night unhealthy snacking</strong></span>
          </div>
          <h4 style={{ color: 'var(--primary)', marginBottom: '1rem', fontSize: '0.95rem' }}>AI Strategy:</h4>
          <div className="list-item"><div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary)', marginTop: '0.4rem' }}></div><span>Replace junk food with healthy snacks</span></div>
          <div className="list-item"><div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary)', marginTop: '0.4rem' }}></div><span>Reduce screen time before sleep</span></div>
          <div className="list-item"><div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary)', marginTop: '0.4rem' }}></div><span>Maintain consistent meal timing</span></div>
          <div style={{ marginTop: '1.5rem', background: 'rgba(0,0,0,0.2)', padding: '1.25rem', borderRadius: '12px' }}>
            <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Droplets size={16} /> Micro Action
            </h4>
            <p style={{ fontSize: '1rem', fontWeight: '500', marginBottom: '1rem' }}>Drink water before eating and wait 10 minutes</p>
            <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.25rem', fontSize: '0.85rem', textTransform: 'uppercase' }}>Goal</h4>
            <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.8)' }}>Break unhealthy habit loop using friction engineering</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <h3 className="bonus-line gradient-text">"Predicting behavior. Preventing unhealthy choices."</h3>
        <p>Nutri-Sync Engine v1.0 • Powered by AI Behavioral Intelligence</p>
      </footer>
    </div>
  );
};

export default Dashboard;
