import React, { useEffect, useRef } from "react";

interface VisualizerProps {
  audioElement: HTMLAudioElement | null;
  isPlaying: boolean;
  accentColor: string;
  mood?: string;
  variant?: "small" | "full" | "bar" | "hero-circle" | "particles";
}

let audioCtx: AudioContext | null = null;
let analyser: AnalyserNode | null = null;
let source: MediaElementAudioSourceNode | null = null;
let connectedElement: HTMLAudioElement | null = null;

export const Visualizer: React.FC<VisualizerProps> = ({
  audioElement,
  isPlaying,
  accentColor,
  mood = "Happy",
  variant = "small",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const particles = useRef<any[]>([]);

  useEffect(() => {
    if (!audioElement || !canvasRef.current) return;

    const setupAudio = () => {
      try {
        if (!audioCtx) {
          const AudioContextClass =
            window.AudioContext || (window as any).webkitAudioContext;
          audioCtx = new AudioContextClass();
        }

        if (!analyser) {
          analyser = audioCtx.createAnalyser();
          analyser.fftSize = 256;
          analyser.smoothingTimeConstant = 0.85;
        }

        if (connectedElement !== audioElement) {
          if (source) {
            try {
              source.disconnect();
            } catch (e) {}
          }

          audioElement.crossOrigin = "anonymous";
          source = audioCtx.createMediaElementSource(audioElement);
          source.connect(analyser);
          analyser.connect(audioCtx.destination);
          connectedElement = audioElement;
        }
      } catch (e) {
        console.warn("Visualizer audio setup:", e);
      }
    };

    setupAudio();

    const bufferLength = analyser?.frequencyBinCount || 128;
    const dataArray = new Uint8Array(bufferLength);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: true })!;

    const drawHeart = (x: number, y: number, size: number) => {
      ctx.beginPath();
      const topCurveHeight = size * 0.3;
      ctx.moveTo(x, y + topCurveHeight);
      ctx.bezierCurveTo(
        x,
        y,
        x - size / 2,
        y,
        x - size / 2,
        y + topCurveHeight,
      );
      ctx.bezierCurveTo(
        x - size / 2,
        y + (size + topCurveHeight) / 2,
        x,
        y + (size + topCurveHeight) / 2,
        x,
        y + size,
      );
      ctx.bezierCurveTo(
        x,
        y + (size + topCurveHeight) / 2,
        x + size / 2,
        y + (size + topCurveHeight) / 2,
        x + size / 2,
        y + topCurveHeight,
      );
      ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
      ctx.fill();
    };

    const drawTeardrop = (x: number, y: number, size: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineJoin = "round";
      ctx.bezierCurveTo(
        x - size,
        y + size,
        x - size,
        y + size * 2.5,
        x,
        y + size * 2.5,
      );
      ctx.bezierCurveTo(x + size, y + size * 2.5, x + size, y + size, x, y);
      ctx.fill();
    };

    const drawSpark = (
      x: number,
      y: number,
      size: number,
      vx: number,
      vy: number,
    ) => {
      ctx.beginPath();
      ctx.moveTo(x, y);
      const length = size * 4;
      ctx.lineTo(x - vx * length, y - vy * length);
      ctx.lineWidth = size / 3;
      ctx.strokeStyle = accentColor;
      ctx.stroke();
    };

    const drawSquare = (x: number, y: number, size: number) => {
      ctx.fillRect(x - size / 2, y - size / 2, size, size);
    };

    const draw = () => {
      if (!isPlaying) {
        cancelAnimationFrame(animationRef.current);
        // Fade out slightly when paused rather than clearing instantly for global effect
        ctx.globalAlpha = 0.1;
        ctx.fillStyle = "rgba(0,0,0,0.05)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        return;
      }

      animationRef.current = requestAnimationFrame(draw);

      if (analyser) {
        analyser.getByteFrequencyData(dataArray);
      }

      const width = canvas.width;
      const height = canvas.height;
      if (width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);

      if (variant === "hero-circle") {
        const centerX = width / 2;
        const centerY = height / 2;
        const baseRadius = Math.min(width, height) / 3.4;

        for (let i = 0; i < bufferLength; i++) {
          const val = dataArray[i];
          const barHeight = Math.max(
            2,
            (val / 255) * (Math.min(width, height) / 5.5),
          );
          const angle = (i / bufferLength) * Math.PI * 2;

          const x1 = centerX + Math.cos(angle) * baseRadius;
          const y1 = centerY + Math.sin(angle) * baseRadius;
          const x2 = centerX + Math.cos(angle) * (baseRadius + barHeight);
          const y2 = centerY + Math.sin(angle) * (baseRadius + barHeight);

          ctx.strokeStyle = accentColor;
          ctx.lineWidth = 4;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      } else if (variant === "particles") {
        const avg = dataArray.reduce((a, b) => a + b, 0) / bufferLength;
        const intensity = avg / 255;

        // Higher count for global background
        if (particles.current.length === 0 && width > 1) {
          const count = width > 1000 ? 150 : 80;
          for (let i = 0; i < count; i++) {
            particles.current.push({
              x: Math.random() * width,
              y: Math.random() * height,
              size: Math.random() * 5 + 2,
              speedX: Math.random() - 0.5,
              speedY: Math.random() - 0.5,
              opacity: Math.random() * 0.4 + 0.1,
            });
          }
        }

        particles.current.forEach((p) => {
          let multiplier = 1.0;
          let driftX = 0;
          let driftY = 0;

          switch (mood) {
            case "Energetic":
              multiplier = 4.0 + intensity * 40;
              break;
            case "Sad":
              multiplier = 0.2 + intensity * 1.5;
              driftY = 0.4 + intensity * 1.2;
              break;
            case "Romantic":
              multiplier = 0.7 + intensity * 4;
              driftY = -0.2;
              break;
            case "Happy":
              multiplier = 1.5 + intensity * 12;
              driftY = -1.2 - intensity * 5;
              break;
            case "Relaxed":
              multiplier = 0.1 + intensity * 1.0;
              driftX = 0.2;
              break;
            case "Focused":
              multiplier = 1.0 + intensity * 8;
              driftX = 1.5;
              break;
          }

          p.x += p.speedX * multiplier + driftX;
          p.y += p.speedY * multiplier + driftY;

          if (p.x < -60) p.x = width + 60;
          if (p.x > width + 60) p.x = -60;
          if (p.y < -60) p.y = height + 60;
          if (p.y > height + 60) p.y = -60;

          ctx.fillStyle = accentColor;
          ctx.globalAlpha = (p.opacity + intensity * 0.3) * 0.8; // Slightly lower global alpha for background
          const currentSize = p.size * (1 + intensity * 2);

          if (mood === "Romantic") {
            drawHeart(p.x, p.y, currentSize * 2.5);
          } else if (mood === "Sad") {
            drawTeardrop(p.x, p.y, currentSize * 1.5);
          } else if (mood === "Energetic") {
            drawSpark(p.x, p.y, currentSize, p.speedX, p.speedY);
          } else if (mood === "Happy") {
            ctx.beginPath();
            ctx.arc(p.x, p.y, currentSize, 0, Math.PI * 2);
            ctx.strokeStyle = "rgba(255,255,255,0.3)";
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.fill();
          } else if (mood === "Focused") {
            drawSquare(p.x, p.y, currentSize);
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, currentSize, 0, Math.PI * 2);
            ctx.fill();
          }
        });
        ctx.globalAlpha = 1.0;
        ctx.shadowBlur = intensity * 50;
        ctx.shadowColor = accentColor;
      } else {
        const totalBarWidth = width / bufferLength;
        const barGap = variant === "bar" ? 1 : 4;
        const barWidth = Math.max(1, totalBarWidth - barGap);
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
          const val = dataArray[i];
          let barHeight = (val / 255) * height;

          ctx.save();
          if (variant === "full") {
            barHeight = (val / 255) * (height * 0.7);
            ctx.globalAlpha = 0.1;
            ctx.fillStyle = accentColor;
            ctx.fillRect(x, height - barHeight, barWidth, barHeight + 200);
          } else if (variant === "bar") {
            ctx.globalAlpha = 0.5;
            ctx.fillStyle = accentColor;
            ctx.fillRect(x, height - barHeight, barWidth, barHeight);
          } else {
            ctx.fillStyle = accentColor;
            ctx.fillRect(x, height - barHeight, barWidth, barHeight);
          }
          ctx.restore();
          x += totalBarWidth;
        }
      }
    };

    if (isPlaying) {
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume().then(() => draw());
      } else {
        draw();
      }
    } else {
      cancelAnimationFrame(animationRef.current);
    }

    return () => cancelAnimationFrame(animationRef.current);
  }, [audioElement, isPlaying, accentColor, variant, mood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const resize = () => {
      const { clientWidth, clientHeight } = parent;
      if (canvas.width !== clientWidth || canvas.height !== clientHeight) {
        canvas.width = clientWidth;
        canvas.height = clientHeight;
        if (variant === "particles") particles.current = [];
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(parent);
    resize();
    return () => ro.disconnect();
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none transition-opacity duration-1000 ${
        variant === "particles" ||
        variant === "hero-circle" ||
        variant === "full"
          ? "absolute inset-0 w-full h-full"
          : "w-full h-full"
      } ${isPlaying ? "opacity-100" : "opacity-0"}`}
    />
  );
};
