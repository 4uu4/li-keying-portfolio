import React, { useEffect, useRef } from "react";
import "./HeroEffects.css";

export const HeroTitleMotion: React.FC = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const line1FrontRef = useRef<HTMLSpanElement>(null);
  const line1BackRef = useRef<HTMLSpanElement>(null);
  const line2FrontRef = useRef<HTMLSpanElement>(null);
  const line2BackRef = useRef<HTMLSpanElement>(null);

  const motionRef = useRef({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    pulse: 0,
  });

  useEffect(() => {
    let rafId = 0;

    const clamp = (v: number, min: number, max: number) =>
      Math.min(Math.max(v, min), max);

    const handleMove = (e: PointerEvent | MouseEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const nx = (e.clientX / w - 0.5) * 2;
      const ny = (e.clientY / h - 0.5) * 2;
      motionRef.current.targetX = clamp(nx, -1, 1);
      motionRef.current.targetY = clamp(ny, -1, 1);
    };

    const handleLeave = () => {
      motionRef.current.targetX = 0;
      motionRef.current.targetY = 0;
    };

    const tick = () => {
      const s = motionRef.current;
      s.currentX += (s.targetX - s.currentX) * 0.1;
      s.currentY += (s.targetY - s.currentY) * 0.1;
      s.pulse *= 0.86;
      if (s.pulse < 0.001) s.pulse = 0;

      const x = s.currentX;
      const y = s.currentY;
      const scale = 1 + s.pulse * 0.05;
      const kick = s.pulse * -5;

      // 第一行 LI KEYING：实心正向、描边反向（拉开清晰视差幅度）
      if (line1FrontRef.current) {
        line1FrontRef.current.style.transform = `translate3d(${x * 26}px, ${
          y * 12
        }px, 0) perspective(1000px) rotateY(${x * 7}deg) rotateX(${
          y * -5
        }deg) skewX(${x * 3 + kick}deg) scale(${scale})`;
      }
      if (line1BackRef.current) {
        line1BackRef.current.style.transform = `translate3d(${
          -10 + x * -28
        }px, ${7 + y * -14}px, 0) skewX(${x * -4.5 - kick * 0.8}deg) scale(${scale})`;
      }

      // 第二行 PORTFOLIO：与第一行反向错位剪切
      if (line2FrontRef.current) {
        line2FrontRef.current.style.transform = `translate3d(${x * -24}px, ${
          y * 14
        }px, 0) perspective(1000px) rotateY(${x * -7}deg) rotateX(${
          y * -5
        }deg) skewX(${x * -2.8 - kick}deg) scale(${scale})`;
      }
      if (line2BackRef.current) {
        line2BackRef.current.style.transform = `translate3d(${
          10 + x * 28
        }px, ${7 + y * -14}px, 0) skewX(${x * 4.5 + kick * 0.8}deg) scale(${scale})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={wrapRef} className="lk-title-wrap">
      <button
        type="button"
        className="lk-headline-btn"
        onClick={() => {
          motionRef.current.pulse = 1;
        }}
        aria-label="LI KEYING PORTFOLIO"
      >
        <span className="lk-word-row lk-row-1">
          <span
            ref={line1BackRef}
            className="lk-word lk-word-outline"
            aria-hidden="true"
          >
            LI KEYING
          </span>
          <span ref={line1FrontRef} className="lk-word lk-word-solid">
            LI KEYING
          </span>
        </span>

        <span className="lk-word-row lk-row-2">
          <span
            ref={line2BackRef}
            className="lk-word lk-word-outline"
            aria-hidden="true"
          >
            PORTFOLIO
          </span>
          <span ref={line2FrontRef} className="lk-word lk-word-solid">
            PORTFOLIO
          </span>
        </span>
      </button>
    </div>
  );
};
