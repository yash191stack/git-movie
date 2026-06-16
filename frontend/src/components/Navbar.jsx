import React from 'react';

function Navbar() {
  return (
    <nav style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '64px',
      borderBottom: '1px solid #30363d',
      background: 'rgba(13, 17, 23, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 24px',
      zIndex: 10
    }}>
      {/* Left side: Brand/Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '6px',
          background: 'linear-gradient(135deg, #00f0ff, #58a6ff)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          color: '#0a0a0c'
        }}>
          G
        </div>
        <span style={{ fontSize: '1.2rem', fontWeight: '600', color: '#f0f6fc', letterSpacing: '1px' }}>
          git-movie<span style={{ color: '#00f0ff' }}>/main</span>
        </span>
      </div>

      {/* Right side: Repo Status Badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{
          fontSize: '0.85rem',
          padding: '4px 10px',
          borderRadius: '12px',
          background: '#21262d',
          border: '1px solid #30363d',
          color: '#8b949e',
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#3fb950', display: 'inline-block' }}></span>
          Engine: Stable
        </div>
      </div>
    </nav>
  );
}

export default Navbar;