import React from 'react';

const stats = [
  {
    value: '500+',
    label: 'Users acquired in 7 days for Akalan AI through cold outreach from zero',
  },
  {
    value: '10-15',
    label: 'Qualified calls booked per month for B2B clients on average',
  },
  {
    value: '2 weeks',
    label: 'From zero to a fully running cold email system, start to finish',
  },
];

export const Results: React.FC = () => {
  return (
    <section style={{ paddingTop: '80px', paddingBottom: '120px' }}>
      {/* Heading */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '32px',
        marginBottom: '64px',
      }}>
        <h2 style={{
          fontSize: 'clamp(24px, 3vw, 44px)',
          fontWeight: 700,
          letterSpacing: '-0.03em',
          color: '#ffffff',
          whiteSpace: 'nowrap',
          flexShrink: 0,
        }}>
          What we have delivered
        </h2>
        <div style={{ flex: 1, height: '1px', backgroundColor: '#222' }} />
      </div>

      {/* Stat blocks */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '0',
        borderTop: '1px solid #1e1e1e',
      }}>
        {stats.map(({ value, label }, i) => (
          <div
            key={i}
            style={{
              padding: 'clamp(32px, 4vw, 64px) clamp(24px, 3vw, 48px)',
              borderRight: i < stats.length - 1 ? '1px solid #1e1e1e' : 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <span style={{
              fontSize: 'clamp(52px, 6vw, 96px)',
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '-0.04em',
              lineHeight: 1,
            }}>
              {value}
            </span>
            <p style={{
              fontSize: 'clamp(12px, 1.1vw, 15px)',
              fontWeight: 400,
              color: '#5a5a5a',
              lineHeight: 1.6,
              maxWidth: '240px',
            }}>
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
