import React from 'react';

export const Intro: React.FC = () => {
  const [hoveredLink, setHoveredLink] = React.useState<string | null>(null);

  return (
    <section style={{
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: '40px',
      paddingBottom: '120px',
    }}>
      {/* Left: paragraph + links */}
      <div style={{
        flex: '0 0 42%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        minHeight: '480px',
      }}>
        <p style={{
          fontSize: 'clamp(18px, 2.2vw, 32px)',
          fontWeight: 500,
          lineHeight: 1.35,
          letterSpacing: '-0.02em',
          color: '#ffffff',
          marginBottom: '64px',
        }}>
          Johnny helps startups and enterprises<br />
          create meaningful connections between<br />
          their products and customers. With a focus<br />
          on ethical practices, he streamlines<br />
          publishing workflows and empowers<br />
          businesses to achieve their goals while<br />
          fostering lasting customer engagement.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
          {[
            { label: 'BOOK A CALL', href: '#book' },
            { label: 'X', href: '#x' },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onMouseEnter={() => setHoveredLink(label)}
              onMouseLeave={() => setHoveredLink(null)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase' as const,
                color: hoveredLink === label ? '#6b6b6b' : '#ffffff',
                transition: 'color 0.2s',
              }}
            >
              {label}
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg"
                style={{ transform: hoveredLink === label ? 'translate(2px,-2px)' : 'none', transition: 'transform 0.2s' }}>
                <path d="M2 8L8 2M8 2H3M8 2V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          ))}
        </div>
      </div>

      {/* Right: portrait placeholder */}
      <div style={{
        flex: '0 0 50%',
        aspectRatio: '3/4',
        backgroundColor: '#0d0d0d',
        position: 'relative',
        overflow: 'hidden',
        maxHeight: '600px',
      }}>
        {/* Dark cinematic gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 65% 20%, rgba(60,60,60,0.3) 0%, transparent 60%)',
        }} />
        {/* Silhouette body */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '65%',
          height: '65%',
          backgroundColor: '#1a1a1a',
          borderRadius: '80px 80px 0 0',
        }} />
        {/* Head */}
        <div style={{
          position: 'absolute',
          top: '18%',
          left: '50%',
          transform: 'translateX(-30%)',
          width: '28%',
          height: '22%',
          backgroundColor: '#1e1e1e',
          borderRadius: '50%',
        }} />
      </div>
    </section>
  );
};
