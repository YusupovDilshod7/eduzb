import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  color: string;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
}

export const CursorTrail: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const coreRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const particlesRef = useRef<Particle[]>([]);
  const requestRef = useRef<number | null>(null);
  const lastPosRef = useRef({ x: -200, y: -200 });
  const mousePosRef = useRef({ x: -200, y: -200 });
  const isVisibleRef = useRef(false);

  const colors = [
    'rgba(16, 185, 129, ',  // Emerald Green
    'rgba(52, 211, 153, ',  // Light Mint Green
    'rgba(110, 231, 183, ', // Soft Pastel Green
  ];

  useEffect(() => {
    // Disable on coarse touch devices for max mobile speed
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      mousePosRef.current = { x: e.clientX, y: e.clientY };

      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        if (containerRef.current) {
          containerRef.current.style.opacity = '1';
        }
      }

      // Direct DOM manipulation for zero React state re-renders
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${e.clientX - 140}px, ${e.clientY - 140}px, 0)`;
      }
      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${e.clientX - 24}px, ${e.clientY - 24}px, 0)`;
      }

      const dx = e.clientX - lastPosRef.current.x;
      const dy = e.clientY - lastPosRef.current.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 8) {
        // Spawn subtle soft particles
        const count = Math.min(Math.floor(dist / 8), 3);
        for (let i = 0; i < count; i++) {
          const colorBase = colors[Math.floor(Math.random() * colors.length)];
          particlesRef.current.push({
            x: e.clientX + (Math.random() - 0.5) * 16,
            y: e.clientY + (Math.random() - 0.5) * 16,
            size: Math.random() * 8 + 3,
            color: colorBase,
            vx: (Math.random() - 0.5) * 0.5 + dx * 0.01,
            vy: (Math.random() - 0.5) * 0.5 + dy * 0.01,
            alpha: 0.35,
            decay: Math.random() * 0.015 + 0.008,
          });
        }
        lastPosRef.current = { x: e.clientX, y: e.clientY };
      }
    };

    const handleMouseLeave = () => {
      isVisibleRef.current = false;
      if (containerRef.current) {
        containerRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Optimized Canvas animation loop
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const animate = () => {
      if (particlesRef.current.length > 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = particlesRef.current.length - 1; i >= 0; i--) {
          const p = particlesRef.current[i];
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= p.decay;

          if (p.alpha <= 0) {
            particlesRef.current.splice(i, 1);
            continue;
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${p.alpha})`;
          ctx.fill();
        }
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden transition-opacity duration-300 opacity-0"
    >
      {/* Particle trail canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Optimized GPU accelerated ambient aura trailing cursor */}
      <div
        ref={auraRef}
        className="absolute w-[280px] h-[280px] rounded-full blur-[60px] opacity-30 dark:opacity-20 mix-blend-screen pointer-events-none will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(52,211,153,0.35) 0%, rgba(16,185,129,0.15) 50%, transparent 80%)',
          transform: 'translate3d(-300px, -300px, 0)',
        }}
      />

      {/* Core glow */}
      <div
        ref={coreRef}
        className="absolute w-12 h-12 rounded-full blur-[12px] opacity-50 pointer-events-none bg-gradient-to-tr from-emerald-400 to-teal-300 shadow-md shadow-emerald-500/20 will-change-transform"
        style={{
          transform: 'translate3d(-100px, -100px, 0)',
        }}
      />
    </div>
  );
};

