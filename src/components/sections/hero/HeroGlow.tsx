import { useId } from "react";

/** Feixes de luz curvos decorativos do fundo do hero. */
export function HeroGlow() {
  const id = useId();
  const stroke = `${id}-stroke`;
  const blur = `${id}-blur`;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-80"
    >
      <defs>
        <linearGradient id={stroke} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0b5d2c" stopOpacity="0" />
          <stop offset="0.45" stopColor="#16a34a" />
          <stop offset="0.8" stopColor="#9ad21c" />
          <stop offset="1" stopColor="#c8f031" stopOpacity="0" />
        </linearGradient>
        <filter id={blur} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      <g fill="none" stroke={`url(#${stroke})`} strokeLinecap="round">
        <path d="M560 820C760 560 1000 420 1480 380" strokeWidth="26" filter={`url(#${blur})`} opacity="0.55" />
        <path d="M560 820C760 560 1000 420 1480 380" strokeWidth="2.5" />
        <path d="M720 840C900 640 1120 560 1480 540" strokeWidth="18" filter={`url(#${blur})`} opacity="0.4" />
        <path d="M720 840C900 640 1120 560 1480 540" strokeWidth="1.5" opacity="0.8" />
        <path d="M-40 260C160 120 360 60 620 -40" strokeWidth="14" filter={`url(#${blur})`} opacity="0.3" />
      </g>
    </svg>
  );
}
