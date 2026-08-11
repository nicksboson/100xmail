import React from 'react';
import { motion } from 'framer-motion';
import { ShaderBackground } from './ui/light-blue-plasma-shader-w-grain-interactive';

export const Hero: React.FC = () => {
  const [hoveredLink, setHoveredLink] = React.useState<string | null>(null);

  return (
    <section id="work" style={{ paddingTop: '48px', paddingBottom: '0', display: 'flex', flexDirection: 'column', position: 'relative', minHeight: '100vh' }}>

      {/* WebGL plasma shader — fills the hero section */}
      <div style={{
        position: 'absolute',
        top: '-120px',
        left: '50%',
        width: '100vw',
        height: 'calc(100% + 120px)',
        transform: 'translateX(-50%)',
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}>
        <ShaderBackground />
      </div>

      {/* All hero content sits above the shader */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column' }}>

      {/* Bubble card top-left */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', marginBottom: '80px' }}>
        {/* Icon/logo mark */}
        <img 
          src="/image.png" 
          alt="100xmail"
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            objectFit: 'cover',
            flexShrink: 0,
            border: '1px solid #2a2a2a',
          }}
        />

        <p style={{
          fontSize: '11px',
          lineHeight: 1.75,
          color: '#ffffff',
          fontWeight: 400,
          maxWidth: '280px',
          letterSpacing: '0.01em',
          paddingTop: '4px',
        }}>
          We help B2B companies fill their pipeline<br />
          through cold email, CRM systems,<br />
          and AI automation
        </p>
      </div>

      {/* Hero headline */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        style={{ marginBottom: '40px' }}
      >
        <h1 style={{
          fontSize: 'clamp(48px, 7.5vw, 110px)',
          fontWeight: 600,
          lineHeight: 0.9,
          letterSpacing: '-0.03em',
          margin: 0,
        }}>
          <span style={{ display: 'block', color: '#ffffff' }}>
            Cold Email <span style={{ fontFamily: '"Times New Roman", Times, serif', fontStyle: 'italic', fontWeight: 400 }}>Agency</span>
          </span>
          <span style={{ display: 'block' }}>
            <span style={{ color: '#ffffff', marginRight: '0.2em' }}>and</span>
            <span style={{ color: '#ffffff' }}>
              Lead <span style={{ fontFamily: '"Times New Roman", Times, serif', fontStyle: 'italic', fontWeight: 400 }}>Engine</span>
            </span>
          </span>
        </h1>
      </motion.div>

      {/* Metadata bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        fontSize: '10px',
        fontWeight: 500,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: '#6b6b6b',
        paddingTop: '12px',
        paddingBottom: '20px',
        marginBottom: '80px',
      }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#22c55e' }}>
          <span style={{
            width: '6px', height: '6px', borderRadius: '50%',
            backgroundColor: '#22c55e',
            display: 'inline-block',
          }} />
          <span>Available</span>
        </div>
      </div>

      {/* Bio paragraph + CTA */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '48px',
        paddingBottom: '120px',
        maxWidth: '80%',
        margin: '0 auto',
      }}>
        <motion.p style={{
          fontSize: 'clamp(16px, 1.8vw, 24px)',
          fontWeight: 500,
          lineHeight: 1.45,
          letterSpacing: '-0.01em',
          color: '#ffffff',
          textAlign: 'center',
          margin: 0,
        }}>
          100xmail builds <span style={{ fontFamily: '"Times New Roman", Times, serif', fontStyle: 'italic', fontWeight: 400 }}>cold email systems</span> and <span style={{ fontFamily: '"Times New Roman", Times, serif', fontStyle: 'italic', fontWeight: 400 }}>lead pipelines</span> for B2B companies.<br />
          Together we make sure your pipeline <span style={{ fontFamily: '"Times New Roman", Times, serif', fontStyle: 'italic', fontWeight: 400 }}>never runs dry</span>.
        </motion.p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
          {[
            { label: 'BOOK A CALL', href: 'https://cal.com/nikhil-garkoti-irrt5l/30min' },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onMouseEnter={() => setHoveredLink(label)}
              onMouseLeave={() => setHoveredLink(null)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase' as const,
                color: hoveredLink === label ? '#6b6b6b' : '#ffffff',
                transition: 'color 0.2s',
                textDecoration: 'none',
              }}
            >
              {label}
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none"
                style={{ transform: hoveredLink === label ? 'translate(2px,-2px)' : 'none', transition: 'transform 0.2s' }}>
                <path d="M2 8L8 2M8 2H3M8 2V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          ))}
        </div>
      </div>
      </div>{/* end content wrapper */}

    </section>
  );
};
