import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const services = [
  {
    num: '01',
    tags: ['500+ leads', '1-2w'],
    title: 'Lead Capture Email Systems',
    desc: 'We build cold email campaigns that land in inboxes, reach the right people, and turn strangers into booked calls.',
    bg: '#0e0e0e',
  },
  {
    num: '02',
    tags: ['2-4w', 'Full setup'],
    title: 'CRM Engine Building',
    desc: 'A proper CRM built around your sales process. No bloat. Just a clean system your team will actually use every day.',
    bg: '#111111',
  },
  {
    num: '03',
    tags: ['1-2w', 'Plug and play'],
    title: 'AI Assisted CRMs',
    desc: 'We layer AI into your CRM so it qualifies leads, drafts follow-ups, and flags hot prospects automatically.',
    bg: '#0e0e0e',
  },
  {
    num: '04',
    tags: ['1w', 'Ongoing'],
    title: 'Working Automations',
    desc: 'Cold email sequences, follow-ups, lead routing - all automated. Set it up once and let it run while you focus on closing.',
    bg: '#111111',
  },
  {
    num: '05',
    tags: ['2-3w', 'Monthly'],
    title: 'Content Automations',
    desc: 'Automated content pipelines that keep your brand visible to prospects across email and LinkedIn without adding to your workload.',
    bg: '#0e0e0e',
  },
];

export const Services: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-75%']);

  const CARD_W = 'clamp(280px, 85vw, 480px)';
  const CARD_H = 'clamp(320px, 60vh, 520px)';

  return (
    <section id="services" ref={targetRef} style={{ position: 'relative', height: '420vh' }}>
      <div style={{
        position: 'sticky',
        top: 0,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        paddingTop: '80px',
        paddingLeft: 'clamp(24px, 5vw, 96px)',
        paddingRight: 'clamp(24px, 5vw, 96px)',
        overflow: 'hidden',
        backgroundColor: '#0a0a0a',
      }}>

        {/* Section header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px',
          marginBottom: '40px',
          flexShrink: 0,
        }}>
          <h2 style={{
            fontSize: 'clamp(24px, 3vw, 44px)',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}>
            <span style={{ color: '#ffffff' }}>Services </span>
            <span style={{ color: '#444444' }}>and Results</span>
          </h2>
          <div style={{ flex: 1, height: '1px', backgroundColor: '#222' }} />
        </div>

        {/* Horizontal scrolling cards */}
        <motion.div
          style={{
            x,
            display: 'flex',
            gap: '12px',
            alignItems: 'stretch',
            flexShrink: 0,
            willChange: 'transform',
          }}
        >
          {services.map((service, index) => (
            <div
              key={index}
              style={{
                width: CARD_W,
                height: CARD_H,
                minWidth: CARD_W,
                backgroundColor: service.bg,
                border: '1px solid #1a1a1a',
                padding: 'clamp(20px, 2.5vw, 40px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                flexShrink: 0,
                position: 'relative',
              }}
            >
              {/* Top row: tags + number */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', maxWidth: '60%' }}>
                  {service.tags.map((tag, i) => (
                    <span
                      key={i}
                      style={{
                        padding: '4px 10px',
                        backgroundColor: '#1c1c1c',
                        color: '#6b6b6b',
                        fontSize: '10px',
                        fontWeight: 500,
                        borderRadius: '999px',
                        letterSpacing: '0.04em',
                        border: '1px solid #252525',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span style={{
                  fontSize: 'clamp(60px, 7vw, 96px)',
                  fontWeight: 500,
                  color: '#1c1c1c',
                  lineHeight: 1,
                  letterSpacing: '-0.04em',
                }}>
                  {service.num}
                </span>
              </div>

              {/* Bottom: title + desc */}
              <div>
                <h3 style={{
                  fontSize: 'clamp(18px, 2vw, 28px)',
                  fontWeight: 700,
                  color: '#ffffff',
                  letterSpacing: '-0.02em',
                  marginBottom: '10px',
                }}>
                  {service.title}
                </h3>
                <p style={{
                  fontSize: 'clamp(12px, 1.1vw, 15px)',
                  fontWeight: 400,
                  color: '#6b6b6b',
                  lineHeight: 1.55,
                  maxWidth: '85%',
                }}>
                  {service.desc}
                </p>
              </div>
            </div>
          ))}

          {/* Dotted terminator */}
          <div style={{
            width: 'clamp(60px, 8vw, 120px)',
            height: CARD_H,
            minWidth: '80px',
            flexShrink: 0,
            backgroundImage: 'radial-gradient(circle, #2a2a2a 1px, transparent 1px)',
            backgroundSize: '14px 14px',
          }} />
        </motion.div>

      </div>
    </section>
  );
};
