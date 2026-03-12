import React, { useState, useMemo } from 'react';

const ProfileCounter = () => {
  const [count, setCount] = useState(0);
  
  // Core logic: useMemo ensures this calculation only runs when 'count' changes
  const doubleCount = useMemo(() => {
    console.log("Calculating double...");
    return count * 2;
  }, [count]);

  const cardStyle = {
    background: '#252538',
    padding: '30px',
    borderRadius: '15px',
    textAlign: 'center',
    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
    border: '1px solid rgba(255,255,255,0.1)'
  };

  const badgeStyle = {
    background: '#3f3f5f',
    padding: '5px 15px',
    borderRadius: '20px',
    fontSize: '0.9rem',
    color: '#a5b4fc',
    display: 'inline-block',
    marginBottom: '15px'
  };

  const incrementBtnStyle = {
    background: 'transparent',
    color: '#10b981',
    padding: '10px 25px',
    border: '2px solid #10b981',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginTop: '20px'
  };

  return (
    <div style={cardStyle}>
      <span style={badgeStyle}>Memoization Hook Active</span>
      <h2 style={{ color: 'white', margin: '10px 0' }}>Performance Profiler</h2>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', margin: '20px 0' }}>
        <div style={{ background: '#1e1e2f', padding: '15px', borderRadius: '10px', minWidth: '100px' }}>
          <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>STATE</p>
          <h3 style={{ fontSize: '1.5rem', color: '#6366f1' }}>{count}</h3>
        </div>
        <div style={{ background: '#1e1e2f', padding: '15px', borderRadius: '10px', minWidth: '100px' }}>
          <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>MEMO</p>
          <h3 style={{ fontSize: '1.5rem', color: '#10b981' }}>{doubleCount}</h3>
        </div>
      </div>

      <button 
        style={incrementBtnStyle}
        onMouseEnter={(e) => {
          e.target.style.background = '#10b981';
          e.target.style.color = 'white';
        }}
        onMouseLeave={(e) => {
          e.target.style.background = 'transparent';
          e.target.style.color = '#10b981';
        }}
        onClick={() => setCount(prev => prev + 1)}
      >
        Trigger Re-render
      </button>
    </div>
  );
};

export default ProfileCounter;