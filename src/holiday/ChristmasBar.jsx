import { useState } from 'react';
import { christmasActive } from './config';
import './christmas.css';

const DISMISS_KEY = 'tv-xmas-2026-bar-dismissed';

function wasDismissed() {
  try { return sessionStorage.getItem(DISMISS_KEY) === '1'; } catch { return false; }
}

export default function ChristmasBar() {
  const [hidden, setHidden] = useState(() => !christmasActive() || wasDismissed());
  if (hidden) return null;

  const dismiss = () => {
    try { sessionStorage.setItem(DISMISS_KEY, '1'); } catch { /* storage blocked */ }
    setHidden(true);
  };

  return (
    <div className="xmas-bar" role="region" aria-label="Holiday announcement">
      <p className="xmas-bar__text">
        <span className="xmas-bar__shine" aria-hidden="true" />
        <span aria-hidden="true">🎄 </span>
        Merry Christmas from all of us at Timber View RV Park!{' '}
        <span className="whitespace-nowrap">
          Open through the holidays · <a href="tel:9184577224" className="xmas-bar__phone">(918) 457-7224</a>
        </span>
      </p>
      <button type="button" className="xmas-bar__close" onClick={dismiss}
              aria-label="Close holiday announcement">
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false"
             fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="2" y1="2" x2="12" y2="12" /><line x1="12" y1="2" x2="2" y2="12" />
        </svg>
      </button>
    </div>
  );
}
