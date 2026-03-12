import React, { useState } from 'react';

const Login = () => {
  const [msg, setMsg] = useState("");

  const loginBtnStyle = {
    background: 'linear-gradient(90deg, #4f46e5, #7c3aed)',
    color: 'white',
    padding: '12px 30px',
    border: 'none',
    borderRadius: '25px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'transform 0.2s',
    boxShadow: '0 4px 10px rgba(79, 70, 229, 0.3)'
  };

  return (
    <div className="card-animation" style={{ background: '#252538', padding: '40px', borderRadius: '15px', textAlign: 'center' }}>
      <h2 style={{ marginBottom: '20px', color: '#a5b4fc' }}>Credential Validation</h2>
      <button 
        style={loginBtnStyle} 
        onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        onClick={() => setMsg("Authentication Event Verified ✓")}
      >
        Authorize Session
      </button>
      {msg && <p style={{ marginTop: '20px', color: '#10b981', fontStyle: 'italic' }}>{msg}</p>}
    </div>
  );
};

export default Login;