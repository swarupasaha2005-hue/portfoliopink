export default function GrainOverlay() {
  return (
    <div className="pointer-events-none absolute inset-0 z-30 opacity-[0.1] mix-blend-overlay">
      <svg width="100%" height="100%">
        <filter id="hero-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-grain)" />
      </svg>
    </div>
  );
}
