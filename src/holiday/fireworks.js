// New Year's fireworks: one full-screen canvas, no libraries, no sound.
// Plays once per browser session, then stops and removes itself.
import { isPreview } from './config';

const SEEN_KEY = 'tv-newyear-2027-fireworks-seen';

const START_DELAY = 400;  // ms after the homepage appears
const LAUNCH_FOR  = 5;    // seconds during which rockets go up
const FADE_FROM   = 6.5;  // the whole canvas fades out from here...
const END_AT      = 7.5;  // ...to here, then everything is removed
const GRAVITY     = 260;  // px/s²
const TRAIL_FADE  = 6;    // higher = shorter trails

const COLORS = ['#F2C14E', '#FFF4D6', '#F2C14E', '#FFF4D6', '#E2605C', '#6FA3E0'];
const EDGE = '#14213A';   // dark edge that keeps sparks visible on light backgrounds

function alreadySeen() {
  try { return sessionStorage.getItem(SEEN_KEY) === '1'; } catch { return false; }
}
function markSeen() {
  try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* storage blocked */ }
}

/** Starts the show if it should play. Returns a function that stops it. */
export function playFireworksOnce(messageCard) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || (alreadySeen() && !isPreview())) return undefined;

  let stop;
  const timer = setTimeout(() => {
    markSeen();
    stop = run(messageCard);
  }, START_DELAY);
  return () => { clearTimeout(timer); stop?.(); };
}

function run(messageCard) {
  const canvas = document.createElement('canvas');
  canvas.className = 'ny-fireworks';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  if (!ctx) return undefined;
  document.body.appendChild(canvas);

  let width, height;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
  };
  resize();
  window.addEventListener('resize', resize);

  const phone = width < 768;
  const sparksPerBurst = phone ? 48 : 110;
  const launchGap = phone ? 0.7 : 0.42;  // seconds between rockets
  const burstSpeed = phone ? 190 : 320;

  let rockets = [];
  let sparks = [];
  let time = 0, nextLaunch = 0, launched = 0, last = null, frame;

  const launch = () => {
    // Alternate sides so bursts spread across the screen.
    const x = width * ((launched % 2 ? 0.52 : 0.1) + Math.random() * 0.38);
    const rise = height * (0.6 + Math.random() * 0.22);
    rockets.push({
      x, y: height, vx: (Math.random() - 0.5) * 40,
      vy: -Math.sqrt(2 * GRAVITY * 2 * rise),
      color: COLORS[launched % COLORS.length],
    });
    launched++;
  };

  const burst = ({ x, y, color }) => {
    for (let i = 0; i < sparksPerBurst; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = burstSpeed * (0.35 + 0.65 * Math.sqrt(Math.random()));
      sparks.push({
        x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        age: 0, life: 1.1 + Math.random() * 0.8,
        color: Math.random() < 0.2 ? '#FFF4D6' : color,
      });
    }
  };

  // Draws the step just travelled. Earlier steps stay on the canvas and fade,
  // which is what makes the glowing trails.
  const trail = (p, dt, size, alpha) => {
    const x = p.x + p.vx * dt;
    const y = p.y + p.vy * dt;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineTo(x, y);
    p.x = x;
    p.y = y;
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = p.color;
    ctx.lineWidth = size;
    ctx.stroke();
    ctx.globalCompositeOperation = 'destination-over'; // edge goes underneath
    ctx.globalAlpha = alpha * 0.45;
    ctx.strokeStyle = EDGE;
    ctx.lineWidth = size + 2;
    ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';
  };

  const tick = (now) => {
    // At most ~60 steps a second, so fast screens look the same.
    if (last !== null && now - last < 12) { frame = requestAnimationFrame(tick); return; }
    // Capped step: a hidden tab pauses the show rather than skipping it.
    const dt = last === null ? 0 : Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    if (time >= END_AT) { stop(); return; }

    if (time < LAUNCH_FOR && time >= nextLaunch) {
      launch();
      nextLaunch = time + launchGap * (0.8 + Math.random() * 0.4);
    }

    // Fade what is already drawn (without tinting the page behind it).
    ctx.globalCompositeOperation = 'destination-out';
    ctx.globalAlpha = 1 - Math.exp(-TRAIL_FADE * dt);
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'source-over';

    rockets = rockets.filter((r) => {
      r.vy += GRAVITY * 2 * dt;
      if (r.vy > -40) { burst(r); return false; }
      trail(r, dt, 2.4, 0.95);
      return true;
    });

    const drag = Math.exp(-1.5 * dt);
    sparks = sparks.filter((s) => {
      s.age += dt;
      if (s.age >= s.life) return false;
      s.vx *= drag;
      s.vy = s.vy * drag + GRAVITY * 0.6 * dt;
      trail(s, dt, 1.9, 1 - (s.age / s.life) ** 2);
      return true;
    });

    // Keep the message clear: fireworks pass behind the card.
    const card = messageCard?.getBoundingClientRect();
    if (card) ctx.clearRect(card.left, card.top, card.width, card.height);

    canvas.style.opacity = Math.min(1, (END_AT - time) / (END_AT - FADE_FROM));
    frame = requestAnimationFrame(tick);
  };

  function stop() {
    cancelAnimationFrame(frame);
    window.removeEventListener('resize', resize);
    canvas.remove();
  }

  frame = requestAnimationFrame(tick);
  return stop;
}
