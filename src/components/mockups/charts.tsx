import { useId } from "react";

interface ChartProps {
  className?: string;
  color?: string;
}

export function AreaChart({ className, color = "#16a34a" }: ChartProps) {
  const id = useId();

  return (
    <svg viewBox="0 0 300 100" preserveAspectRatio="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.35" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 78 C25 70 40 52 65 58 S105 80 130 62 S170 30 195 38 S240 58 262 34 S290 18 300 14 V100 H0 Z"
        fill={`url(#${id})`}
      />
      <path
        d="M0 78 C25 70 40 52 65 58 S105 80 130 62 S170 30 195 38 S240 58 262 34 S290 18 300 14"
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function Sparkline({ className, color = "#c8f031" }: ChartProps) {
  return (
    <svg viewBox="0 0 100 32" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path
        d="M0 26 L14 20 L26 23 L40 12 L54 16 L68 8 L82 12 L100 3"
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const BAR_HEIGHTS = [45, 70, 52, 88, 64, 96, 74];

export function BarChart({ className, color = "#0b5d2c" }: ChartProps) {
  return (
    <div className={`flex items-end gap-[6%] ${className ?? ""}`} aria-hidden="true">
      {BAR_HEIGHTS.map((height, index) => (
        <span
          key={index}
          className="flex-1 rounded-t-[0.3em]"
          style={{
            height: `${height}%`,
            background: index === 5 ? color : `${color}40`,
          }}
        />
      ))}
    </div>
  );
}

export function DonutChart({ className, color = "#16a34a" }: ChartProps) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <circle cx="18" cy="18" r="14" fill="none" stroke="#e3ece1" strokeWidth="5" />
      <circle
        cx="18"
        cy="18"
        r="14"
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeDasharray="62 88"
        strokeLinecap="round"
        transform="rotate(-90 18 18)"
      />
    </svg>
  );
}
