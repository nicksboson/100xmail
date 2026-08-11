import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const team = [
  {
    name: 'Nikhil',
    role: 'Growth & Email Strategist',
    context: 'Growth Freelancer · Akalan AI',
    bio: 'Runs cold email campaigns, content pipelines, and outreach systems. Built the infrastructure that took Akalan AI from 0 to 500 users in 7 days.',
  },
  {
    name: 'Saksham',
    role: 'Lead Capture Specialist',
    context: 'Lead Capturing Freelancer',
    bio: 'Builds and manages lead capture systems, list building, and the front-end of every outreach pipeline. Obsessed with getting the right name in front of the right person.',
  },
];

export const Experience: React.FC = () => {
  const [hoveredLink, setHoveredLink] = React.useState<string | null>(null);
  const [hoveredMember, setHoveredMember] = React.useState<number | null>(null);
  const textRef = React.useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 75%", "end 30%"]
  });

  const color1 = useTransform(scrollYProgress, [0, 0.4], ['#2e2e2e', '#ffffff']);
  const color2 = useTransform(scrollYProgress, [0.4, 0.8], ['#2e2e2e', '#ffffff']);
  const color3 = useTransform(scrollYProgress, [0.7, 1.0], ['#4a4a4a', '#ffffff']);

  return (
    <section id="about" style={{ paddingTop: '80px', paddingBottom: '120px' }}>

      {/* Section heading */}
      <div ref={textRef} style={{ marginBottom: '72px', maxWidth: '85%' }}>
        <motion.h2 style={{
          fontSize: 'clamp(32px, 4.5vw, 68px)',
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: '-0.03em',
          color: color1,
          margin: 0,
        }}>
          We have hands-on<br />
          growth experience.
        </motion.h2>
        <motion.p style={{
          fontSize: 'clamp(32px, 4.5vw, 68px)',
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: '-0.03em',
          color: color2,
          marginTop: 0,
        }}>
          building systems that<br />
          actually move numbers.
        </motion.p>
      </div>

      {/* Two columns: left description + links, right team table */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: '40px',
      }}>

        {/* Left: paragraph + links */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '40px',
          maxWidth: '320px',
          flexShrink: 0,
          paddingTop: '12px',
        }}>
          <motion.p style={{
            fontSize: '14px',
            fontWeight: 400,
            color: color3,
            lineHeight: 1.75,
            letterSpacing: '0.01em',
          }}>
            We are a two-person agency. Nikhil handles outreach, email copy, and content systems. Saksham handles lead lists, data capture, and pipeline infrastructure.<br /><br />
            Together we built the system that took Akalan AI from 0 to 500 users in 7 days. That is how 100xmail was born.
          </motion.p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              { label: 'Book a Call', href: 'https://cal.com/nikhil-garkoti-irrt5l/30min' },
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
                  letterSpacing: '0.06em',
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

        {/* Right: team table */}
        <div style={{ flex: 1, maxWidth: '640px' }}>
          {team.map((member, i) => {
            const isHovered = hoveredMember === i;
            return (
              <div 
                key={i}
                onMouseEnter={() => setHoveredMember(i)}
                onMouseLeave={() => setHoveredMember(null)}
                style={{ cursor: 'default' }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    padding: '28px 0 8px',
                    borderTop: '1px solid #1e1e1e',
                  }}
                >
                  {/* Name + context */}
                  <div style={{ width: '50%' }}>
                    <div style={{
                      fontSize: 'clamp(16px, 1.6vw, 22px)',
                      fontWeight: 700,
                      color: isHovered ? '#ffffff' : '#9a9a9a',
                      letterSpacing: '-0.02em',
                      marginBottom: '4px',
                      transition: 'color 0.3s ease',
                    }}>
                      {member.name}
                    </div>
                    <div style={{
                      fontSize: '11px',
                      fontWeight: 400,
                      color: isHovered ? '#ffffff' : '#3d3d3d',
                      letterSpacing: '0.02em',
                      transition: 'color 0.3s ease',
                    }}>
                      {member.context}
                    </div>
                  </div>

                  {/* Role */}
                  <div style={{
                    width: '50%',
                    fontSize: 'clamp(12px, 1.2vw, 16px)',
                    fontWeight: 400,
                    color: isHovered ? '#ffffff' : '#6b6b6b',
                    paddingTop: '2px',
                    textAlign: 'right',
                    transition: 'color 0.3s ease',
                  }}>
                    {member.role}
                  </div>
                </div>

                {/* Bio line */}
                <div style={{
                  paddingBottom: '20px',
                  paddingLeft: '0',
                }}>
                  <p style={{
                    fontSize: '12px',
                    fontWeight: 400,
                    color: isHovered ? '#ffffff' : '#3a3a3a',
                    lineHeight: 1.6,
                    maxWidth: '420px',
                    transition: 'color 0.3s ease',
                  }}>
                    {member.bio}
                  </p>
                </div>
              </div>
            );
          })}
          <div style={{ height: '1px', backgroundColor: '#1e1e1e' }} />
        </div>
      </div>
    </section>
  );
};
