import { methods } from "../data/site.js";
import Frame from "./Frame.jsx";
import OpSecNote from "./OpSecNote.jsx";

export default function Method() {
  return (
    <Frame className="py-10 sm:py-14">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14" data-reveal>
        <header>
          <h1 className="font-name text-[2.5rem] leading-[1.05] font-medium tracking-tight sm:text-5xl">Method</h1>
          <p className="mt-4 max-w-[68ch] text-pretty">
            How this academic profile is written: plain speech, a clear line around what is confirmed, and as little
            stored as the page allows.
          </p>
          <blockquote className="mt-6 max-w-[68ch] border-l border-ink py-1 pl-5 font-name text-2xl leading-snug text-pretty">
            Only what is confirmed goes on the page.
          </blockquote>
        </header>

        <ol>
          {methods.map((item, index) => (
            <li key={item.name} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 border-t border-rule py-4">
              <span className="pt-1 font-sans text-sm text-muted tabular-nums">0{index + 1}</span>
              <div className="min-w-0">
                <h2 className="font-name text-xl font-medium tracking-tight">{item.name}</h2>
                <p className="mt-2 max-w-[65ch] text-pretty">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <section className="mt-12 border-t border-rule pt-8" aria-labelledby="method-opsec" data-reveal>
        <h2 id="method-opsec" className="sr-only">
          OpSec on these pages
        </h2>
        <OpSecNote showFigure />
      </section>
    </Frame>
  );
}
