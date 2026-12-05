// Animated cartoon skydiver: one small transparent image, layered in SVG so the head, hair and eyes can move with CSS only.
const HEAD = "305,330 360,250 550,140 635,120 710,330 680,500 630,600 500,655 350,620 290,520 285,440";
const HAIR = "305,330 360,250 550,140 635,120 690,300 705,335 630,355 500,365 370,390";
const HAIR_L = "300,335 355,245 470,165 540,340 400,395";
const HAIR_R = "465,170 550,140 635,120 692,300 706,336 630,358 520,362";
export default function FallingChar({ uid = "a", className = "" }) {
  const src = "/sk-fall.webp";
  return (
    <svg className={`fc ${className}`} viewBox="0 0 1320 800" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={`fch-${uid}`}><polygon points={HEAD} /></clipPath>
        <clipPath id={`fcl-${uid}`}><polygon points={HAIR_L} /></clipPath>
        <clipPath id={`fcr-${uid}`}><polygon points={HAIR_R} /></clipPath>
      </defs>
      <image href={src} width="1320" height="800" />
      <g className="fc-head">
        <g clipPath={`url(#fch-${uid})`}><image href={src} width="1320" height="800" /></g>
        <g className="fc-hair fc-hair-l"><g clipPath={`url(#fcl-${uid})`}><image href={src} width="1320" height="800" /></g></g>
        <g className="fc-hair fc-hair-r"><g clipPath={`url(#fcr-${uid})`}><image href={src} width="1320" height="800" /></g></g>
        <g className="fc-eye" style={{ transformOrigin: "385px 510px" }}><ellipse cx="385" cy="510" rx="24" ry="24" fill="#fff" /><path d="M368 512 Q385 524 402 512" stroke="#2a1a10" strokeWidth="7" strokeLinecap="round" fill="none" /></g>
        <g className="fc-eye" style={{ transformOrigin: "517px 480px" }}><ellipse cx="517" cy="480" rx="24" ry="24" fill="#fff" /><path d="M500 482 Q517 494 534 482" stroke="#2a1a10" strokeWidth="7" strokeLinecap="round" fill="none" /></g>
        <g className="fc-smile"><rect x="506" y="552" width="76" height="46" fill="#fff" /><path d="M518 566 Q543 593 569 561" stroke="#2a1a10" strokeWidth="8" strokeLinecap="round" fill="none" /></g>
      </g>
    </svg>
  );
}
