import React, { useState } from 'react';
import Login from './components/Login.jsx';
import ProfileCounter from './components/ProfileCounter.jsx';
import UserFetch from './components/UserFetch.jsx';

function App() {
  const [activeTab, setActiveTab] = useState('test');

  const appStyle = {
    background: 'linear-gradient(135deg, #121212 0%, #1e1e2f 100%)',
    color: '#ffffff',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '40px 20px',
    fontFamily: "'Segoe UI', Roboto, sans-serif"
  };

  const navContainer = {
    display: 'flex',
    gap: '15px',
    marginBottom: '40px',
    background: 'rgba(255, 255, 255, 0.05)',
    padding: '10px',
    borderRadius: '12px',
    backdropFilter: 'blur(10px)'
  };

  const getBtnStyle = (tab) => ({
    padding: '12px 24px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    background: activeTab === tab ? '#6366f1' : 'transparent',
    color: activeTab === tab ? 'white' : '#94a3b8',
    boxShadow: activeTab === tab ? '0 4px 15px rgba(99, 102, 241, 0.4)' : 'none'
  });

  return (
    <div style={appStyle}>
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '5px' }}>Krishna Kumar Choudhary</h1>
        <p style={{ color: '#94a3b8', letterSpacing: '2px' }}>UID: 23BCS11227</p>
      </header>

      <nav style={navContainer}>
        <button style={getBtnStyle('test')} onClick={() => setActiveTab('test')}>Behavioral Testing</button>
        <button style={getBtnStyle('opt')} onClick={() => setActiveTab('opt')}>Performance Tuning</button>
        <button style={getBtnStyle('api')} onClick={() => setActiveTab('api')}>Data Synchronization</button>
      </nav>

      <main style={{ width: '100%', maxWidth: '700px' }}>
        {activeTab === 'test' && <Login />}
        {activeTab === 'opt' && <ProfileCounter />}
        {activeTab === 'api' && <UserFetch />}
      </main>
    </div>
  );
}

export default App;