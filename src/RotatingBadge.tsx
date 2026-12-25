import React, { useId } from "react";
import "./HeroEffects.css";

interface RotatingBadgeProps {
  onClick?: () => void;
}

export const RotatingBadge: React.FC<RotatingBadgeProps> = ({ onClick }) => {
  const rawId = useId();
  const orbitPathId = `lk-badge-orbit-${rawId.replace(/:/g, "")}`;

  return (
    <button
      type="button"
      className="lk-badge"
      onClick={onClick}
      aria-label="Explore projects"
    >
      {/* 外层 HTML div 负责旋转，兼容性优于直接旋转 SVG */}
      <div className="lk-badge-spinner" aria-hidden="true">
        <svg viewBox="0 0 200 200" width="100%" height="100%">
          <defs>
            <path
              id={orbitPathId}
              d="M 100, 100 m -76, 0 a 76,76 0 1,1 152,0 a 76,76 0 1,1 -152,0"
            />
          </defs>
          <circle
            cx="100"
            cy="100"
            r="52"
            fill="none"
            stroke="rgba(0, 71, 255, 0.16)"
            strokeWidth="1"
          />
          <text className="lk-badge-text">
            <textPath href={`#${orbitPathId}`} startOffset="0%">
              EXPERIENCE DESIGN • PRODUCT THINKING • 2024—2028 •
            </textPath>
          </text>
        </svg>
      </div>

      <span className="lk-badge-center">
        <span className="lk-badge-year">24~28</span>
        <span className="lk-badge-arrow">↓</span>
      </span>
    </button>
  );
};
