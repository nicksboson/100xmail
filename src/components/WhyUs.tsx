import React from 'react';

const reasons = [
  {
    title: 'Inbox First',
    text: 'Every campaign starts with deliverability. Your emails actually land. No spam folders. No burned domains. Real inboxes, real replies.',
  },
  {
    title: 'Systems Not Luck',
    text: 'We do not just send emails and hope. We build the full engine - list, copy, CRM, automation - so results are repeatable every month.',
  },
  {
    title: 'Skin in the Game',
    text: 'We only win when you win. Our pilot model means you see results before you commit to a full retainer. Zero risk to start.',
  },
];

export const WhyUs: React.FC = () => {
  return (
    <section style={{ paddingTop: '80px', paddingBottom: '120px' }}>
      {/* Heading */}
      <h2 style={{
        fontSize: 'clamp(28px, 3.5vw, 52px)',
        fontWeight: 700,
        letterSpacing: '-0.03em',
        color: '#ffffff',
        marginBottom: '56px',
      }}>
        Why companies choose us
      </h2>

      {/* Three columns */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '12px',
      }}>
        {reasons.map(({ title, text }, i) => (
          <div
            key={i}
            style={{
              backgroundColor: '#0f0f0f',
              border: '1px solid #1e1e1e',
              padding: 'clamp(28px, 3vw, 48px)',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            <h3 style={{
              fontSize: 'clamp(16px, 1.6vw, 22px)',
              fontWeight: 700,
              color: '#ffffff',
              letterSpacing: '-0.02em',
            }}>
              {title}
            </h3>
            <p style={{
              fontSize: 'clamp(12px, 1.1vw, 15px)',
              fontWeight: 400,
              color: '#6b6b6b',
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
