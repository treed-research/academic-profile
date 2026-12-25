import { opsecNote } from "../data/site.js";
import Figure from "./Figure.jsx";

export default function OpSecNote({ showFigure = false, className = "" }) {
  return (
    <div className={`opsec-panel min-w-0 ${className}`}>
      <p className="font-sans text-xs font-medium tracking-[0.14em] text-muted uppercase">OpSec · privacy</p>
      <p className="mt-2 font-name text-xl leading-snug tracking-tight">Personal privacy, not a toolkit claim.</p>
      <div className="mt-3 max-w-[68ch] space-y-3 text-pretty">
        {opsecNote.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      {showFigure ? (
        <Figure
          className="mt-6 max-w-md"
          src="/images/opsec-hygiene.jpg"
          width="1024"
          height="768"
          alt="Ink drawing of a clasped notebook, a small key, and a sealed envelope on cream paper"
          caption="Figure. Careful sharing: a notebook, a key, a seal. Original drawing for this page. Not a product shot."
        />
      ) : null}
    </div>
  );
}
