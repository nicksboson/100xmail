import React from 'react';

const steps = [
  {
    num: '01',
    title: 'Free Audit',
    text: 'We audit your current outreach and pipeline gaps. Free. Takes 20 minutes on a call.',
  },
  {
    num: '02',
    title: 'We Build',
    text: 'We build your lead list, set up your sending infrastructure, and write your email sequences.',
  },
  {
    num: '03',
    title: 'We Launch',
    text: 'We launch your campaign and you start seeing replies within the first week.',
  },
  {
    num: '04',
    title: 'We Optimize',
    text: 'We optimize weekly based on reply data and hand off a full CRM system that runs itself.',
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section style={{ paddingTop: '80px', paddingBottom: '120px' }}>
      {/* Heading */}
      <h2 style={{
        fontSize: 'clamp(28px, 3.5vw, 52px)',
        fontWeight: 700,
        letterSpacing: '-0.03em',
        color: '#ffffff',
        marginBottom: '64px',
      }}>
        How it works
      </h2>

      {/* Four steps horizontal grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '0',
        borderTop: '1px solid #1e1e1e',
      }}>
        {steps.map(({ num, title, text }, i) => (
          <div
            key={i}
            style={{
              padding: 'clamp(28px, 3.5vw, 56px) clamp(20px, 2.5vw, 40px)',
              borderRight: i < steps.length - 1 ? '1px solid #1e1e1e' : 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            <span style={{
              fontSize: 'clamp(36px, 4vw, 60px)',
              fontWeight: 700,
              color: '#222222',
              letterSpacing: '-0.04em',
              lineHeight: 1,
            }}>
              {num}
            </span>
            <h3 style={{
              fontSize: 'clamp(15px, 1.5vw, 20px)',
              fontWeight: 700,
              color: '#ffffff',
              letterSpacing: '-0.02em',
            }}>
              {title}
            </h3>
            <p style={{
              fontSize: 'clamp(12px, 1vw, 14px)',
              fontWeight: 400,
              color: '#5a5a5a',
              lineHeight: 1.65,
            }}>
              {text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
