// Animated cartoon skydiver: one small transparent image, layered in SVG so the head, hair and eyes can move with CSS only.
const HEAD = "305,330 360,250 550,140 635,120 710,330 680,500 630,600 500,655 350,620 290,520 285,440";
const HAIR = "305,330 360,250 550,140 635,120 690,300 705,335 630,355 500,365 370,390";
export default function FallingChar({ uid = "a", className = "" }) {
  const src = "/sk-fall.webp";
  return (
    <svg className={`fc ${className}`} viewBox="0 0 1320 800" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={`fch-${uid}`}><polygon points={HEAD} /></clipPath>
        <clipPath id={`fcr-${uid}`}><polygon points={HAIR} /></clipPath>
      </defs>
      <image href={src} width="1320" height="800" />
      <g className="fc-head">
        <g clipPath={`url(#fch-${uid})`}><image href={src} width="1320" height="800" /></g>
        <g className="fc-hair"><g clipPath={`url(#fcr-${uid})`}><image href={src} width="1320" height="800" /></g></g>
        <g className="fc-eye" style={{ transformOrigin: "385px 510px" }}><ellipse cx="385" cy="510" rx="24" ry="24" fill="#fff" /><path d="M368 512 Q385 524 402 512" stroke="#2a1a10" strokeWidth="7" strokeLinecap="round" fill="none" /></g>
        <g className="fc-eye" style={{ transformOrigin: "517px 480px" }}><ellipse cx="517" cy="480" rx="24" ry="24" fill="#fff" /><path d="M500 482 Q517 494 534 482" stroke="#2a1a10" strokeWidth="7" strokeLinecap="round" fill="none" /></g>
      </g>
    </svg>
  );
}
