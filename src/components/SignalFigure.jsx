export default function SignalFigure({ tone = "paper" }) {
  const terminal = tone === "terminal";
  const titleId = terminal ? "signal-title-term" : "signal-title";
  const captionId = terminal ? "signal-caption-term" : "signal-caption";

  return (
    <figure className={terminal ? "signal-wrap signal-wrap-term" : "signal-wrap"} data-reveal>
      <svg
        className="signal-figure"
        viewBox="0 0 560 240"
        role="img"
        aria-labelledby={`${titleId} ${captionId}`}
      >
        <title id={titleId}>Three nodes joined by a line: a record, a lock, and a model.</title>
        <defs>
          <linearGradient id={terminal ? "signal-glow-term" : "signal-glow"} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
            <stop offset="50%" stopColor="currentColor" stopOpacity="0.35" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect
          className="signal-base"
          x="24"
          y="28"
          width="512"
          height="150"
          rx="18"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.08"
        />
        <path className="signal-arc" d="M128 86 C220 26 340 26 432 86" />
        <line className="signal-link" x1="108" y1="108" x2="248" y2="108" />
        <line className="signal-link signal-link-slow" x1="284" y1="108" x2="424" y2="108" />
        <circle className="signal-dot" r="5" />
        <circle className="signal-dot signal-dot-late" r="3.5" />
        <g className="signal-node">
          <circle cx="90" cy="108" r="30" />
          <circle className="signal-ring" cx="90" cy="108" r="36" />
          <text x="90" y="164">
            record
          </text>
        </g>
        <g className="signal-node signal-node-late">
          <circle cx="266" cy="108" r="30" />
          <circle className="signal-ring signal-ring-late" cx="266" cy="108" r="36" />
          <text x="266" y="164">
            lock
          </text>
        </g>
        <g className="signal-node signal-node-later">
          <circle cx="442" cy="108" r="30" />
          <circle className="signal-ring signal-ring-later" cx="442" cy="108" r="36" />
          <text x="442" y="164">
            model
          </text>
        </g>
      </svg>
      <figcaption id={captionId}>
        Figure. A record, a lock, and a model. The signal moves along the links. Drawn for this page, not taken from a
        paper.
      </figcaption>
    </figure>
  );
}
