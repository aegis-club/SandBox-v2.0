import { Wordmark } from './Wordmark';

type Tone = 'ink' | 'paper' | 'yellow';

/* The v3 strip: fringe, end cap, a run of carved SANDBOX wordmarks, end cap, fringe. */
export function V3Strip({
  tone,
  cap,
  sealed = false,
  row = 0,
  count = 4,
  offset = 0,
}: {
  tone: Tone;
  cap: string;
  sealed?: boolean;
  row?: number;
  count?: number;
  /** Shift the run left by this many wordmark widths, so stacked rows don't line up. */
  offset?: number;
}) {
  return (
    <div className={`strip strip--${tone}${sealed ? ' is-sealed' : ''}`} aria-hidden="true">
      <span className="strip__fringe" />
      <span className="strip__cap">
        <span>{cap}</span>
      </span>
      <div className="strip__track">
        <div className="strip__run" style={{ marginLeft: `calc(var(--strip-h) * -6.42 * ${offset})` }}>
          {Array.from({ length: count }, (_, k) => (
            <Wordmark key={k} delay={row * 110 + k * 60} />
          ))}
        </div>
      </div>
      <span className="strip__cap strip__cap--end">
        <span>{cap}</span>
      </span>
      <span className="strip__fringe" />
    </div>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M9.3 3.7 13.1 7.5 1 7.5 1 8.5 13.1 8.5 9.3 12.3 10 13 15 8 10 3z" />
    </svg>
  );
}
