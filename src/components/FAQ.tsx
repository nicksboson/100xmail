import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: 'How long does it take to see results?',
    answer: 'We typically launch campaigns within 7-14 days. Once live, you can expect to start seeing replies and booked calls within the first week of sending. The system fully matures by month two.',
  },
  {
    question: 'Will cold email burn our main domain?',
    answer: 'No. We never send from your primary domain. We purchase and warm up secondary domains (e.g., getyourcompany.com) specifically for outreach to protect your main domain\'s reputation.',
  },
  {
    question: 'Do you provide the lead lists or do we need to?',
    answer: 'We handle the lead sourcing entirely. We scrape, verify, and clean data based on your Ideal Customer Profile (ICP) to ensure we are only targeting decision-makers who actually need your offer.',
  },
  {
    question: 'What happens if we don\'t get any replies?',
    answer: 'Our pilot model means you aren\'t locked into a massive retainer right away. We constantly A/B test subject lines, angles, and offers. If an angle isn\'t converting, we pivot quickly until we find the winning combination.',
  },
  {
    question: 'Can we scale the volume once the campaign is running?',
    answer: 'Yes. Once we find a winning message-market fit, we can easily scale by adding more sending accounts and domains without sacrificing deliverability or personalization.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleOpen = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section style={{ paddingTop: '80px', paddingBottom: '120px' }}>
      {/* Heading */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '32px',
        marginBottom: '48px',
      }}>
        <h2 style={{
          fontSize: 'clamp(24px, 3vw, 44px)',
          fontWeight: 700,
          letterSpacing: '-0.03em',
          color: '#ffffff',
          whiteSpace: 'nowrap',
          flexShrink: 0,
        }}>
          Frequently Asked Questions
        </h2>
        <div style={{ flex: 1, height: '1px', backgroundColor: '#222' }} />
      </div>

      {/* Accordion list */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={i}>
              <button
                onClick={() => toggleOpen(i)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '32px 0',
                  borderTop: '1px solid #1e1e1e',
                  backgroundColor: 'transparent',
                  borderLeft: 'none',
                  borderRight: 'none',
                  borderBottom: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span style={{
                  fontSize: 'clamp(16px, 1.8vw, 24px)',
                  fontWeight: 500,
                  letterSpacing: '-0.01em',
                  color: isOpen ? '#ffffff' : '#888888',
                  transition: 'color 0.2s',
                }}>
                  {faq.question}
                </span>
                <span style={{
                  fontSize: '24px',
                  color: isOpen ? '#ffffff' : '#444',
                  transition: 'color 0.2s, transform 0.3s',
                  transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                  flexShrink: 0,
                  marginLeft: '24px',
                  fontWeight: 300,
                  lineHeight: 1,
                }}>
                  +
                </span>
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p style={{
                      paddingBottom: '32px',
                      fontSize: 'clamp(14px, 1.2vw, 16px)',
                      color: '#6b6b6b',
                      lineHeight: 1.6,
                      maxWidth: '80%',
                    }}>
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
        <div style={{ height: '1px', backgroundColor: '#1e1e1e' }} />
      </div>
    </section>
  );
};
