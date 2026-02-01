import { useEffect, useRef } from 'react';

/**
 * CURSOR GLOW
 * 
 * Subtle golden radial glow that follows the cursor
 * Creates volumetric depth and cinematic feel
 * GPU-accelerated, lightweight
 */

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (glowRef.current) {
        // Use transform for GPU acceleration
        glowRef.current.style.left = `${e.clientX}px`;
        glowRef.current.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={glowRef}
      className="cursor-glow"
      style={{
        opacity: 0.8,
      }}
    />
  );
}
