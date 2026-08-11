import React from 'react';

export const Header: React.FC = () => {
  const [hovered, setHovered] = React.useState<string | null>(null);
  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      padding: '24px clamp(24px, 5vw, 96px)',
      backgroundColor: 'rgba(10, 10, 10, 0.25)',
      backdropFilter: 'blur(24px) saturate(150%)',
      WebkitBackdropFilter: 'blur(24px) saturate(150%)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
      boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
    }}>
      <a href="#" style={{
        fontSize: '22px',
        fontWeight: 700,
        letterSpacing: '0.02em',
        color: '#ffffff',
        flexShrink: 0,
        textDecoration: 'none',
      }}>
        100xmail
      </a>

      <div style={{ flex: 1 }} />

      <nav style={{ display: 'flex', gap: 'clamp(24px, 4vw, 48px)', flexShrink: 0 }}>
        {['Work', 'About', 'Contact'].map(link => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onMouseEnter={() => setHovered(link)}
            onMouseLeave={() => setHovered(null)}
            style={{
              fontSize: '12px',
              fontWeight: 400,
              letterSpacing: '0.02em',
              color: hovered === link ? '#6b6b6b' : '#ffffff',
              cursor: 'pointer',
              transition: 'color 0.2s',
              textDecoration: 'none',
            }}
          >
            {link}
          </a>
        ))}
      </nav>
    </header>
  );
};
