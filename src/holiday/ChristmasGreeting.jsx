import { useEffect, useMemo, useRef, useState } from 'react';
import { christmasActive, prefersReducedMotion } from './config';
import './christmas.css';

// Bulb colours cycle along the string: warm white, gold, red, warm white, green.
const BULBS = ['#FFF1CF', '#E0B24F', '#C7383C', '#FFF1CF', '#4F8F45'];
const SEGMENTS = 26; // 26 × 120px swags covers screens up to ~3100px wide

function makeFlakes(count) {
  return Array.from({ length: count }, () => {
    const size = 2 + Math.random() * 4.5;
    return {
      left: Math.random() * 100,
      size,
      opacity: 0.35 + Math.random() * 0.4,
      duration: 9 + Math.random() * 9,      // seconds to fall
      delay: -Math.random() * 18,           // negative: already mid-fall on load
      drift: (Math.random() * 2 - 1) * 40,  // px of sideways sway
      blur: size > 5 ? 1 : 0,
    };
  });
}

function LightString() {
  return (
    <div className="xmas-lights" aria-hidden="true">
      {Array.from({ length: SEGMENTS }, (_, s) => (
        <svg key={s} width="120" height="34" viewBox="0 0 120 34" focusable="false">
          <path d="M0 2 Q60 26 120 2" fill="none" stroke="#2a1a0e" strokeWidth="1.6" />
          {[30, 60, 90].map((x, b) => {
            const i = s * 3 + b;
            const y = 2 + 24 * (1 - Math.pow((x - 60) / 60, 2)) / 2 + 0.5;
            const color = BULBS[i % BULBS.length];
            return (
              <g key={x} transform={`translate(${x} ${y})`}>
                <rect x="-2.2" y="0" width="4.4" height="4" rx="1" fill="#3b2a1a" />
                <ellipse className="xmas-bulb" cx="0" cy="8.5" rx="3.6" ry="5.2" fill={color}
                         style={{ '--glow': color, animationDelay: `${-((i * 0.73) % 3.2).toFixed(2)}s`,
                                  animationDuration: `${2.6 + (i % 4) * 0.45}s` }} />
              </g>
            );
          })}
        </svg>
      ))}
    </div>
  );
}

function Tree() {
  return (
    <svg className="xmas-tree" viewBox="0 0 120 150" width="120" height="150"
         aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="xmasStarGlow">
          <stop offset="0%" stopColor="#FFE7A3" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#E0B24F" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* trunk */}
      <rect x="53" y="122" width="14" height="20" rx="2" fill="#6B4226" />
      <rect x="53" y="122" width="5" height="20" fill="#4A2C18" opacity="0.5" />
      {/* boughs: three tiers, darker underside for depth */}
      <path d="M60 70 L104 126 Q60 134 16 126 Z" fill="#1E3D1A" />
      <path d="M60 66 L100 122 Q60 128 20 122 Z" fill="#2D5A27" />
      <path d="M60 44 L92 94 Q60 101 28 94 Z" fill="#1E3D1A" />
      <path d="M60 40 L88 90 Q60 96 32 90 Z" fill="#3D7A35" />
      <path d="M60 22 L80 62 Q60 68 40 62 Z" fill="#2D5A27" />
      <path d="M60 18 L77 58 Q60 63 43 58 Z" fill="#4F8F45" />
      {/* garland */}
      <path d="M41 60 Q60 70 76 57" fill="none" stroke="#D4BFA0" strokeWidth="1.3" opacity="0.8" />
      <path d="M33 88 Q62 100 86 85" fill="none" stroke="#D4BFA0" strokeWidth="1.3" opacity="0.8" />
      <path d="M22 119 Q60 133 98 118" fill="none" stroke="#D4BFA0" strokeWidth="1.3" opacity="0.8" />
      {/* ornaments */}
      <circle cx="50" cy="73" r="3.4" fill="#A3262A" />
      <circle cx="72" cy="80" r="3.1" fill="#E0B24F" />
      <circle cx="40" cy="104" r="3.4" fill="#E0B24F" />
      <circle cx="63" cy="110" r="3.6" fill="#A3262A" />
      <circle cx="86" cy="108" r="3.1" fill="#FAF7F2" />
      <circle cx="58" cy="48" r="2.8" fill="#FAF7F2" />
      {/* star */}
      <circle className="xmas-star-glow" cx="60" cy="16" r="16" fill="url(#xmasStarGlow)" />
      <path className="xmas-star"
            d="M60 4 L63.5 12.2 L72.4 12.9 L65.6 18.7 L67.7 27.4 L60 22.7 L52.3 27.4 L54.4 18.7 L47.6 12.9 L56.5 12.2 Z"
            fill="#E0B24F" stroke="#B88A2E" strokeWidth="0.8" strokeLinejoin="round" />
    </svg>
  );
}

function PineSprig({ flip }) {
  return (
    <svg className={`xmas-sprig ${flip ? 'xmas-sprig--flip' : ''}`} viewBox="0 0 90 40"
         width="90" height="40" aria-hidden="true" focusable="false">
      <path d="M4 30 Q45 22 86 10" stroke="#4A2C18" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {Array.from({ length: 9 }, (_, i) => {
        const x = 12 + i * 8.5, y = 28.6 - i * 2.2;
        return (
          <g key={i} stroke={i % 2 ? '#2D5A27' : '#3D7A35'} strokeWidth="1.5" strokeLinecap="round">
            <line x1={x} y1={y} x2={x - 5} y2={y - 9} />
            <line x1={x} y1={y} x2={x - 3} y2={y + 8} />
          </g>
        );
      })}
      <circle cx="22" cy="31" r="3" fill="#A3262A" />
      <circle cx="27" cy="33" r="2.6" fill="#A3262A" />
      <circle cx="25.5" cy="28" r="2.4" fill="#8E1F23" />
    </svg>
  );
}

export default function ChristmasGreeting() {
  const [active] = useState(christmasActive);
  const [reduced, setReduced] = useState(false);
  const [flakeCount, setFlakeCount] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  // Decide motion + snow density on the client only.
  useEffect(() => {
    if (!active) return;
    const r = prefersReducedMotion();
    setReduced(r);
    const small = window.matchMedia && window.matchMedia('(max-width: 640px)').matches;
    setFlakeCount(r ? 0 : small ? 24 : 54);
  }, [active]);

  // Fade the heading in when the section scrolls into view.
  useEffect(() => {
    if (!active) return;
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || prefersReducedMotion()) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [active]);

  const flakes = useMemo(() => makeFlakes(flakeCount), [flakeCount]);

  if (!active) return null;

  return (
    <section ref={ref} aria-labelledby="xmas-heading"
             className={`xmas-section ${visible ? 'is-visible' : ''} ${reduced ? 'is-reduced' : ''}`}>
      <LightString />

      <div className="xmas-snow" aria-hidden="true">
        {flakes.map((f, i) => (
          <span key={i} className="xmas-flake"
                style={{
                  left: `${f.left}%`, width: f.size, height: f.size, opacity: f.opacity,
                  animationDuration: `${f.duration}s`, animationDelay: `${f.delay}s`,
                  filter: f.blur ? 'blur(1px)' : undefined, '--drift': `${f.drift}px`,
                }} />
        ))}
      </div>

      <div className="xmas-card">
        <div className="xmas-card__tree"><Tree /></div>

        <div className="xmas-card__body">
          <div className="xmas-card__sprigs" aria-hidden="true">
            <PineSprig /><span className="xmas-card__rule" /><PineSprig flip />
          </div>
          <h2 id="xmas-heading" className="xmas-heading">
            Merry Christmas &amp; Happy New Year
          </h2>
          <p className="xmas-text">
            From our family to yours, thank you for making Timber View your home away
            from home this year. Whether you're here for a night or the whole season,
            we're grateful you're part of our park. Warm wishes for a peaceful Christmas
            and a bright 2027.
          </p>
          <p className="xmas-signature">— The Timber View Family</p>
          <a href="tel:9184577224" className="xmas-call">
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false"
                 fill="currentColor">
              <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
            </svg>
            Call (918) 457-7224
          </a>
        </div>
      </div>
    </section>
  );
}
