import { useEffect, useRef } from 'react';

type Flake = { x: number; y: number; radius: number; speed: number; drift: number; phase: number; opacity: number; crystal: boolean };

export function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !context) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;
    let flakes: Flake[] = [];

    const createFlakes = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = width < 600 ? 26 : 44;
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 1.4 + Math.random() * 1.7,
        speed: 18 + Math.random() * 24,
        drift: -5 + Math.random() * 10,
        phase: Math.random() * Math.PI * 2,
        opacity: .43 + Math.random() * .34,
        crystal: Math.random() > .68,
      }));
    };

    const paintFlake = (flake: Flake, time: number) => {
      const sway = Math.sin(time * .00055 + flake.phase) * 5;
      const x = flake.x + sway;
      const y = flake.y;
      context.globalAlpha = flake.opacity;
      context.fillStyle = '#fff';
      context.strokeStyle = '#fff';
      context.lineWidth = .7;
      context.shadowColor = 'rgba(59, 126, 151, .22)';
      context.shadowBlur = 3;

      if (!flake.crystal) {
        context.beginPath();
        context.arc(x, y, flake.radius, 0, Math.PI * 2);
        context.fill();
        return;
      }

      const reach = flake.radius * 1.8;
      context.beginPath();
      for (let arm = 0; arm < 3; arm += 1) {
        const angle = (Math.PI / 3) * arm;
        const dx = Math.cos(angle) * reach;
        const dy = Math.sin(angle) * reach;
        context.moveTo(x - dx, y - dy);
        context.lineTo(x + dx, y + dy);
        for (const direction of [-1, 1]) {
          const tipX = x + dx * direction;
          const tipY = y + dy * direction;
          for (const branch of [-1, 1]) {
            const branchAngle = angle + Math.PI + branch * .72;
            context.moveTo(tipX, tipY);
            context.lineTo(tipX + Math.cos(branchAngle) * flake.radius * .75, tipY + Math.sin(branchAngle) * flake.radius * .75);
          }
        }
      }
      context.stroke();
    };

    const draw = (time: number, delta: number) => {
      context.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        if (!reducedMotion) {
          flake.y += flake.speed * delta;
          flake.x += flake.drift * delta;
          if (flake.y > height + 8) { flake.y = -8; flake.x = Math.random() * width; }
          if (flake.x < -8) flake.x = width + 8;
          if (flake.x > width + 8) flake.x = -8;
        }
        paintFlake(flake, time);
      }
      context.globalAlpha = 1;
      context.shadowBlur = 0;
    };

    const animate = (time: number) => {
      if (reducedMotion || document.hidden) return;
      const delta = lastTime ? Math.min((time - lastTime) / 1000, .05) : 0;
      lastTime = time;
      draw(time, delta);
      frame = window.requestAnimationFrame(animate);
    };

    const start = () => {
      window.cancelAnimationFrame(frame);
      lastTime = 0;
      if (reducedMotion) draw(0, 0);
      else if (!document.hidden) frame = window.requestAnimationFrame(animate);
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      start();
    };
    const handleVisibilityChange = () => start();
    const handleResize = () => { createFlakes(); start(); };

    createFlakes();
    start();
    motionQuery.addEventListener('change', handleMotionChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      motionQuery.removeEventListener('change', handleMotionChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall-layer" aria-hidden="true" />;
}
