import { useEffect, useRef } from "react";

const GLYPHS = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄ0123456789<>/{}[]=+*#";

export default function MatrixRain({ onClose }) {
  const canvasRef = useRef(null);
  const calm =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const timeout = window.setTimeout(onClose, 9000);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timeout);
    };
  }, [onClose]);

  useEffect(() => {
    if (calm) return undefined;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const size = 18;
    let width = 0;
    let drops = [];
    let frame = 0;
    let last = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      width = Math.ceil(canvas.width / size);
      drops = Array.from({ length: width }, () => Math.random() * -40);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (now) => {
      frame = requestAnimationFrame(draw);
      if (now - last < 55) return;
      last = now;
      ctx.fillStyle = "rgba(8, 11, 9, 0.14)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${size}px "JetBrains Mono", monospace`;
      for (let i = 0; i < width; i += 1) {
        const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        ctx.fillStyle = Math.random() > 0.96 ? "#ffffff" : "#00E65C";
        ctx.fillText(glyph, i * size, drops[i] * size);
        if (drops[i] * size > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 1;
      }
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [calm]);

  return (
    <div className="rain" role="dialog" aria-label="Hidden layer" onClick={onClose}>
      {!calm && <canvas ref={canvasRef} />}
      <p className="rain__text">
        <span>You found the hidden layer.</span>
        <small>Press Esc or click to return</small>
      </p>
    </div>
  );
}
