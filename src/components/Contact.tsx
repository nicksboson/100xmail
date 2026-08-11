import React from 'react';

export const Contact: React.FC = () => {
  const [hovered, setHovered] = React.useState<string | null>(null);

  const ctaBlocks = [
    { label: 'Book a Call', href: 'https://cal.com/nikhil-garkoti-irrt5l/30min', bg: '#111111', hoverBg: '#161616' },
    { label: 'Send an Email', href: 'mailto:garkotinikhil247@gmail.com', bg: '#181818', hoverBg: '#1d1d1d' },
  ];

  return (
    <section id="contact" style={{
      paddingTop: '100px',
      paddingBottom: '0',
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      justifyContent: 'space-between',
      position: 'relative',
      zIndex: 10,
    }}>
      <div>
        {/* Headline */}
        <h2 className="mb-[80px] md:mb-[160px]" style={{
          fontSize: 'clamp(64px, 9vw, 140px)',
          fontWeight: 800,
          lineHeight: 0.88,
          letterSpacing: '-0.04em',
        }}>
          <span style={{ color: '#444444', display: 'block' }}>
            Let's <span style={{ fontFamily: '"Times New Roman", Times, serif', fontStyle: 'italic', fontWeight: 400 }}>Build</span> Your
          </span>
          <span style={{ color: '#ffffff', display: 'block' }}>
            <span style={{ fontFamily: '"Times New Roman", Times, serif', fontStyle: 'italic', fontWeight: 400 }}>Pipeline</span>
          </span>
        </h2>

        {/* Supporting text */}
        <p style={{
          fontSize: 'clamp(14px, 1.5vw, 20px)',
          fontWeight: 400,
          color: '#6b6b6b',
          lineHeight: 1.65,
          letterSpacing: '-0.01em',
          marginBottom: '32px',
          maxWidth: '400px',
        }}>
          Ready to stop waiting for referrals and start building a system that brings clients to you every month?
          Book a free 20-minute audit call. No pitch. No pressure.
          Just honest advice on what will work for your business.
        </p>

        {/* CTA blocks */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          width: '100%',
          minHeight: '120px',
        }}>
          {ctaBlocks.map(({ label, href, bg, hoverBg }) => (
            <a
              key={label}
              href={href}
              onMouseEnter={() => setHovered(label)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                backgroundColor: hovered === label ? hoverBg : bg,
                color: '#ffffff',
                fontSize: '14px',
                fontWeight: 500,
                letterSpacing: '0.01em',
                transition: 'background-color 0.25s, transform 0.2s',
                transform: hovered === label ? 'translateY(-1px)' : 'none',
                cursor: 'pointer',
                textDecoration: 'none',
              }}
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: '48px',
        paddingBottom: '32px',
        marginTop: '48px',
      }}>
        <span style={{
          fontSize: '11px',
          color: '#444444',
          fontWeight: 400,
          letterSpacing: '0.06em',
        }}>
          100xmail, 2026
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        </div>
      </div>
    </section>
  );
};
