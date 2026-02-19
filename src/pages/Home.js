import React, { useState } from 'react';

function Home() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    alert('Searching from ' + from + ' to ' + to);
  };

  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, #423e89e1 100%, #09023ceb 100%)',
        color: 'white',
        padding: '80px 20px',
        textAlign: 'center'
      }}>
        <h1>BRTLive</h1>
        <p>Track Your Bus in Real-Time</p>
        
        <form onSubmit={handleSearch} style={{
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          <input
            type="text"
            placeholder="From (e.g., CMS)"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            style={{
              width: '100%',
              padding: '15px',
              marginBottom: '15px',
              fontSize: '16px',
              border: 'none',
              borderRadius: '8px'
            }}
          />
          <input
            type="text"
            placeholder="To (e.g., Ikorodu)"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            style={{
              width: '100%',
              padding: '15px',
              marginBottom: '15px',
              fontSize: '16px',
              border: 'none',
              borderRadius: '8px'
            }}
          />
          <button type="submit" style={{
            width: '100%',
            padding: '15px',
            fontSize: '18px',
            backgroundColor: '#ea1616f5',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer'
          }}>
            Search Routes
          </button>
        </form>
      </div>
    </div>
  );
}

export default Home;