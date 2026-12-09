/** Ondas lilás decorativas no canto inferior esquerdo da seção. */
export function ProblemWaves() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 800 300"
      preserveAspectRatio="none"
      className="pointer-events-none absolute bottom-0 left-0 -z-10 h-1/2 w-full lg:w-[65%]"
    >
      <g fill="none" strokeLinecap="round">
        <path d="M-20 240C160 170 340 290 540 220S820 150 860 170" stroke="#b5dc96" strokeWidth="1.5" opacity="0.5" />
        <path d="M-20 270C200 200 360 310 580 250S820 190 860 205" stroke="#8ee04a" strokeWidth="1" opacity="0.35" />
        <path d="M-20 300C180 240 380 330 600 280S820 230 860 240" stroke="#d4ecc0" strokeWidth="24" opacity="0.35" />
      </g>
    </svg>
  );
}
