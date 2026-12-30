// Deterministic particle presets so renders stay pure and lightweight.
const TWINKLE_STARS = [
  { id: 's1', top: '7%', left: '11%', size: 2, gold: false, delay: '0s', duration: '3.8s' },
  { id: 's2', top: '14%', left: '28%', size: 2.5, gold: true, delay: '1.1s', duration: '4.4s' },
  { id: 's3', top: '9%', left: '47%', size: 2, gold: false, delay: '0.6s', duration: '3.4s' },
  { id: 's4', top: '18%', left: '66%', size: 3, gold: true, delay: '2.2s', duration: '4.8s' },
  { id: 's5', top: '11%', left: '83%', size: 2, gold: false, delay: '1.7s', duration: '3.6s' },
  { id: 's6', top: '26%', left: '16%', size: 2, gold: true, delay: '0.4s', duration: '4.2s' },
  { id: 's7', top: '31%', left: '74%', size: 2.5, gold: false, delay: '2.8s', duration: '4.5s' },
  { id: 's8', top: '42%', left: '91%', size: 2, gold: true, delay: '1.3s', duration: '3.9s' },
  { id: 's9', top: '54%', left: '8%', size: 2.5, gold: false, delay: '0.9s', duration: '4.6s' },
  { id: 's10', top: '63%', left: '86%', size: 2, gold: true, delay: '2.4s', duration: '4.1s' },
  { id: 's11', top: '76%', left: '21%', size: 2, gold: false, delay: '1.5s', duration: '3.7s' },
  { id: 's12', top: '82%', left: '68%', size: 2.5, gold: true, delay: '0.2s', duration: '4.9s' },
]

const SNOW_PARTICLES = [
  { id: 'f1', left: '4%', size: 3, gold: false, duration: '15s', delay: '-2s', drift: '14px', opacity: 0.42 },
  { id: 'f2', left: '10%', size: 2, gold: true, duration: '18s', delay: '-7s', drift: '-12px', opacity: 0.34 },
  { id: 'f3', left: '17%', size: 3.5, gold: false, duration: '14s', delay: '-11s', drift: '18px', opacity: 0.38 },
  { id: 'f4', left: '24%', size: 2.5, gold: false, duration: '20s', delay: '-4s', drift: '-16px', opacity: 0.3 },
  { id: 'f5', left: '31%', size: 3, gold: true, duration: '16s', delay: '-9s', drift: '10px', opacity: 0.36 },
  { id: 'f6', left: '38%', size: 2, gold: false, duration: '19s', delay: '-14s', drift: '-14px', opacity: 0.28 },
  { id: 'f7', left: '45%', size: 4, gold: false, duration: '13.5s', delay: '-3s', drift: '16px', opacity: 0.4 },
  { id: 'f8', left: '52%', size: 2.5, gold: true, duration: '17.5s', delay: '-8s', drift: '-10px', opacity: 0.32 },
  { id: 'f9', left: '59%', size: 3, gold: false, duration: '15.5s', delay: '-12s', drift: '12px', opacity: 0.36 },
  { id: 'f10', left: '66%', size: 2, gold: false, duration: '21s', delay: '-5s', drift: '-18px', opacity: 0.26 },
  { id: 'f11', left: '73%', size: 3.5, gold: true, duration: '16.5s', delay: '-10s', drift: '14px', opacity: 0.35 },
  { id: 'f12', left: '80%', size: 2.5, gold: false, duration: '18.5s', delay: '-1s', drift: '-12px', opacity: 0.32 },
  { id: 'f13', left: '87%', size: 3, gold: false, duration: '14.5s', delay: '-6s', drift: '16px', opacity: 0.38 },
  { id: 'f14', left: '94%', size: 2.5, gold: true, duration: '19.5s', delay: '-13s', drift: '-14px', opacity: 0.34 },
]

/**
 * Non-intrusive dark-mode festive overlay.
 * Uses pointer-events: none and subtle opacity so page readability and interactions stay unaffected.
 */
export default function FestiveOverlay() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-[45] select-none"
    >
      {/* Twinkling white & soft warm-gold background stars */}
      {TWINKLE_STARS.map((star) => (
        <span
          key={star.id}
          className={`festive-star ${star.gold ? 'festive-star--gold' : 'festive-star--white'}`}
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}

      {/* Gentle downward snowfall & warm-gold dust particles */}
      {SNOW_PARTICLES.map((flake) => (
        <span
          key={flake.id}
          className={`festive-flake ${flake.gold ? 'festive-flake--gold' : 'festive-flake--white'}`}
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            '--festive-drift': flake.drift,
          }}
        />
      ))}

      {/* Occasional shooting star & subtle sparkle flash in the upper-right sky */}
      <span className="festive-shooting-star" />
      <span className="festive-sparkle-flash" />
    </div>
  )
}
