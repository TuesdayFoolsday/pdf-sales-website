/**
 * Decorative topographic contour pattern. Inherits text color; control
 * intensity with text-* and opacity-* utilities on the className.
 */
export default function Topo({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 800 600"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="currentColor" strokeWidth="1.25">
        <path d="M-20 60 C 140 10, 260 110, 420 70 S 700 0, 820 60" />
        <path d="M-20 120 C 150 70, 270 170, 430 130 S 690 60, 820 120" />
        <path d="M-20 180 C 160 130, 280 230, 440 190 S 680 120, 820 180" />
        <path d="M-20 240 C 170 190, 290 290, 450 250 S 670 180, 820 240" />
        <path d="M-20 300 C 180 250, 300 350, 460 310 S 660 240, 820 300" />
        <path d="M-20 360 C 170 310, 290 410, 450 370 S 670 300, 820 360" />
        <path d="M-20 420 C 160 370, 280 470, 440 430 S 680 360, 820 420" />
        <path d="M-20 480 C 150 430, 270 530, 430 490 S 690 420, 820 480" />
        <path d="M-20 540 C 140 490, 260 590, 420 550 S 700 480, 820 540" />
        <ellipse cx="620" cy="140" rx="90" ry="38" />
        <ellipse cx="620" cy="140" rx="55" ry="22" />
        <ellipse cx="620" cy="140" rx="24" ry="9" />
        <ellipse cx="170" cy="440" rx="110" ry="44" />
        <ellipse cx="170" cy="440" rx="70" ry="27" />
        <ellipse cx="170" cy="440" rx="32" ry="12" />
      </g>
    </svg>
  );
}
