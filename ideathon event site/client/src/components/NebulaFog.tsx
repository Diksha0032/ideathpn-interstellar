import { useEffect, useRef } from 'react';

/**
 * NEBULA FOG SYSTEM
 * 
 * Volumetric deep-space nebula with:
 * - Multi-layer gradients (purple, blue, cyan, gold)
 * - Slow organic drift
 * - Scroll parallax
 * - Golden cosmic dust particles
 * - Soft atmospheric depth
 * 
 * Creates the feeling of floating inside a stellar nebula
 */

export function NebulaFog() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      scrollRef.current = window.scrollY;
      if (containerRef.current) {
        // Parallax effect on nebula layers
        const parallaxAmount = scrollRef.current * 0.05;
        containerRef.current.style.transform = `translateY(${parallaxAmount}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Main Nebula Container */}
      <div
        ref={containerRef}
        className="fixed inset-0 pointer-events-none z-[1] overflow-hidden"
      >
        {/* Deep Space Nebula - Layer 1 (Deepest) */}
        <div
          className="absolute inset-0 animate-nebula-drift-slow"
          style={{
            background: `
              radial-gradient(ellipse 1200px 800px at 20% 30%, rgba(70, 100, 140, 0.08), transparent 60%),
              radial-gradient(ellipse 1000px 600px at 80% 70%, rgba(60, 120, 160, 0.06), transparent 50%)
            `,
            filter: 'blur(120px)',
            opacity: 0.7,
          }}
        />

        {/* Mid-Space Nebula - Layer 2 */}
        <div
          className="absolute inset-0 animate-nebula-drift-medium"
          style={{
            background: `
              radial-gradient(ellipse 900px 700px at 60% 40%, rgba(85, 120, 155, 0.1), transparent 55%),
              radial-gradient(ellipse 800px 500px at 30% 80%, rgba(100, 160, 190, 0.08), transparent 50%)
            `,
            filter: 'blur(100px)',
            opacity: 0.6,
            animationDelay: '40s',
          }}
        />

        {/* Near-Space Nebula - Layer 3 (Cyan/Teal Tint) */}
        <div
          className="absolute inset-0 animate-nebula-drift-fast"
          style={{
            background: `
              radial-gradient(ellipse 700px 500px at 50% 50%, rgba(107, 197, 210, 0.04), transparent 50%),
              radial-gradient(ellipse 600px 400px at 80% 20%, rgba(130, 180, 200, 0.03), transparent 45%)
            `,
            filter: 'blur(80px)',
            opacity: 0.5,
            animationDelay: '80s',
          }}
        />

        {/* Cosmic Dust Layer */}
        <div
          className="absolute inset-0 animate-cosmic-dust"
          style={{
            background: `
              radial-gradient(circle at 40% 60%, rgba(107, 197, 210, 0.02), transparent 40%),
              radial-gradient(circle at 70% 30%, rgba(150, 190, 200, 0.015), transparent 35%)
            `,
            filter: 'blur(60px)',
            mixBlendMode: 'screen',
          }}
        />
      </div>

      {/* Volumetric Light Rays */}
      <div className="fixed inset-0 pointer-events-none z-[2] overflow-hidden">
        {/* Horizontal light sweep */}
        <div
          className="absolute top-1/4 left-0 right-0 h-[2px] animate-light-sweep"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255, 215, 0, 0.3), transparent)',
            filter: 'blur(8px)',
            opacity: 0.4,
          }}
        />

        {/* Vertical light beam */}
        <div
          className="absolute top-0 left-1/3 w-[2px] h-full animate-light-beam-vertical"
          style={{
            background: 'linear-gradient(180deg, transparent, rgba(255, 215, 0, 0.2), transparent)',
            filter: 'blur(10px)',
            opacity: 0.3,
          }}
        />
      </div>

      {/* Orbital Ring / Wormhole Arc */}
      <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
        <svg
          className="absolute top-0 right-0 w-[1200px] h-[1200px] -translate-y-1/3 translate-x-1/3 animate-orbital-rotation"
          viewBox="0 0 1200 1200"
          style={{ opacity: 0.15 }}
        >
          <defs>
            <linearGradient id="orbitalGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255, 215, 0, 0)" />
              <stop offset="30%" stopColor="rgba(255, 215, 0, 0.4)" />
              <stop offset="70%" stopColor="rgba(255, 215, 0, 0.4)" />
              <stop offset="100%" stopColor="rgba(255, 215, 0, 0)" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="8" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <ellipse
            cx="600"
            cy="600"
            rx="450"
            ry="200"
            fill="none"
            stroke="url(#orbitalGradient)"
            strokeWidth="3"
            filter="url(#glow)"
            transform="rotate(-25 600 600)"
          />
          <ellipse
            cx="600"
            cy="600"
            rx="480"
            ry="220"
            fill="none"
            stroke="url(#orbitalGradient)"
            strokeWidth="1.5"
            opacity="0.5"
            filter="url(#glow)"
            transform="rotate(-25 600 600)"
          />
        </svg>
      </div>

      {/* Energy Arcs */}
      <svg className="fixed bottom-0 left-0 w-full h-64 pointer-events-none z-[1]" style={{ opacity: 0.1 }}>
        <defs>
          <linearGradient id="arcGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 215, 0, 0.3)" />
            <stop offset="100%" stopColor="rgba(255, 215, 0, 0)" />
          </linearGradient>
        </defs>
        <path
          d="M 0 200 Q 400 50, 800 200 T 1600 200"
          fill="none"
          stroke="url(#arcGradient)"
          strokeWidth="2"
          className="animate-energy-pulse"
        />
      </svg>
    </>
  );
}
