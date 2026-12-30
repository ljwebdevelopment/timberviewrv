import { useEffect, useRef, useState } from 'react';
import { newYearActive } from './config';
import { playFireworksOnce } from './fireworks';
import './newyear.css';

export default function NewYearGreeting() {
  const [active] = useState(newYearActive);
  const cardRef = useRef(null);

  useEffect(() => {
    if (active) return playFireworksOnce(cardRef.current);
  }, [active]);

  if (!active) return null;

  return (
    <section className="ny-section" aria-labelledby="ny-heading">
      <div ref={cardRef} className="ny-card">
        <h2 id="ny-heading" className="ny-heading">
          Happy New Year from Timberview RV Park
        </h2>
        <div className="ny-rule" aria-hidden="true" />
        <p className="ny-text">
          Thank you for being part of our Timberview family. Wishing you safe travels,
          warm campfires, and good company in 2027.
        </p>
        <a href="tel:9184577224" className="ny-call">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false"
               fill="currentColor">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
          </svg>
          Call (918) 457-7224
        </a>
      </div>
    </section>
  );
}
