import { useState } from 'react';
import { newYearActive } from './config';
import './newyear.css';

const DISMISS_KEY = 'tv-newyear-2027-bar-dismissed';

function wasDismissed() {
  try { return sessionStorage.getItem(DISMISS_KEY) === '1'; } catch { return false; }
}

export default function NewYearBar() {
  const [hidden, setHidden] = useState(() => !newYearActive() || wasDismissed());
  if (hidden) return null;

  const dismiss = () => {
    try { sessionStorage.setItem(DISMISS_KEY, '1'); } catch { /* storage blocked */ }
    setHidden(true);
  };

  return (
    <div className="ny-bar" role="region" aria-label="New Year announcement">
      <p className="ny-bar__text">
        Happy New Year from Timberview RV Park!{' '}
        <span className="whitespace-nowrap">
          Open through the holidays · <a href="tel:9184577224" className="ny-bar__phone">(918) 457-7224</a>
        </span>
      </p>
      <button type="button" className="ny-bar__close" onClick={dismiss}
              aria-label="Close New Year announcement">
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" focusable="false"
             fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="2" y1="2" x2="12" y2="12" /><line x1="12" y1="2" x2="2" y2="12" />
        </svg>
      </button>
    </div>
  );
}
