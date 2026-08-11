import React, { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { Header } from './Header';

interface LayoutProps {
  children: React.ReactNode;
  noPaddingTop?: boolean;
}

let lenisInitialized = false;

export const Layout: React.FC<LayoutProps> = ({ children, noPaddingTop }) => {
  useEffect(() => {
    if (lenisInitialized) return;
    lenisInitialized = true;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisInitialized = false;
    };
  }, []);

  return (
    <div style={{
      backgroundColor: '#0a0a0a',
      color: '#fff',
      position: 'relative',
    }}>
      {!noPaddingTop && <Header />}
      <div style={{
        paddingLeft: 'clamp(24px, 5vw, 96px)',
        paddingRight: 'clamp(24px, 5vw, 96px)',
        paddingTop: noPaddingTop ? '0' : '120px',
      }}>
        {children}
      </div>
    </div>
  );
};
