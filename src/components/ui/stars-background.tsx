"use client";
import React, { useEffect, useRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StarsBackgroundProps extends React.HTMLProps<HTMLDivElement> {
  children?: ReactNode;
  starCount?: number;
}

export const StarsBackground = ({
  className,
  children,
  starCount = 350, // Número de estrelas aumentado
  ...props
}: StarsBackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const stars: { x: number; y: number; r: number; baseAlpha: number; speed: number; phase: number }[] = [];

    // Initialize stars
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.0, // Raio um pouco maior
        baseAlpha: Math.random() * 0.7 + 0.3, // Brilho maior
        speed: Math.random() * 0.004 + 0.002, // Velocidade do piscar 2x mais rápido (mais perceptível)
        phase: Math.random() * Math.PI * 2,
      });
    }

    let animationFrameId: number;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      
      const time = Date.now();

      stars.forEach((star) => {
        // Oscila suavemente entre 0.05 e star.baseAlpha usando função senoidal
        const currentAlpha = 0.05 + ((Math.sin(time * star.speed + star.phase) + 1) / 2) * star.baseAlpha;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, 2 * Math.PI);
        ctx.fillStyle = `rgba(255, 255, 255, ${currentAlpha})`;
        ctx.fill();
        ctx.closePath();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [starCount]);

  return (
    <section
      className={cn(
        "relative flex flex-col items-center justify-center bg-background text-foreground overflow-hidden",
        className
      )}
      {...props}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.85] block w-full h-full"
      />
      {/* Container to wrap the children so they appear above the canvas */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center flex-1 h-full">
        {children}
      </div>
    </section>
  );
};
