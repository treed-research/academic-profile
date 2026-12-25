import { aiNote, modules, site, thesis } from "../data/site.js";
import Figure from "./Figure.jsx";
import Frame from "./Frame.jsx";
import OpSecNote from "./OpSecNote.jsx";

export default function Study() {
  return (
    <Frame className="py-10 sm:py-14">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12" data-reveal>
        <header className="min-w-0">
          <div className="flex items-center gap-4">
            <img
              src="/images/education-mark.jpg"
              alt=""
              width="256"
              height="256"
              className="h-16 w-16 shrink-0 border border-rule object-contain"
            />
            <h1 className="font-name text-[2.5rem] leading-[1.05] font-medium tracking-tight sm:text-5xl">Study</h1>
          </div>
          <p className="mt-3 font-sans text-[0.8125rem] text-muted">
            Mark for this record. Original drawing. Not the university&apos;s crest.
          </p>
          <p className="mt-6 max-w-[68ch] font-name text-2xl leading-snug text-pretty">
            {site.degree}, {site.university}.
          </p>
          <div className="mt-5 max-w-[68ch] space-y-4 text-pretty">
            <p>
              Thomas Reed is a recent graduate of the {site.university} ({site.dates}). He holds an {site.degree}. That
              is the academic record on this site.
            </p>
            <p>
              Cyber security, as this degree names it, is the work of keeping systems trustworthy: who may read a thing,
              who may change it, and what happens when someone should not. He studied that subject at Kent.
            </p>
            {aiNote.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div className="mt-8 max-w-[68ch] border-l border-ink py-1 pl-5">
            <p className="font-sans text-xs font-medium tracking-[0.14em] text-muted uppercase">On record</p>
            <p className="mt-2 font-name text-xl">{site.degree}</p>
            <p className="mt-1">
              {site.university} · {site.dates} · {site.standing}
            </p>
            <p className="mt-4 text-pretty">
              <span className="font-medium">Thesis.</span> {thesis.title} — {thesis.summary}
            </p>
            <p className="mt-4 text-pretty text-muted">
              This page is his account of the qualification. It is not the university&apos;s site, and it does not use the
              university&apos;s mark.
            </p>
            <p className="mt-3">
              <a href={site.universityUrl} className="link" target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
                {site.university}
              </a>
            </p>
          </div>
          <div className="mt-10 max-w-[68ch]">
            <h2 className="font-name text-xl font-medium tracking-tight">Core modules</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {modules.map((name) => (
                <li key={name} className="border-t border-rule pt-2">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </header>
        <Figure
          src="/images/defence-figure.jpg"
          width="1600"
          height="900"
          alt="Line diagram of a document, a lock, and a shield. A dashed path is stopped at the shield."
          caption="Figure 2. A record, a lock, and a defence. Labels sit in the caption, not on the drawing."
        />
      </div>
      <section className="mt-12 border-t border-rule pt-8" aria-labelledby="study-opsec" data-reveal>
        <h2 id="study-opsec" className="sr-only">
          OpSec
        </h2>
        <OpSecNote />
      </section>
    </Frame>
  );
}
