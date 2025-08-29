import React, { useEffect, useState } from 'react';
import './App.css';

const App = () => {
  const [animationPhase, setAnimationPhase] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationPhase(prev => (prev + 1) % 3);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const chartData = [
    { x: 0, y: 40 },
    { x: 1, y: 65 },
    { x: 2, y: 55 },
    { x: 3, y: 80 },
    { x: 4, y: 75 },
    { x: 5, y: 95 },
    { x: 6, y: 85 },
  ];

  const pathData = chartData.map((point, index) => {
    const x = (point.x / 6) * 200;
    const y = 100 - (point.y / 100) * 80;
    return index === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
  }).join(' ');

  return (
    <div className="thumbnail-container">
      {/* Background Grid */}
      <div className="grid-background"></div>
      
      {/* Main Content */}
      <div className="content-wrapper">
        {/* Header Section */}
        <div className="header-section">
          <div className="logo-section">
            <div className="logo-icon">
              <div className="logo-inner"></div>
            </div>
            <h1 className="app-title">DeFi Position Calculator</h1>
          </div>
          <div className="ai-badge">
            <span className="ai-indicator"></span>
            AI-Powered
          </div>
        </div>

        {/* Main Dashboard */}
        <div className="dashboard-content">
          {/* Left Panel - Calculator */}
          <div className="calculator-panel">
            <div className="panel-header">
              <h3>Position Size Calculator</h3>
              <div className="status-indicator active"></div>
            </div>
            
            <div className="input-group">
              <div className="input-field">
                <label>Portfolio Size</label>
                <div className="input-with-currency">
                  <span className="currency">$</span>
                  <span className="value">50,000</span>
                </div>
              </div>
              
              <div className="input-field">
                <label>Risk %</label>
                <div className="input-with-currency">
                  <span className="value risk-value">2.5</span>
                  <span className="currency">%</span>
                </div>
              </div>
            </div>

            <div className="result-section">
              <div className="result-label">Recommended Position</div>
              <div className="result-value">$1,250</div>
              <div className="risk-rating">
                <span className="rating-label">Risk Level:</span>
                <span className="rating-value moderate">Moderate</span>
              </div>
            </div>
          </div>

          {/* Center Panel - Chart */}
          <div className="chart-panel">
            <div className="chart-header">
              <h3>Portfolio Performance</h3>
              <div className="chart-controls">
                <span className="timeframe active">1D</span>
                <span className="timeframe">1W</span>
                <span className="timeframe">1M</span>
              </div>
            </div>
            
            <div className="chart-container">
              <svg viewBox="0 0 220 120" className="performance-chart">
                <defs>
                  <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.3"/>
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.05"/>
                  </linearGradient>
                </defs>
                
                <path
                  d={`${pathData} L 200 100 L 0 100 Z`}
                  fill="url(#chartGradient)"
                />
                <path
                  d={pathData}
                  stroke="#8B5CF6"
                  strokeWidth="2"
                  fill="none"
                  className="chart-line"
                />
                
                {chartData.map((point, index) => (
                  <circle
                    key={index}
                    cx={(point.x / 6) * 200}
                    cy={100 - (point.y / 100) * 80}
                    r="3"
                    fill="#8B5CF6"
                    className="chart-point"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  />
                ))}
              </svg>
              
              <div className="chart-stats">
                <div className="stat-item">
                  <span className="stat-value positive">+12.4%</span>
                  <span className="stat-label">24h Change</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Analytics */}
          <div className="analytics-panel">
            <div className="panel-header">
              <h3>Real-time Analytics</h3>
              <div className="live-indicator">
                <span className="pulse-dot"></span>
                LIVE
              </div>
            </div>
            
            <div className="metrics-grid">
              <div className="metric-card">
                <div className="metric-value">$2.1M</div>
                <div className="metric-label">TVL</div>
                <div className="metric-change positive">+5.2%</div>
              </div>
              
              <div className="metric-card">
                <div className="metric-value">1,247</div>
                <div className="metric-label">Active Users</div>
                <div className="metric-change positive">+18</div>
              </div>
              
              <div className="metric-card">
                <div className="metric-value">96.8%</div>
                <div className="metric-label">Success Rate</div>
                <div className="metric-change neutral">→</div>
              </div>
            </div>

            <div className="social-section">
              <h4>Social Features</h4>
              <div className="social-stats">
                <div className="social-item">
                  <span className="social-icon">🚀</span>
                  <span>Farcaster Integration</span>
                </div>
                <div className="social-item">
                  <span className="social-icon">⚡</span>
                  <span>Base Network</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="action-bar">
          <div className="action-buttons">
            <button className="action-btn primary">
              <span className="btn-icon">💰</span>
              Calculate Position
            </button>
            <button className="action-btn secondary">
              <span className="btn-icon">🤖</span>
              AI Suggestions
            </button>
            <button className="action-btn secondary">
              <span className="btn-icon">📊</span>
              View Analytics
            </button>
          </div>
          
          <div className="network-info">
            <div className="network-badge">
              <div className="network-indicator"></div>
              Base Network
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="floating-elements">
        <div className="floating-card card-1">
          <div className="mini-chart">
            <div className="mini-bars">
              <div className="bar" style={{height: '60%'}}></div>
              <div className="bar" style={{height: '80%'}}></div>
              <div className="bar" style={{height: '40%'}}></div>
              <div className="bar" style={{height: '90%'}}></div>
            </div>
          </div>
          <span>Risk Analysis</span>
        </div>
        
        <div className="floating-card card-2">
          <div className="profit-indicator">
            <span className="profit-symbol">↗</span>
            <span className="profit-value">+24.5%</span>
          </div>
        </div>

        <div className="floating-card card-3">
          <div className="ai-pulse">
            <div className="pulse-ring"></div>
            <span className="ai-text">AI</span>
          </div>
        </div>
      </div>

      {/* Background Particles */}
      <div className="particles">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className={`particle particle-${i + 1}`}></div>
        ))}
      </div>
    </div>
  );
};

export default App;