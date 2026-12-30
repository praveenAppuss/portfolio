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
    <>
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

      {/* Santa's sleigh & reindeer header flyover (pointer-events: none, glides above sticky navbar) */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-2 sm:top-3 pointer-events-none overflow-hidden z-[65] select-none"
      >
        <div className="festive-sleigh-track w-28 sm:w-40 md:w-48 opacity-45 sm:opacity-60">
          <svg
            viewBox="0 0 220 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto drop-shadow-[0_0_8px_rgba(253,230,138,0.22)]"
          >
            {/* Harness line */}
            <path
              d="M68 35 C95 37, 122 33, 184 31"
              stroke="#FDE68A"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeDasharray="3 2"
            />
            {/* Sleigh runner */}
            <path
              d="M12 46 H62 C69 46, 73 41, 71 36"
              stroke="#FDE68A"
              strokeOpacity="0.85"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M24 46 V40 M50 46 V40"
              stroke="#FDE68A"
              strokeOpacity="0.65"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Sleigh body & gift sack */}
            <path
              d="M16 25 C22 25, 24 34, 34 34 H56 C62 34, 65 28, 68 28 C66 37, 60 41, 52 41 H24 C17 41, 13 33, 16 25 Z"
              fill="#CBD5E1"
              fillOpacity="0.82"
            />
            <circle cx="28" cy="27" r="6" fill="#94A3B8" fillOpacity="0.75" />
            {/* Santa silhouette in sleigh */}
            <circle cx="43" cy="22" r="4.2" fill="#E2E8F0" fillOpacity="0.9" />
            <path
              d="M37 33 C37 28, 40 26, 43 26 C46 26, 49 28, 49 33 Z"
              fill="#E2E8F0"
              fillOpacity="0.88"
            />
            <path d="M39 19 L43 13 L47 19 Z" fill="#FDE68A" fillOpacity="0.8" />

            {/* Back reindeer */}
            <g transform="translate(110 14)" fill="#CBD5E1" fillOpacity="0.78">
              <ellipse cx="18" cy="18" rx="9" ry="4.5" />
              <path d="M24 16 L29 9 L32 10 L27 18 Z" />
              <circle cx="31" cy="9" r="2.8" />
              <path d="M29 6 L27 2 M31 6 L33 2" stroke="#CBD5E1" strokeOpacity="0.75" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M12 21 L9 29 M16 22 L15 29 M23 21 L27 28 M25 20 L31 26" stroke="#CBD5E1" strokeOpacity="0.78" strokeWidth="1.6" strokeLinecap="round" />
            </g>

            {/* Lead reindeer (Rudolph) */}
            <g transform="translate(158 10)" fill="#E2E8F0" fillOpacity="0.88">
              <ellipse cx="18" cy="18" rx="9.5" ry="4.6" />
              <path d="M25 16 L30 9 L33 10 L28 18 Z" />
              <circle cx="32" cy="9" r="2.9" />
              <path d="M30 6 L28 1.5 M32 6 L34.5 1.5" stroke="#E2E8F0" strokeOpacity="0.85" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M12 21 L8 29 M16 22 L15 29 M23 21 L28 28 M25 20 L32 25" stroke="#E2E8F0" strokeOpacity="0.86" strokeWidth="1.6" strokeLinecap="round" />
              {/* Soft warm-red Rudolph nose glow */}
              <circle cx="35.3" cy="9.4" r="1.7" fill="#FB7185" />
            </g>
          </svg>
        </div>
      </div>

      {/*
        Fixed bottom-right waving Santa corner badge.
        Positioned just above BackToTop (bottom-6 right-6) so they never overlap on scroll,
        and scaled down on narrow mobile viewports so it stays unobtrusive.

        To swap in a custom transparent .gif, .apng, or Lottie player later, replace the <svg> below with:
          <img src="/images/waving-santa.apng" alt="" className="w-full h-full object-contain" />
        or your <Lottie animationData={santaAnimation} loop /> component.
      */}
      <div
        aria-hidden="true"
        className="fixed bottom-[4.75rem] right-3 sm:bottom-20 sm:right-5 w-11 h-11 sm:w-16 sm:h-16 pointer-events-none z-[45] select-none opacity-80 sm:opacity-90"
      >
        <div className="festive-santa-bob w-full h-full">
          <svg
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
          >
            {/* Waving left arm */}
            <g className="festive-santa-arm">
              <path
                d="M24 46 C17 41, 13 33, 15 26"
                stroke="#DC2626"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <circle cx="15" cy="25" r="4" fill="#F8FAFC" />
              <circle cx="14.5" cy="22.5" r="3.2" fill="#FDE68A" fillOpacity="0.9" />
            </g>

            {/* Right arm resting */}
            <path
              d="M55 46 C61 50, 63 56, 60 61"
              stroke="#B91C1C"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            <circle cx="59.5" cy="61.5" r="3.6" fill="#F8FAFC" />

            {/* Coat torso */}
            <path
              d="M22 68 C22 52, 28 43, 40 43 C52 43, 58 52, 58 68 Z"
              fill="#DC2626"
            />
            {/* Coat center trim & belt */}
            <rect x="37.5" y="45" width="5" height="23" rx="2" fill="#F8FAFC" />
            <rect x="23" y="57" width="34" height="5" rx="2.5" fill="#1E293B" />
            <rect x="36.5" y="56.5" width="7" height="6" rx="1.2" stroke="#FDE68A" strokeWidth="1.5" fill="#0F172A" />
            {/* Bottom coat fur trim */}
            <rect x="20" y="66" width="40" height="5.5" rx="2.75" fill="#F8FAFC" />

            {/* Head & face */}
            <circle cx="40" cy="30" r="11.5" fill="#FED7AA" />
            {/* Eyes & rosy cheeks */}
            <circle cx="35.8" cy="29" r="1.4" fill="#0F172A" />
            <circle cx="44.2" cy="29" r="1.4" fill="#0F172A" />
            <circle cx="33" cy="32" r="2" fill="#FDA4AF" fillOpacity="0.65" />
            <circle cx="47" cy="32" r="2" fill="#FDA4AF" fillOpacity="0.65" />
            {/* Nose */}
            <circle cx="40" cy="31.2" r="1.8" fill="#FB7185" />

            {/* Fluffy beard & mustache */}
            <path
              d="M28.5 31 C28.5 41.5, 33.5 47.5, 40 47.5 C46.5 47.5, 51.5 41.5, 51.5 31 C48.5 34.5, 44.5 35.5, 40 35.5 C35.5 35.5, 31.5 34.5, 28.5 31 Z"
              fill="#F8FAFC"
            />
            <path
              d="M32 34.5 C34.5 32.5, 38 33, 40 34.5 C42 33, 45.5 32.5, 48 34.5"
              stroke="#E2E8F0"
              strokeWidth="1.4"
              strokeLinecap="round"
            />

            {/* Santa hat */}
            <path
              d="M28 24 C29 14, 37 10, 48 12 C53 13, 56 17, 57 22 L49 23 C45 19, 36 19, 28 24 Z"
              fill="#DC2626"
            />
            <rect x="27" y="21.5" width="26" height="5" rx="2.5" fill="#F8FAFC" />
            <circle cx="57" cy="22" r="3.4" fill="#F8FAFC" />
          </svg>
        </div>
      </div>
    </>
  )
}
