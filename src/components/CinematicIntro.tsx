import React, { useEffect, useRef, useState } from 'react';
import { Film } from 'lucide-react';

interface CinematicIntroProps {
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stage, setStage] = useState<'darkness' | 'particles' | 'beam' | 'logo' | 'expand' | 'done'>('darkness');

  useEffect(() => {
    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    // Step sequences (approx 3 seconds total)
    const t1 = setTimeout(() => setStage('particles'), 150);
    const t2 = setTimeout(() => setStage('beam'), 700);
    const t3 = setTimeout(() => setStage('logo'), 1400);
    const t4 = setTimeout(() => setStage('expand'), 2600);
    const t5 = setTimeout(() => {
      setStage('done');
      onComplete();
    }, 3200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [onComplete]);

  // Canvas particle & atmospheric dust system
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Generate floating dust & beam particles
    const particleCount = 85;
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.2 + 0.6,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.6) * 0.5 - 0.2, // slight upward float
      alpha: Math.random() * 0.6 + 0.2,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.02 + Math.random() * 0.02,
      color: Math.random() > 0.4 ? 'rgba(244, 63, 94,' : 'rgba(168, 85, 247,', // red & purple tones
    }));

    let beamOffset = 0;

    const render = () => {
      ctx.fillStyle = '#050509';
      ctx.fillRect(0, 0, width, height);

      beamOffset += 0.01;

      // Draw subtle projector light ray cone from top center
      const centerX = width / 2;
      const gradient = ctx.createRadialGradient(
        centerX,
        0,
        10,
        centerX,
        height * 0.7,
        width * 0.8
      );
      gradient.addColorStop(0, 'rgba(255, 230, 240, 0.18)');
      gradient.addColorStop(0.35, 'rgba(244, 63, 94, 0.08)');
      gradient.addColorStop(0.7, 'rgba(147, 51, 234, 0.04)');
      gradient.addColorStop(1, 'transparent');

      ctx.save();
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(centerX - 30, 0);
      ctx.lineTo(centerX + 30, 0);
      ctx.lineTo(width * 0.95, height);
      ctx.lineTo(width * 0.05, height);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Draw subtle film strip border markers on sides
      ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
      const sprocketSize = 12;
      const sprocketGap = 28;
      for (let y = 10; y < height; y += sprocketGap) {
        ctx.fillRect(12, y, sprocketSize, 14);
        ctx.fillRect(width - 24, y, sprocketSize, 14);
      }

      // Draw floating dust particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += p.pulseSpeed;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const dynamicAlpha = Math.max(0.1, p.alpha + Math.sin(p.pulse) * 0.2);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${dynamicAlpha})`;
        ctx.shadowColor = '#f43f5e';
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050509] overflow-hidden transition-opacity duration-700 ${
        stage === 'expand' ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="Cinematic website intro"
    >
      {/* Background Canvas Particles & Projector Ray */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* Cinematic Frame Border Overlay */}
      <div className="absolute inset-6 md:inset-12 border border-white/5 pointer-events-none rounded-xl" />
      <div className="absolute top-8 left-8 md:top-14 md:left-14 text-[10px] tracking-[0.25em] text-white/20 font-mono flex items-center gap-2">
        <Film className="w-3.5 h-3.5 text-rose-500/50" />
        <span>CINEMA 70MM REEL • 24 FPS</span>
      </div>

      {/* Skip button in subtle corner */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute bottom-8 right-8 z-20 px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase text-white/50 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md transition-all cursor-pointer"
      >
        Skip Intro
      </button>

      {/* Center Cinematic Projector Aperture & Logo Reveal */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        {/* Subtle glowing lens circle */}
        <div
          className={`w-28 h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-tr from-rose-600/20 via-purple-600/30 to-amber-500/20 blur-xl transition-all duration-1000 ${
            stage === 'darkness' ? 'scale-0 opacity-0' : 'scale-100 opacity-90'
          }`}
        />

        {/* Projector beam highlight line */}
        <div
          className={`w-64 h-[1px] bg-gradient-to-r from-transparent via-rose-500/80 to-transparent my-4 transition-all duration-700 ${
            stage === 'logo' || stage === 'expand' ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
          }`}
        />

        {/* Brand Title: MOVIEUP */}
        <div
          className={`transform transition-all duration-1000 ${
            stage === 'logo' || stage === 'expand'
              ? 'translate-y-0 opacity-100 scale-100 blur-0'
              : 'translate-y-8 opacity-0 scale-90 blur-md'
          }`}
        >
          <h1 className="font-cinzel text-5xl md:text-7xl lg:text-8xl font-black tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-200 to-rose-200 drop-shadow-[0_0_35px_rgba(244,63,94,0.45)]">
            MOVIEUP
          </h1>
        </div>

        {/* Subtitle tag: MOVIES • SHOWS • EXPERIENCES */}
        <div
          className={`mt-4 transform transition-all duration-1000 delay-300 ${
            stage === 'logo' || stage === 'expand'
              ? 'opacity-80 translate-y-0'
              : 'opacity-0 translate-y-4'
          }`}
        >
          <p className="text-xs md:text-sm tracking-[0.35em] text-rose-200/90 font-medium">
            MOVIES &bull; SHOWS &bull; EXPERIENCES
          </p>
        </div>
      </div>
    </div>
  );
};
