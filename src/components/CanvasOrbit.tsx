"use client";
import { useEffect, useRef } from "react";

export default function CanvasOrbit() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Particle[] = [];
    const particleCount = Math.min(100, Math.floor((width * height) / 15000));

    class Particle {
      x = 0;
      y = 0;
      angle = Math.random() * Math.PI * 2;
      radius = Math.random() * 250 + 100; // Orbit distance
      speed =
        (Math.random() * 0.0003 + 0.0001) * (Math.random() > 0.5 ? 1 : -1);
      size = Math.random() * 2.5 + 0.5;
      color =
        Math.random() > 0.4
          ? "rgba(212, 175, 55, 0.4)"
          : "rgba(249, 115, 22, 0.3)";

      constructor() {
        this.reset();
      }

      reset() {
        this.angle = Math.random() * Math.PI * 2;
        this.radius = Math.random() * (Math.min(width, height) * 0.4) + 50;
      }

      update() {
        this.angle += this.speed;
        this.x = width / 2 + Math.cos(this.angle) * this.radius;
        this.y = height / 2 + Math.sin(this.angle) * this.radius;
      }

      draw(c: CanvasRenderingContext2D) {
        c.beginPath();
        c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        c.fillStyle = this.color;
        c.shadowBlur = 10;
        c.shadowColor = this.color;
        c.fill();
        c.shadowBlur = 0; // reset shadow
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      particles.forEach((p) => p.reset());
    };

    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.fillStyle = "rgba(5, 5, 5, 0.08)"; // Leave trace trails for cinematic fluid feel
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        p.update();
        p.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
