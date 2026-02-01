import { useEffect, useRef, useState } from 'react';

/**
 * INTERSTELLAR BACKGROUND SYSTEM
 * 
 * A cinematic deep-space atmosphere layer with:
 * - Multi-depth star fields with parallax
 * - Large celestial bodies (planets, orbital rings)
 * - Volumetric nebula gradients
 * - Mouse-reactive parallax
 * - Scroll parallax
 * - Performance-optimized (single canvas, GPU transforms)
 * 
 * Target: Interstellar (2014) / NASA control room aesthetic
 * Philosophy: Astronomical scale, not decoration
 */

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  depth: number; // 1-3 (far to near)
  twinkleSpeed: number;
  twinklePhase: number;
  shouldTwinkle: boolean; // Only 10-15% of stars twinkle
  twinkleIntensity: number; // Subtle variation per star
  isGemStar: boolean; // 3-5% are rare gem stars
  gemSparkleDelay: number; // Random long delay between sparkles (30-90s)
  lastSparkleTime: number; // Track when last sparkle occurred
}

interface Planet {
  x: number;
  y: number;
  radius: number;
  color: string;
  glowColor: string;
  speed: number;
  depth: number;
}

export function InterstellarBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const planetsRef = useRef<Planet[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Resize handler
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initializeStars();
      initializePlanets();
    };

    // Initialize star field with 3 depth layers
    const initializeStars = () => {
      const count = Math.min(Math.floor((canvas.width * canvas.height) / 8000), 300);
      starsRef.current = [];

      for (let i = 0; i < count; i++) {
        const depth = Math.random() < 0.6 ? 1 : (Math.random() < 0.7 ? 2 : 3);
        const shouldTwinkle = Math.random() < 0.12; // Only 12% of stars twinkle
        const isGemStar = Math.random() < 0.04; // Only 4% are rare gem stars
        
        starsRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: depth === 1 ? 0.5 : (depth === 2 ? 1 : 1.5),
          opacity: depth === 1 ? 0.3 : (depth === 2 ? 0.5 : 0.7),
          depth,
          shouldTwinkle: shouldTwinkle && !isGemStar, // Gem stars don't also twinkle
          // Realistic twinkle: very slow, subtle, randomized
          twinkleSpeed: shouldTwinkle && !isGemStar ? (0.5 + Math.random() * 0.25) : 0,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleIntensity: shouldTwinkle && !isGemStar ? (0.03 + Math.random() * 0.05) : 0, // 3-8% variation
          // Gem star properties - rare, non-repeating sparkles
          isGemStar,
          gemSparkleDelay: isGemStar ? (30000 + Math.random() * 60000) : 0, // 30-90 seconds between sparkles
          lastSparkleTime: isGemStar ? -(Math.random() * 60000) : 0, // Stagger initial sparkles
        });
      }
    };

    // Initialize celestial bodies
    const initializePlanets = () => {
      planetsRef.current = [
        // Large purple gas giant (partially off-screen right)
        {
          x: canvas.width * 1.15,
          y: canvas.height * 0.3,
          radius: 350,
          color: 'rgba(120, 90, 170, 0.65)', // Stronger presence
          glowColor: 'rgba(140, 110, 200, 0.35)', // More visible atmosphere
          speed: 0.00005,
          depth: 0.1,
        },
        // Small icy blue planet (bottom left)
        {
          x: canvas.width * 0.15,
          y: canvas.height * 0.7,
          radius: 80,
          color: 'rgba(90, 140, 180, 0.55)', // Stronger presence
          glowColor: 'rgba(110, 160, 200, 0.25)', // More visible atmosphere
          speed: 0.0001,
          depth: 0.05,
        },
        // Medium orange-tinted planet (top left, distant)
        {
          x: canvas.width * 0.08,
          y: canvas.height * 0.15,
          radius: 120,
          color: 'rgba(180, 130, 100, 0.45)',
          glowColor: 'rgba(200, 150, 120, 0.2)',
          speed: 0.00007,
          depth: 0.03,
        },
        // Tiny distant planet (middle right)
        {
          x: canvas.width * 0.85,
          y: canvas.height * 0.55,
          radius: 45,
          color: 'rgba(140, 160, 140, 0.4)',
          glowColor: 'rgba(160, 180, 160, 0.15)',
          speed: 0.00012,
          depth: 0.02,
        },
      ];
    };

    // Mouse parallax
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };

    // Scroll parallax
    const handleScroll = () => {
      scrollRef.current = window.scrollY;
    };

    // Draw star with glow
    const drawStar = (star: Star, time: number, mouseX: number, mouseY: number, scrollY: number) => {
      const parallaxX = mouseX * star.depth * 5;
      const parallaxY = mouseY * star.depth * 5 + scrollY * (star.depth * 0.05);
      
      const x = star.x + parallaxX;
      const y = star.y + parallaxY;

      // Base opacity
      let opacity = star.opacity;
      let glowRadius = star.size * 3;
      let coreSize = star.size;

      // Subtle twinkle effect - only for selected stars
      if (star.shouldTwinkle) {
        const twinkle = Math.sin(time * 0.001 * star.twinkleSpeed + star.twinklePhase) * star.twinkleIntensity;
        opacity = star.opacity * (1 + twinkle);
      }

      // Gem star sparkle effect - rare, brief, intense
      if (star.isGemStar) {
        const timeSinceLastSparkle = time - star.lastSparkleTime;
        
        // Check if it's time for a new sparkle
        if (timeSinceLastSparkle > star.gemSparkleDelay) {
          star.lastSparkleTime = time;
          // Randomize next sparkle delay (30-90 seconds)
          star.gemSparkleDelay = 30000 + Math.random() * 60000;
        }

        // Sparkle animation (1.5 second duration)
        const sparkleDuration = 1500;
        const sparkleProgress = Math.min(1, timeSinceLastSparkle / sparkleDuration);

        if (sparkleProgress < 1) {
          // Fast rise, slow fall (like light catching a diamond)
          let sparkleIntensity: number;
          if (sparkleProgress < 0.2) {
            // Quick burst up (0-0.2)
            sparkleIntensity = sparkleProgress / 0.2;
          } else if (sparkleProgress < 0.4) {
            // Peak hold (0.2-0.4)
            sparkleIntensity = 1;
          } else {
            // Smooth fade (0.4-1.0)
            sparkleIntensity = 1 - ((sparkleProgress - 0.4) / 0.6);
          }

          // Apply sparkle effects
          const maxBrightnessBoost = 3.5; // 350% brightness spike
          const maxScaleBoost = 1.8; // 180% scale-up
          
          opacity = star.opacity + (sparkleIntensity * maxBrightnessBoost);
          coreSize = star.size * (1 + sparkleIntensity * (maxScaleBoost - 1));
          glowRadius = coreSize * (3 + sparkleIntensity * 2); // Expanded glow during sparkle
        }
      }

      // Glow (outer radial gradient)
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, glowRadius);
      gradient.addColorStop(0, `rgba(255, 240, 200, ${Math.min(1, opacity * 0.8)})`);
      gradient.addColorStop(0.5, `rgba(255, 220, 150, ${Math.min(1, opacity * 0.3)})`);
      gradient.addColorStop(1, 'rgba(255, 215, 0, 0)');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      // Core (bright center)
      ctx.fillStyle = `rgba(255, 250, 240, ${Math.min(1, opacity)})`;
      ctx.beginPath();
      ctx.arc(x, y, coreSize, 0, Math.PI * 2);
      ctx.fill();
    };

    // Draw planet with realistic lighting and atmospheric effects
    const drawPlanet = (planet: Planet, time: number, mouseX: number, mouseY: number) => {
      const parallaxX = mouseX * planet.depth * 20;
      const parallaxY = mouseY * planet.depth * 20;
      
      const angle = time * planet.speed;
      const orbitX = Math.cos(angle) * 50;
      const orbitY = Math.sin(angle) * 20;

      const x = planet.x + orbitX + parallaxX;
      const y = planet.y + orbitY + parallaxY;

      // Light source direction (top-left)
      const lightX = x - planet.radius * 0.4;
      const lightY = y - planet.radius * 0.4;

      // === LAYER 1: Extended Atmospheric Glow (Outer) ===
      const atmosphereGradient = ctx.createRadialGradient(x, y, planet.radius * 0.9, x, y, planet.radius * 2.2);
      atmosphereGradient.addColorStop(0, planet.glowColor.replace(/[\d.]+\)/, '0.25)'));
      atmosphereGradient.addColorStop(0.3, planet.glowColor.replace(/[\d.]+\)/, '0.15)'));
      atmosphereGradient.addColorStop(0.7, planet.glowColor.replace(/[\d.]+\)/, '0.05)'));
      atmosphereGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = atmosphereGradient;
      ctx.beginPath();
      ctx.arc(x, y, planet.radius * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // === LAYER 2: Planet Base with Directional Lighting ===
      // Main sphere gradient (light from top-left)
      const baseGradient = ctx.createRadialGradient(
        lightX,
        lightY,
        planet.radius * 0.1,
        x,
        y,
        planet.radius * 1.1
      );
      
      // Light side (higher opacity, brighter)
      baseGradient.addColorStop(0, planet.color.replace(/[\d.]+\)/, '0.85)'));
      baseGradient.addColorStop(0.3, planet.color.replace(/[\d.]+\)/, '0.75)'));
      baseGradient.addColorStop(0.6, planet.color);
      // Dark side (lower opacity, dimmer)
      baseGradient.addColorStop(0.85, planet.color.replace(/[\d.]+\)/, '0.3)'));
      baseGradient.addColorStop(1, planet.color.replace(/[\d.]+\)/, '0.15)'));
      
      ctx.fillStyle = baseGradient;
      ctx.beginPath();
      ctx.arc(x, y, planet.radius, 0, Math.PI * 2);
      ctx.fill();

      // === LAYER 3: Surface Texture / Cloud Layer ===
      // Subtle noise-like gradient for surface detail
      const textureGradient = ctx.createRadialGradient(
        x - planet.radius * 0.2,
        y - planet.radius * 0.15,
        planet.radius * 0.2,
        x,
        y,
        planet.radius * 0.9
      );
      textureGradient.addColorStop(0, 'rgba(255, 255, 255, 0.06)');
      textureGradient.addColorStop(0.4, 'rgba(255, 255, 255, 0.02)');
      textureGradient.addColorStop(0.7, 'rgba(0, 0, 0, 0.03)');
      textureGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = textureGradient;
      ctx.beginPath();
      ctx.arc(x, y, planet.radius, 0, Math.PI * 2);
      ctx.fill();

      // === LAYER 4: Terminator Line (Day/Night Shadow) ===
      // Strong shadow gradient from right to left (opposite of light)
      const terminatorGradient = ctx.createRadialGradient(
        x + planet.radius * 0.3,
        y + planet.radius * 0.2,
        planet.radius * 0.3,
        x,
        y,
        planet.radius
      );
      terminatorGradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
      terminatorGradient.addColorStop(0.4, 'rgba(0, 0, 0, 0.2)');
      terminatorGradient.addColorStop(0.7, 'rgba(0, 0, 0, 0.5)');
      terminatorGradient.addColorStop(1, 'rgba(0, 0, 0, 0.7)');
      
      ctx.fillStyle = terminatorGradient;
      ctx.beginPath();
      ctx.arc(x, y, planet.radius, 0, Math.PI * 2);
      ctx.fill();

      // === LAYER 5: Rim Light (Atmospheric Scattering on Edge) ===
      // Bright edge on the light side
      const rimLightGradient = ctx.createRadialGradient(
        lightX,
        lightY,
        planet.radius * 0.8,
        lightX,
        lightY,
        planet.radius * 1.05
      );
      rimLightGradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
      rimLightGradient.addColorStop(0.85, 'rgba(0, 0, 0, 0)');
      rimLightGradient.addColorStop(0.92, planet.glowColor.replace(/[\d.]+\)/, '0.3)'));
      rimLightGradient.addColorStop(1, planet.glowColor.replace(/[\d.]+\)/, '0.15)'));
      
      ctx.fillStyle = rimLightGradient;
      ctx.beginPath();
      ctx.arc(x, y, planet.radius, 0, Math.PI * 2);
      ctx.fill();

      // === LAYER 6: Specular Highlight (Light Reflection) ===
      // Small bright spot on the light side
      const specularGradient = ctx.createRadialGradient(
        lightX + planet.radius * 0.1,
        lightY + planet.radius * 0.1,
        0,
        lightX + planet.radius * 0.1,
        lightY + planet.radius * 0.1,
        planet.radius * 0.25
      );
      specularGradient.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
      specularGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.05)');
      specularGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      
      ctx.fillStyle = specularGradient;
      ctx.beginPath();
      ctx.arc(x, y, planet.radius, 0, Math.PI * 2);
      ctx.fill();

      // === LAYER 7: Inner Atmospheric Haze ===
      // Soft haze inside the atmosphere
      const hazeGradient = ctx.createRadialGradient(x, y, planet.radius * 0.7, x, y, planet.radius * 1.15);
      hazeGradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
      hazeGradient.addColorStop(0.7, 'rgba(0, 0, 0, 0)');
      hazeGradient.addColorStop(0.85, planet.glowColor.replace(/[\d.]+\)/, '0.1)'));
      hazeGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = hazeGradient;
      ctx.beginPath();
      ctx.arc(x, y, planet.radius * 1.15, 0, Math.PI * 2);
      ctx.fill();
    };

    // Animation loop
    const animate = (time: number) => {
      frameRef.current = requestAnimationFrame(animate);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const { x: mouseX, y: mouseY } = mouseRef.current;
      const scrollY = scrollRef.current;

      // Draw planets (back layer)
      planetsRef.current.forEach(planet => {
        drawPlanet(planet, time, mouseX, mouseY);
      });

      // Draw stars by depth (far to near)
      [1, 2, 3].forEach(depth => {
        starsRef.current
          .filter(s => s.depth === depth)
          .forEach(star => {
            drawStar(star, time, mouseX, mouseY, scrollY);
          });
      });
    };

    // Initialize
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    frameRef.current = requestAnimationFrame(animate);

    // Cleanup
    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
