import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  type: 'heart' | 'star' | 'circle';
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  decay: number;
}

interface ConfettiProps {
  triggerBurst: boolean;
  continuousFloat?: boolean;
}

const PINK_PALETTE = [
  '#FFD1DC', // Light Pink
  '#FFC0CB', // Baby Pink
  '#FFFFFF', // White
  '#F8BBD0', // Soft Rose
  '#D81B60', // Deep pink
  '#FF8DA1'  // Hot pastel pink
];

export default function Confetti({ triggerBurst, continuousFloat = true }: ConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const continuousTimerRef = useRef<number | null>(null);

  // Helper to draw a heart shape on canvas context
  const drawHeart = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
    ctx.beginPath();
    ctx.moveTo(x, y + size / 4);
    ctx.quadraticCurveTo(x, y, x + size / 2, y);
    ctx.quadraticCurveTo(x + size, y, x + size, y + size / 3);
    ctx.quadraticCurveTo(x + size, y + size * 2 / 3, x + size / 2, y + size);
    ctx.quadraticCurveTo(x, y + size * 2 / 3, x - size, y + size * 2 / 3); // Left bottom support
    ctx.quadraticCurveTo(x - size, y, x - size, y + size / 3);
    ctx.quadraticCurveTo(x - size, y, x - size / 2, y);
    ctx.quadraticCurveTo(x, y, x, y + size / 4);
    ctx.closePath();
    ctx.fill();
  };

  const drawSimpleHeart = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, angle: number) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    // Beautiful Bezier Curve Heart
    ctx.moveTo(0, -size / 2);
    ctx.bezierCurveTo(size / 2, -size, size, -size / 3, 0, size);
    ctx.bezierCurveTo(-size, -size / 3, -size / 2, -size, 0, -size / 2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  const drawStar = (ctx: CanvasRenderingContext2D, cx: number, cy: number, spikes: number, outerRadius: number, innerRadius: number) => {
    let rot = Math.PI / 2 * 3;
    let x = cx;
    let y = cy;
    let step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
      x = cx + Math.cos(rot) * outerRadius;
      y = cy + Math.sin(rot) * outerRadius;
      ctx.lineTo(x, y);
      rot += step;

      x = cx + Math.cos(rot) * innerRadius;
      y = cy + Math.sin(rot) * innerRadius;
      ctx.lineTo(x, y);
      rot += step;
    }
    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
    ctx.fill();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const makeParticle = (x: number, y: number, velocityPower: number, countMultiplier: number): Particle => {
      const angle = Math.random() * Math.PI * 2;
      const speed = (Math.random() * velocityPower + 2) * countMultiplier;
      return {
        x,
        y,
        size: Math.random() * 12 + 6,
        speedX: Math.cos(angle) * speed,
        speedY: Math.sin(angle) * speed - (Math.random() * 2), // upward bias
        color: PINK_PALETTE[Math.floor(Math.random() * PINK_PALETTE.length)],
        type: Math.random() > 0.4 ? 'heart' : (Math.random() > 0.5 ? 'star' : 'circle'),
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.08,
        opacity: 1,
        decay: Math.random() * 0.01 + 0.005
      };
    };

    // The core loop
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.x < 0 || p.x > canvas.width ? -p.speedX : p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotationSpeed;
        p.opacity -= p.decay;

        // Apply a little gravity on non-floater particles
        if (p.decay > 0.005) {
          p.speedY += 0.08; // Gravity pull
        } else {
          // background floaters drift sideways
          p.speedX += Math.sin(p.y * 0.01) * 0.02;
        }

        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.opacity);

        if (p.type === 'heart') {
          drawSimpleHeart(ctx, p.x, p.y, p.size, p.rotation);
        } else if (p.type === 'star') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          drawStar(ctx, 0, 0, 5, p.size, p.size / 2);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }

        // Remove dead particles
        if (p.opacity <= 0 || p.y < -50 || p.y > canvas.height + 50) {
          particles.splice(i, 1);
        }
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    render();

    // Constant background bubble hearts generator
    let continuousInterval: NodeJS.Timeout | null = null;
    if (continuousFloat) {
      continuousInterval = setInterval(() => {
        // Only generate if we don't have too many active particles to prevent lag
        if (particlesRef.current.length < 50) {
          particlesRef.current.push({
            x: Math.random() * canvas.width,
            y: canvas.height + 20,
            size: Math.random() * 8 + 4,
            speedX: (Math.random() - 0.5) * 1.2,
            speedY: -(Math.random() * 1.5 + 0.8), // Floating upwards
            color: PINK_PALETTE[Math.floor(Math.random() * PINK_PALETTE.length)],
            type: 'heart',
            rotation: Math.random() * Math.PI,
            rotationSpeed: (Math.random() - 0.5) * 0.02,
            opacity: Math.random() * 0.4 + 0.4, // gentle opacity
            decay: 0.001 // stays alive longer
          });
        }
      }, 500);
    }

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animId);
      if (continuousInterval) clearInterval(continuousInterval);
    };
  }, [continuousFloat]);

  // Handle triggered burst on click YES or Open Letter
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (triggerBurst) {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 3;

      const newParticles: Particle[] = [];
      const density = 80; // amount of exploded particles

      for (let i = 0; i < density; i++) {
        // Explode outward from center
        const angle = Math.random() * Math.PI * 2;
        const velocityPower = Math.random() * 8 + 3;
        newParticles.push({
          x: centerX,
          y: centerY,
          size: Math.random() * 14 + 8,
          speedX: Math.cos(angle) * velocityPower,
          speedY: Math.sin(angle) * velocityPower - 2,
          color: PINK_PALETTE[Math.floor(Math.random() * PINK_PALETTE.length)],
          type: Math.random() > 0.45 ? 'heart' : (Math.random() > 0.5 ? 'star' : 'circle'),
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.2,
          opacity: 1.0,
          decay: Math.random() * 0.015 + 0.01 // Fades quickly
        });
      }

      particlesRef.current = [...particlesRef.current, ...newParticles];
    }
  }, [triggerBurst]);

  return (
    <canvas
      id="pink-surprise-canvas"
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-30"
    />
  );
}
