import { useEffect, useRef } from 'react';

// Font bitmaps - each character is a 9x9 grid (81 elements), 0 = empty, 1 = filled
const font: Record<string, number[]> = {
  A: [0,0,0,1,1,0,0,0,0, 0,0,1,1,1,1,0,0,0, 0,1,1,0,0,1,1,0,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 1,1,1,1,1,1,1,1,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 0,0,0,0,0,0,0,0,0],
  B: [1,1,1,1,1,1,0,0,0, 1,1,0,0,0,1,1,0,0, 1,1,0,0,0,1,1,0,0, 1,1,1,1,1,1,0,0,0, 1,1,0,0,0,1,1,0,0, 1,1,0,0,0,1,1,0,0, 1,1,1,1,1,1,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  C: [0,0,1,1,1,1,1,0,0, 0,1,1,0,0,0,1,1,0, 1,1,0,0,0,0,0,0,0, 1,1,0,0,0,0,0,0,0, 1,1,0,0,0,0,0,0,0, 0,1,1,0,0,0,1,1,0, 0,0,1,1,1,1,1,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  D: [1,1,1,1,1,1,0,0,0, 0,1,1,0,0,1,1,0,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 0,1,1,0,0,1,1,0,0, 1,1,1,1,1,1,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  E: [1,1,1,1,1,1,1,1,0, 1,1,0,0,0,0,0,0,0, 1,1,0,0,0,0,0,0,0, 1,1,1,1,1,1,0,0,0, 1,1,0,0,0,0,0,0,0, 1,1,0,0,0,0,0,0,0, 1,1,1,1,1,1,1,1,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  F: [1,1,1,1,1,1,1,1,0, 1,1,0,0,0,0,0,0,0, 1,1,0,0,0,0,0,0,0, 1,1,1,1,1,1,0,0,0, 1,1,0,0,0,0,0,0,0, 1,1,0,0,0,0,0,0,0, 1,1,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  G: [0,0,1,1,1,1,1,0,0, 0,1,1,0,0,0,1,1,0, 1,1,0,0,0,0,0,0,0, 1,1,0,0,1,1,1,1,0, 1,1,0,0,0,0,1,1,0, 0,1,1,0,0,0,1,1,0, 0,0,1,1,1,1,1,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  H: [1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 1,1,1,1,1,1,1,1,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  I: [0,1,1,1,1,1,1,0,0, 0,0,0,1,1,0,0,0,0, 0,0,0,1,1,0,0,0,0, 0,0,0,1,1,0,0,0,0, 0,0,0,1,1,0,0,0,0, 0,0,0,1,1,0,0,0,0, 0,1,1,1,1,1,1,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  J: [0,0,0,0,0,1,1,1,0, 0,0,0,0,0,0,1,1,0, 0,0,0,0,0,0,1,1,0, 0,0,0,0,0,0,1,1,0, 0,0,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 0,1,1,1,1,1,1,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  K: [1,1,0,0,0,1,1,0,0, 1,1,0,0,1,1,0,0,0, 1,1,1,1,1,0,0,0,0, 1,1,1,1,0,0,0,0,0, 1,1,0,0,1,1,0,0,0, 1,1,0,0,0,1,1,0,0, 1,1,0,0,0,1,1,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  L: [0,1,1,0,0,0,0,0,0, 0,1,1,0,0,0,0,0,0, 0,1,1,0,0,0,0,0,0, 0,1,1,0,0,0,0,0,0, 0,1,1,0,0,0,0,0,0, 0,1,1,0,0,0,0,0,0, 0,1,1,1,1,1,1,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  M: [0,1,1,0,0,0,1,1,0, 1,1,1,1,0,1,1,1,1, 1,1,0,1,1,1,0,1,1, 1,1,0,0,1,0,0,1,1, 1,1,0,0,0,0,0,1,1, 1,1,0,0,0,0,0,1,1, 1,1,0,0,0,0,0,1,1, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  N: [0,1,1,0,0,0,1,1,0, 1,1,1,1,0,0,1,1,0, 1,1,0,1,1,0,1,1,0, 1,1,0,0,1,1,1,1,0, 1,1,0,0,0,1,1,1,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  O: [0,0,1,1,1,1,0,0,0, 0,1,1,0,0,1,1,0,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 0,1,1,0,0,1,1,0,0, 0,0,1,1,1,1,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  P: [1,1,1,1,1,1,0,0,0, 1,1,0,0,0,1,1,0,0, 1,1,0,0,0,1,1,0,0, 1,1,1,1,1,1,0,0,0, 1,1,0,0,0,0,0,0,0, 1,1,0,0,0,0,0,0,0, 1,1,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  Q: [0,0,1,1,1,1,0,0,0, 0,1,1,0,0,1,1,0,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,1,1,1,1,0, 0,1,1,0,0,1,1,0,0, 0,0,1,1,1,1,0,1,1, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  R: [1,1,1,1,1,1,0,0,0, 1,1,0,0,0,1,1,0,0, 1,1,0,0,0,1,1,0,0, 1,1,1,1,1,1,0,0,0, 1,1,0,0,1,1,0,0,0, 1,1,0,0,0,1,1,0,0, 1,1,0,0,0,1,1,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  S: [0,1,1,1,1,1,1,0,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,0,0,0, 0,1,1,1,1,1,0,0,0, 0,0,0,0,0,1,1,0,0, 1,1,0,0,0,0,1,1,0, 0,1,1,1,1,1,1,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  T: [1,1,1,1,1,1,1,1,0, 0,0,0,1,1,0,0,0,0, 0,0,0,1,1,0,0,0,0, 0,0,0,1,1,0,0,0,0, 0,0,0,1,1,0,0,0,0, 0,0,0,1,1,0,0,0,0, 0,0,0,1,1,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  U: [1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 0,1,1,0,0,1,1,0,0, 0,0,1,1,1,1,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  V: [1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 0,1,1,0,0,1,1,0,0, 0,0,1,1,1,1,0,0,0, 0,0,0,1,1,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  W: [1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 1,1,0,0,0,0,1,1,0, 1,1,0,1,1,0,1,1,0, 1,1,0,1,1,0,1,1,0, 1,1,0,1,1,0,1,1,0, 0,1,1,1,0,1,1,1,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  X: [1,1,0,0,0,0,1,1,0, 0,1,1,0,0,1,1,0,0, 0,0,1,1,1,1,0,0,0, 0,0,0,1,1,0,0,0,0, 0,0,1,1,1,1,0,0,0, 0,1,1,0,0,1,1,0,0, 1,1,0,0,0,0,1,1,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  Y: [1,1,0,0,0,0,1,1,0, 0,1,1,0,0,1,1,0,0, 0,0,1,1,1,1,0,0,0, 0,0,0,1,1,0,0,0,0, 0,0,0,1,1,0,0,0,0, 0,0,0,1,1,0,0,0,0, 0,0,0,1,1,0,0,0,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  Z: [1,1,1,1,1,1,1,1,0, 0,0,0,0,0,1,1,0,0, 0,0,0,0,1,1,0,0,0, 0,0,0,1,1,0,0,0,0, 0,0,1,1,0,0,0,0,0, 0,1,1,0,0,0,0,0,0, 1,1,1,1,1,1,1,1,0, 0,0,0,0,0,0,0,0,0, 0,0,0,0,0,0,0,0,0],
  SPACE: Array(81).fill(0),
};

interface Mouse {
  x: number;
  y: number;
}

class Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  charIndex: number;
  bitIndex: number;
  vx: number;
  vy: number;
  force: number;
  angle: number;
  distance: number;
  friction: number;
  size: number;
  exploded: boolean;
  hue: number;
  saturation: number;
  lightness: number;
  explosionDelay: number;
  returnDelay: number;

  constructor(x: number, y: number, charIndex: number, bitIndex: number) {
    this.x = x;
    this.y = y;
    this.originX = x;
    this.originY = y;
    this.charIndex = charIndex;
    this.bitIndex = bitIndex;
    this.vx = 0;
    this.vy = 0;
    this.force = 0;
    this.angle = 0;
    this.distance = 0;
    this.friction = 0.95;
    this.size = 3;
    this.exploded = false;
    this.hue = 140 + Math.random() * 20;
    this.saturation = 70 + Math.random() * 30;
    this.lightness = 50 + Math.random() * 20;
    this.explosionDelay = Math.random() * 200;
    this.returnDelay = 1000 + Math.random() * 500;
  }

  explode() {
    if (this.exploded) return;
    this.exploded = true;
    this.vx = (Math.random() - 0.5) * 30;
    this.vy = (Math.random() - 0.5) * 30;
  }

  returnToText() {
    this.vx = 0;
    this.vy = 0;
    this.exploded = false;
  }

  update(mouse: Mouse, textExploding: boolean, textReturning: boolean) {
    if (textExploding && !this.exploded) {
      this.explosionDelay -= 1;
      if (this.explosionDelay <= 0) {
        this.explode();
      }
    }

    if (textReturning && this.exploded) {
      this.returnDelay -= 1;
      if (this.returnDelay <= 0) {
        this.returnToText();
      }
    }

    const dx = mouse.x - this.x;
    const dy = mouse.y - this.y;
    this.distance = Math.sqrt(dx * dx + dy * dy);

    if (this.distance < 100) {
      this.force = (100 - this.distance) / 100;
      this.angle = Math.atan2(dy, dx);
      this.vx -= Math.cos(this.angle) * this.force * 5;
      this.vy -= Math.sin(this.angle) * this.force * 5;
    }

    const springStrength = 0.05;
    this.vx += (this.originX - this.x) * springStrength;
    this.vy += (this.originY - this.y) * springStrength;

    this.x += this.vx;
    this.y += this.vy;
    this.vx *= this.friction;
    this.vy *= this.friction;
  }

  draw(ctx: CanvasRenderingContext2D) {
    const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
    const alpha = 0.6 + Math.sin(Date.now() * 0.005 + this.charIndex) * 0.4;
    gradient.addColorStop(0, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, ${alpha})`);
    gradient.addColorStop(1, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 0)`);
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

export class AsciiText {
  text: string;
  particles: Particle[];
  charSpacing: number;
  lineHeight: number;
  cellWidth: number;
  font: Record<string, number[]>;
  isExploding: boolean;
  isReturning: boolean;
  canvasWidth: number;
  canvasHeight: number;

  constructor() {
    this.text = 'SOBAN';
    this.particles = [];
    this.charSpacing = 8;
    this.lineHeight = 9;
    this.cellWidth = 6;
    this.font = font;
    this.isExploding = false;
    this.isReturning = false;
    this.canvasWidth = 0;
    this.canvasHeight = 0;
  }

  setCanvasSize(width: number, height: number) {
    this.canvasWidth = width;
    this.canvasHeight = height;
  }

  buildText() {
    this.particles = [];

    // Calculate total text width to center
    const totalChars = this.text.length;
    const charWidth = 9 * this.cellWidth;
    const totalWidth = totalChars * charWidth + (totalChars - 1) * this.charSpacing;
    const startX = (this.canvasWidth - totalWidth) / 2;
    const startY = (this.canvasHeight - 9 * this.lineHeight) / 2;

    for (let i = 0; i < this.text.length; i++) {
      const char = this.text[i];
      const bitmap = this.font[char] || this.font[char.toUpperCase()] || this.font['SPACE'];

      for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
          const bitIndex = row * 9 + col;
          const cellX = startX + (i * (9 * this.cellWidth + this.charSpacing)) + (col * this.cellWidth);
          const cellY = startY + (row * this.lineHeight);

          if (bitmap[bitIndex] === 1) {
            this.particles.push(new Particle(cellX, cellY, i, bitIndex));
          }
        }
      }
    }
  }

  draw(ctx: CanvasRenderingContext2D, mouse: Mouse) {
    ctx.fillStyle = '#0A0A0F';
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    for (const p of this.particles) {
      p.update(mouse, this.isExploding, this.isReturning);
      p.draw(ctx);
    }
  }

  startExplosion() {
    this.isExploding = true;
    this.isReturning = false;
  }

  startReturn() {
    this.isReturning = true;
    this.isExploding = false;
  }

  reset() {
    this.isExploding = false;
    this.isReturning = false;
    this.buildText();
  }
}

export function useAsciiParticles(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  const asciiTextRef = useRef<AsciiText | null>(null);
  const mouseRef = useRef<Mouse>({ x: -1000, y: -1000 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const asciiText = new AsciiText();
    asciiTextRef.current = asciiText;

    const mouse: Mouse = { x: -1000, y: -1000 };
    mouseRef.current = mouse;

    function resize() {
      if (!canvas) return;
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = window.devicePixelRatio || 1;
      const w = parent.offsetWidth;
      const h = parent.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx!.scale(dpr, dpr);
      asciiText.setCanvasSize(w, h);
      asciiText.buildText();
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
      asciiText.draw(ctx, mouse);
      rafRef.current = requestAnimationFrame(animate);
    }

    function handleMouseMove(e: MouseEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }

    function handleMouseLeave() {
      mouse.x = -1000;
      mouse.y = -1000;
    }

    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, [canvasRef]);

  return asciiTextRef;
}
