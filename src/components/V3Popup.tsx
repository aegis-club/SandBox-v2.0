import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Mark } from './v3/Mark';
import { Arrow, V3Strip } from './v3/Strip';
import { V3_URL } from './v3/constants';

const SEEN_KEY = 'sbv3-popup-seen';
const OPEN_DELAY_MS = 900;

const readSeen = () => {
  try {
    return window.sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
};

const writeSeen = () => {
  try {
    window.sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    /* Storage can be blocked; the popup then shows on each visit. */
  }
};

/* A "SandBox v3.0 is coming" popup in the v3 visual language: yellow grid field,
   warm ink, carved SANDBOX strips, square corners, no shadows. Shows once per session. */
const V3Popup: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [sealed, setSealed] = useState(true);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const lastFocus = useRef<Element | null>(null);

  useEffect(() => {
    if (readSeen()) return;
    const t = window.setTimeout(() => {
      lastFocus.current = document.activeElement;
      setOpen(true);
    }, OPEN_DELAY_MS);
    return () => window.clearTimeout(t);
  }, []);

  const close = useCallback(() => {
    writeSeen();
    setOpen(false);
    setSealed(true);
    if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    // Carve the wordmarks open once the panel has breached.
    const carve = window.setTimeout(() => setSealed(false), 350);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(carve);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div className="v3 v3-pop" onClick={close}>
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="v3-pop-title"
        className="v3-pop__panel"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="v3-pop__head">
          <Mark size={30} fg="var(--ink)" bg="var(--y)" />
          <span className="label">SandBox</span>
          <span className="code">v3.0</span>
          <button ref={closeRef} type="button" className="sq-btn" onClick={close} aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 2 14 14M14 2 2 14" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          </button>
        </div>

        <div className="v3-pop__strips on-ink">
          <div className="strips">
            <V3Strip tone="yellow" cap="V3.0" sealed={sealed} row={0} />
            <V3Strip tone="paper" cap="2027" sealed={sealed} row={1} offset={0.5} />
          </div>
        </div>

        <div className="v3-pop__body grid-field">
          <h2 id="v3-pop-title" className="title">
            SandBox v3.0
            <br />
            is coming.
          </h2>
          <p className="lead">
            24 hours to break things and build them back safer. The third edition of the Aegis cybersecurity
            hackathon lands at DSCE, Bengaluru, in 2027.
          </p>

          <div className="facts">
            <div>
              <b>24</b>
              <span>Hours inside the sandbox</span>
            </div>
            <div>
              <b>8</b>
              <span>Security territories</span>
            </div>
            <div>
              <b>2027</b>
              <span>Dates to be announced</span>
            </div>
          </div>

          <p className="status">
            <i aria-hidden="true" />
            Registration is not open yet.
          </p>

          <div className="v3-pop__actions">
            <a className="btn btn--ink" href={V3_URL} target="_blank" rel="noopener noreferrer" onClick={writeSeen}>
              <span>Explore SandBox v3.0</span>
              <Arrow />
            </a>
            <button type="button" className="btn btn--line" onClick={close}>
              <span>Back to v2.0</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default V3Popup;
