import React, { useState, useEffect } from 'react';

const UserFetch = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Function to fetch and merge data
  const fetchData = () => {
    setLoading(true);
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then((apiData) => {
        // 1. Custom Team Dataset (Local Injection)
        const myTeam = [
          { id: 101, name: "Krishna Kumar Choudhary (Lead)", email: "23BCS11227@cuchd.in" },
          { id: 102, name: "Yash", email: "yash@cuchd.in" },
          { id: 103, name: "Harshit", email: "harshit@cuchd.in" },
          { id: 104, name: "Ritesh", email: "ritesh@cuchd.in" },
          { id: 105, name: "Abhishek", email: "abhishek@cuchd.in" }
        ];

        // 2. Using Spread Operator (...) to merge Local Team + API Data
        const combinedData = [...myTeam, ...apiData];

        setData(combinedData);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Sync Error:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Interactivity: Filter logic for search bar
  const filteredData = data.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- Styles ---
  const cardStyle = {
    background: '#252538',
    padding: '30px',
    borderRadius: '15px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: 'white'
  };

  const inputStyle = {
    width: '100%',
    padding: '12px',
    marginBottom: '20px',
    borderRadius: '8px',
    border: '1px solid #444',
    background: '#1e1e2f',
    color: 'white',
    outline: 'none',
    boxSizing: 'border-box'
  };

  const refreshBtnStyle = {
    background: '#6366f1',
    color: 'white',
    border: 'none',
    padding: '8px 18px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: '0.3s'
  };

  return (
    <div style={cardStyle}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ color: '#a5b4fc', margin: 0 }}>Data Synchronization</h2>
        <button 
          onClick={fetchData}
          style={refreshBtnStyle}
          onMouseEnter={(e) => e.target.style.background = '#4f46e5'}
          onMouseLeave={(e) => e.target.style.background = '#6366f1'}
        >
          {loading ? 'Syncing...' : 'Force Refresh'}
        </button>
      </div>

      <input 
        type="text" 
        placeholder="Search synchronized records..." 
        style={inputStyle}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div style={{ textAlign: 'left', maxHeight: '350px', overflowY: 'auto', paddingRight: '10px' }}>
        {loading ? (
          <p style={{ textAlign: 'center', color: '#94a3b8', padding: '20px' }}>
            Establishing handshake with background API...
          </p>
        ) : (
          filteredData.map(user => (
            <div key={user.id} style={{ 
              padding: '12px', 
              borderBottom: '1px solid #333', 
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'center',
              background: user.id >= 101 ? 'rgba(99, 102, 241, 0.05)' : 'transparent',
              borderLeft: user.id >= 101 ? '4px solid #6366f1' : '4px solid transparent'
            }}>
              <div>
                <div style={{ fontWeight: 'bold', color: user.id === 101 ? '#10b981' : 'white' }}>
                  {user.name}
                </div>
                {user.id >= 101 && (
                  <small style={{ color: '#6366f1', fontSize: '0.7rem', textTransform: 'uppercase' }}>
                    Verified Team Member
                  </small>
                )}
              </div>
              <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{user.email}</span>
            </div>
          ))
        )}
        {!loading && filteredData.length === 0 && (
          <p style={{ textAlign: 'center', color: '#ef4444' }}>No matching records found.</p>
        )}
      </div>
    </div>
  );
};

export default UserFetch;