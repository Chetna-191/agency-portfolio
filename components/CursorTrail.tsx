"use client";
import { useEffect, useRef } from "react";

export default function CursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const trail: { x: number; y: number; alpha: number; size: number; color: string }[] = [];
    const colors = ["#3b82f6", "#a855f7", "#60a5fa", "#c084fc", "#ffffff"];

    const handleMouseMove = (e: MouseEvent) => {
      trail.push({
        x: e.clientX,
        y: e.clientY,
        alpha: 1,
        size: Math.random() * 6 + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
      if (trail.length > 40) trail.shift();
    };

    window.addEventListener("mousemove", handleMouseMove);

    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      trail.forEach((point, i) => {
        point.alpha -= 0.03;
        if (point.alpha <= 0) return;
        ctx.beginPath();
        ctx.arc(point.x, point.y, point.size * (i / trail.length), 0, Math.PI * 2);
        ctx.fillStyle = point.color;
        ctx.globalAlpha = point.alpha;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9998]"
    />
  );
}