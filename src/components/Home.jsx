import { aiNote, certifications, focusAreas, site, thesis } from "../data/site.js";
import Figure from "./Figure.jsx";
import Frame from "./Frame.jsx";
import OpSecNote from "./OpSecNote.jsx";
import RouteLink from "./RouteLink.jsx";
import SignalFigure from "./SignalFigure.jsx";

export default function Home() {
  return (
    <Frame className="py-10 sm:py-14">
      <div className="grid items-start gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12" data-reveal>
        <Figure
          priority
          src="/images/desk-study.jpg"
          width="768"
          height="1024"
          alt="Ink and wash drawing of a person at a desk, seen from behind, with a lamp, papers, and a laptop"
          caption="Figure 1. Desk study, drawn for this page. It is not a photograph."
          className="mx-auto w-full max-w-[17rem] lg:mx-0"
        />
        <header className="min-w-0">
          <p className="font-sans text-xs font-medium tracking-[0.16em] text-muted uppercase">
            <a href={site.universityUrl} className="link" target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
              {site.university}
            </a>
          </p>
          <h1 className="mt-2 font-name text-[2.75rem] leading-[1.02] font-medium tracking-tight sm:text-6xl">{site.name}</h1>
          <p className="mt-3 font-name text-xl leading-snug sm:text-2xl">
            {site.standing} · {site.degree}
          </p>
          <div className="mt-5 max-w-[68ch] space-y-4 text-pretty">
            <p>
              Thomas Reed is a recent graduate of the {site.university} ({site.dates}). He holds an {site.degree}. The
              degree is about keeping systems trustworthy: who may read a thing, who may change it, and what happens when
              someone should not.
            </p>
            <p>
              He is based in Ashford. Cyber security is the degree. His thesis, {thesis.title}, studied LLM safety
              alignment under cybersecurity fine-tuning.
            </p>
          </div>
        </header>
      </div>

      <section className="chapter-block" aria-labelledby="education" data-reveal>
        <div className="chapter">
          <p className="chapter-index">01</p>
          <div className="flex min-w-0 items-center gap-4">
            <img
              src="/images/education-mark.jpg"
              alt=""
              width="256"
              height="256"
              className="h-16 w-16 shrink-0 border border-rule object-contain"
            />
            <div className="min-w-0">
              <h2 id="education" className="chapter-title">
                Education
              </h2>
              <p className="chapter-note">Mark for this record. Original drawing. Not the university&apos;s crest.</p>
            </div>
          </div>
        </div>
        <div className="mt-6 max-w-[68ch] border-l border-ink py-1 pl-5">
          <p className="font-sans text-xs font-medium tracking-[0.14em] text-muted uppercase">Degree</p>
          <p className="mt-1 font-name text-2xl leading-snug">{site.degree}</p>
          <p className="mt-1">
            {site.university} · {site.dates} · {site.standing}
          </p>
          <p className="mt-3 text-pretty text-muted">
            Thesis: {thesis.title} — {thesis.subtitle}.
          </p>
          <p className="mt-3">
            <RouteLink href="/study" className="link">
              The qualification
            </RouteLink>
          </p>
        </div>
      </section>

      <section className="chapter-block" aria-labelledby="focus" data-reveal>
        <div className="chapter">
          <p className="chapter-index">02</p>
          <h2 id="focus" className="chapter-title">
            <span className="status-mark" aria-hidden="true" />
            Focus
          </h2>
        </div>
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <SignalFigure />
          <div className="min-w-0 max-w-[68ch]">
            <blockquote className="font-name text-[1.65rem] leading-snug text-pretty">
              Who may read a thing, who may change it, and what happens when someone should not.
            </blockquote>
            {aiNote.map((line) => (
              <p key={line} className="mt-4 text-pretty">
                {line}
              </p>
            ))}
            <Figure
              className="mt-6"
              src="/images/ai-interest.jpg"
              width="1600"
              height="900"
              alt="Ink drawing of notebook nodes linked toward a lock, suggesting AI inquiry beside security"
              caption="Figure. LLM safety alignment beside the degree. Illustration of the research focus."
            />
            <p className="mt-4">
              <RouteLink href="/method" className="link">
                How the pages are written
              </RouteLink>
            </p>
          </div>
        </div>
      </section>

      <section className="mt-10 border border-rule bg-field/60 px-5 py-6 sm:px-6" aria-labelledby="opsec" data-reveal>
        <h2 id="opsec" className="sr-only">
          OpSec
        </h2>
        <OpSecNote showFigure />
      </section>

      <section className="chapter-block" aria-labelledby="on-record" data-reveal>
        <div className="chapter">
          <p className="chapter-index">03</p>
          <h2 id="on-record" className="chapter-title">
            On this page
          </h2>
        </div>
        <p className="mt-4 max-w-[68ch] text-pretty text-muted">
          What the profile presents from the confirmed academic record.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-x-12">
          {focusAreas.map((area, index) => (
            <article key={area.id} className="work-row min-w-0">
              <p className="chapter-index">{String(index + 1).padStart(2, "0")}</p>
              <div className="min-w-0">
                <h3 className="font-name text-xl font-medium tracking-tight">{area.name}</h3>
                <p className="mt-1 font-sans text-sm text-muted">{area.kicker}</p>
                <p className="mt-3 text-pretty">{area.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 max-w-[68ch]">
          <h3 className="font-name text-xl font-medium tracking-tight">Certifications</h3>
          <ul className="mt-4 grid gap-3">
            {certifications.map((cert) => (
              <li key={cert.name} className="border-t border-rule pt-3">
                <p className="font-medium">{cert.name}</p>
                <p className="mt-1 font-sans text-sm text-muted">{cert.issuer}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 max-w-[68ch] font-sans text-sm leading-relaxed text-muted text-pretty">
          Elsewhere, quietly:{" "}
          <a href={site.websitesUrl} className="link" target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
            Websites by Thomas
          </a>
          , and a cooking site from the <span lang="fr">{site.diploma}</span> at {site.school} —{" "}
          <a href={site.cookingUrl} className="link" target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
            chef-thomas-rho
          </a>
          . Neither is the academic record.
        </p>
      </section>

      <section className="chapter-block" aria-labelledby="contact" data-reveal>
        <div className="chapter">
          <p className="chapter-index">04</p>
          <h2 id="contact" className="chapter-title">
            Contact
          </h2>
        </div>
        <p className="mt-4 max-w-[68ch] text-pretty">
          <a href={`mailto:${site.email}`} className="link">
            {site.email}
          </a>
          <span className="text-muted"> · {site.location}</span>
        </p>
        <p className="mt-3">
          <RouteLink href="/contact" className="link">
            Write a note
          </RouteLink>
        </p>
      </section>
    </Frame>
  );
}
