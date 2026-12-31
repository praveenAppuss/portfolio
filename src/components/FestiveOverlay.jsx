import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'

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
  // Primary: /public/santa.mp4, fallback: /public/santa.gif, or null if absent.
  const [mediaMode, setMediaMode] = useState('video')
  const [mediaReady, setMediaReady] = useState(false)
  const prefersReducedMotion = useReducedMotion()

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

      {/* Santa's sleigh & 4 flying reindeer header flyover (pointer-events: none, glides above sticky navbar) */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-1.5 sm:top-2.5 pointer-events-none overflow-hidden z-[65] select-none"
      >
        <div className="festive-sleigh-track w-44 sm:w-64 md:w-80 opacity-65 sm:opacity-80">
          <div className="festive-sleigh-bob">
            <svg
              viewBox="0 0 420 88"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto drop-shadow-[0_0_10px_rgba(253,230,138,0.28)]"
            >
              <defs>
                <linearGradient id="stardustTrail" x1="4" y1="58" x2="104" y2="58" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FDE68A" stopOpacity="0" />
                  <stop offset="55%" stopColor="#FDE68A" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#FEF3C7" stopOpacity="0.72" />
                </linearGradient>

                <radialGradient id="rudolphGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FB7185" stopOpacity="0.95" />
                  <stop offset="45%" stopColor="#F43F5E" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#F43F5E" stopOpacity="0" />
                </radialGradient>

                {/* Graceful leaping reindeer silhouette */}
                <g id="flying-reindeer">
                  {/* Tail */}
                  <path d="M14 23 C11 21, 9 19, 10 17 C12 18, 14 20, 15 22 Z" />
                  {/* Hind legs sweeping back in mid-air */}
                  <path d="M17 26 C13 30, 8 34, 3 36 C2.5 36.2, 3.2 37.4, 4.4 37 C9.5 35, 14.5 31.5, 19.5 27.5 Z" />
                  <path d="M21 26 C17 31, 13 36, 9 39 C8.5 39.4, 9.4 40.4, 10.4 39.8 C15 36.8, 19 32, 23 27 Z" opacity="0.88" />
                  {/* Front legs tucked & leaping forward */}
                  <path d="M35 25 C40 27.5, 45 26, 49 22 C49.6 21.4, 48.6 20.4, 47.8 21 C44 24, 40 24.5, 36.5 23 Z" />
                  <path d="M33 26.5 C38 30, 42 32.5, 46 30.5 C46.8 30, 46.2 28.8, 45.2 29.2 C41.8 30.6, 38.4 28.5, 35 25 Z" opacity="0.88" />
                  {/* Sculpted torso & arched neck */}
                  <path d="M14 23 C15 19.5, 20 19, 26 19.5 C30 20, 33 18, 35 14.5 C36.5 11.5, 38 9, 40.5 8 C42 7.4, 43.2 8.2, 43 9.4 C44.5 9.2, 46.8 9.6, 48 10.6 C48.7 11.2, 48.3 12.2, 47.2 12.5 C45.2 13, 43.5 12.8, 42.2 12.5 C40.5 15.5, 39.8 20.5, 37.5 24 C35.5 27, 31 28, 25 27 C20 26.5, 16 26.5, 14 23 Z" />
                  {/* Alert ear */}
                  <path d="M40.5 8.5 L38.2 5.8 L41.2 7.2 Z" />
                  {/* Branching antlers */}
                  <path
                    d="M41.2 7.8 C40.5 5, 38.5 3, 36 1.5 M39.4 4.8 C39.8 3, 40.8 1.8, 42 1 M42.2 7.6 C42.8 5, 44.5 3.2, 46.8 2.2 M43.6 4.8 C43.2 3.2, 42.5 2, 41.5 1.2"
                    stroke="currentColor"
                    strokeWidth="1.05"
                    strokeLinecap="round"
                  />
                </g>
              </defs>

              {/* Magical fading golden stardust trail behind runners */}
              <path
                d="M6 68 Q46 72 94 64"
                stroke="url(#stardustTrail)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M14 61 Q52 64 90 58"
                stroke="url(#stardustTrail)"
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeDasharray="3 4"
              />
              <g fill="#FDE68A">
                <circle cx="24" cy="64" r="1.1" opacity="0.28" />
                <circle cx="42" cy="70" r="1.4" opacity="0.42" />
                <circle cx="58" cy="61" r="1.2" opacity="0.52" />
                <circle cx="72" cy="68" r="1.6" opacity="0.68" />
                <circle cx="84" cy="59" r="1.2" opacity="0.72" />
                <path d="M64 56 L65.2 58.6 L67.8 59.8 L65.2 61 L64 63.6 L62.8 61 L60.2 59.8 L62.8 58.6 Z" opacity="0.75" />
                <path d="M35 58 L35.8 59.8 L37.6 60.6 L35.8 61.4 L35 63.2 L34.2 61.4 L32.4 60.6 L34.2 59.8 Z" opacity="0.45" />
              </g>
              <circle cx="78" cy="64" r="1.1" fill="#F8FAFC" opacity="0.65" />
              <circle cx="50" cy="66" r="0.9" fill="#F8FAFC" opacity="0.42" />

              {/* Ornate curled sleigh runners */}
              <path
                d="M84 61 C80 61, 79 68, 86 68 H152 C161 68, 166 61, 162 55 C160 52, 155 53, 156 56.5"
                stroke="#FDE68A"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d="M105 68 Q107 62 110 59 M139 68 Q141 62 144 58"
                stroke="#FDE68A"
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              {/* Classic curved sleigh body */}
              <path
                d="M90 38 C94 37, 97 45, 104 49 C113 54, 130 53, 139 47 C145 43, 151 37, 157 39 C159 40, 156 44, 154 47 C151 55, 145 61, 135 61 H102 C92 61, 87 53, 87 43 C87 40, 88 38.5, 90 38 Z"
                fill="#E2E8F0"
              />
              {/* Warm-gold sleigh trim accent */}
              <path
                d="M90 39.5 C95 42, 101 50, 114 52 C128 54, 143 49, 155 40.5"
                stroke="#FDE68A"
                strokeOpacity="0.78"
                strokeWidth="1.2"
                strokeLinecap="round"
              />

              {/* Bulging gift sack silhouette */}
              <path
                d="M96 44 C94 36, 99 28, 107 28 C114 28, 119 35, 118 44 C115 48, 104 50, 96 44 Z"
                fill="#CBD5E1"
              />
              <path d="M103 28 L106 23.5 L110 27 L112.5 24 L110 29.5 Z" fill="#FDE68A" fillOpacity="0.85" />

              {/* Santa leaning forward holding reins */}
              <g fill="#F8FAFC">
                <path d="M114 48 C115 39, 120 32, 127 31 C132 30.5, 137 35, 136 44 L132 49 Z" />
                <path
                  d="M128 35 C134 35, 139 37, 143 39"
                  stroke="#F8FAFC"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                {/* Head & beard */}
                <path d="M125 25 C127 22, 132 22, 134 25 C136 28, 135 33, 131 35 C127 36, 124 33, 125 25 Z" />
                {/* Classic hat with trailing pom-pom */}
                <path d="M124 24 C123 18, 128 15, 133 17.5 C134.5 18.2, 131 20, 126.5 19.5 C123.5 19.2, 120.5 21, 118.5 23.5 Z" />
                <circle cx="117.5" cy="24" r="2" fill="#FDE68A" />
              </g>

              {/* Curved golden reins connecting Santa to the staggered reindeer team */}
              <path
                d="M143 39 C164 46, 188 45, 218 41 C242 38, 272 30, 314 23 C335 19.5, 354 15, 370 12"
                stroke="#FDE68A"
                strokeOpacity="0.62"
                strokeWidth="1.15"
                strokeLinecap="round"
              />
              <path
                d="M143 39 C170 49, 202 48, 232 42 C264 36, 294 27, 336 20"
                stroke="#FDE68A"
                strokeOpacity="0.35"
                strokeWidth="0.9"
                strokeLinecap="round"
              />

              {/* Staggered 4-reindeer team arcing upwards */}
              <g fill="#E2E8F0" className="text-ink-200">
                <use href="#flying-reindeer" transform="translate(182 28) scale(0.92)" opacity="0.86" />
                <use href="#flying-reindeer" transform="translate(228 21) scale(0.95) rotate(-3)" opacity="0.91" />
                <use href="#flying-reindeer" transform="translate(276 14) scale(0.98) rotate(-5)" opacity="0.95" />
                <g transform="translate(324 7) scale(1.03) rotate(-7)">
                  <use href="#flying-reindeer" fill="#F8FAFC" />
                  {/* Soft glowing red Rudolph nose */}
                  <circle cx="48.2" cy="11.2" r="5" fill="url(#rudolphGlow)" />
                  <circle cx="48.2" cy="11.2" r="1.65" fill="#FB7185" />
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>

      {/*
        Fixed bottom-right live-action Santa overlay (MP4 with mix-blend-screen on outermost wrapper).
        Keeping mix-blend-screen on the outermost fixed element (without opacity or drop-shadow)
        lets black pixels blend out directly against the dark portfolio background.
      */}
      {!prefersReducedMotion && mediaMode !== 'none' && (
        <div
          aria-hidden="true"
          className={`festive-live-santa fixed bottom-0 right-2 sm:right-4 pointer-events-none z-40 select-none mix-blend-screen ${
            mediaReady ? '' : 'invisible'
          }`}
        >
          {mediaMode === 'video' ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              onLoadedData={() => setMediaReady(true)}
              onError={() => {
                setMediaReady(false)
                setMediaMode('gif')
              }}
              className="h-full w-auto object-contain object-right-bottom scale-[1.22] origin-bottom-right translate-x-[16%] translate-y-[6%] contrast-[1.06]"
            >
              <source
                src="/santa.mp4"
                type="video/mp4"
                onError={() => {
                  setMediaReady(false)
                  setMediaMode('gif')
                }}
              />
            </video>
          ) : (
            <img
              src="/santa.gif"
              alt=""
              aria-hidden="true"
              onLoad={() => setMediaReady(true)}
              onError={() => {
                setMediaReady(false)
                setMediaMode('none')
              }}
              className="h-full w-auto object-contain object-right-bottom"
            />
          )}
        </div>
      )}
    </>
  )
}
