import { certifications, focusAreas, site, thesis } from "../data/site.js";
import Figure from "./Figure.jsx";
import Frame from "./Frame.jsx";
import RouteLink from "./RouteLink.jsx";

export default function Work() {
  return (
    <Frame className="py-10 sm:py-14">
      <header data-reveal>
        <h1 className="font-name text-[2.5rem] leading-[1.05] font-medium tracking-tight sm:text-5xl">Work</h1>
        <p className="mt-4 max-w-[68ch] text-pretty">
          Academic focus from the confirmed record: cyber security study at Kent, and the Safety Tax thesis on LLM
          safety alignment. Certifications listed below are those already featured on LinkedIn.
        </p>
        <p className="mt-4 font-sans text-sm leading-relaxed text-muted">
          On this page:{" "}
          <RouteLink href="#cyber" className="link">
            Cyber security
          </RouteLink>
          <span aria-hidden="true"> · </span>
          <RouteLink href="#ai" className="link">
            LLM safety alignment
          </RouteLink>
          <span aria-hidden="true"> · </span>
          <RouteLink href="#certs" className="link">
            Certifications
          </RouteLink>
        </p>
      </header>

      <Figure
        className="mt-8"
        data-reveal
        src="/images/defence-figure.jpg"
        width="1600"
        height="900"
        alt="Line diagram of a document, a lock, and a shield. A dashed path is stopped at the shield."
        caption="Figure. A record, a lock, and a defence. Labels sit in the caption, not on the drawing."
      />

      <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-x-12" data-reveal>
        {focusAreas.map((area) => (
          <article key={area.id} id={area.id} className="min-w-0 border-t border-rule pt-5">
            <h2 className="font-name text-2xl font-medium tracking-tight">{area.name}</h2>
            <p className="mt-1 font-sans text-sm text-muted">{area.kicker}</p>
            <p className="mt-4 text-pretty">{area.text}</p>
          </article>
        ))}
      </div>

      <section id="certs" className="mt-12 border-t border-rule pt-8" data-reveal>
        <h2 className="font-name text-2xl font-medium tracking-tight">Certifications</h2>
        <p className="mt-3 max-w-[68ch] text-pretty text-muted">
          Confirmed credentials. Thesis stack: {thesis.stack.join(", ")}. Benchmarks referenced:{" "}
          {thesis.benchmarks.join(", ")}.
        </p>
        <ul className="mt-6 grid max-w-[68ch] gap-4">
          {certifications.map((cert) => (
            <li key={cert.name} className="border-t border-rule pt-4">
              <p className="font-name text-xl font-medium tracking-tight">{cert.name}</p>
              <p className="mt-1 font-sans text-sm text-muted">{cert.issuer}</p>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-12 max-w-[68ch] border-t border-rule pt-6 font-sans text-sm leading-relaxed text-muted text-pretty" data-reveal>
        Elsewhere, quietly:{" "}
        <a href={site.websitesUrl} className="link" target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
          Websites by Thomas
        </a>
        , and{" "}
        <a href={site.cookingUrl} className="link" target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
          a cooking site
        </a>{" "}
        after the <span lang="fr">{site.diploma}</span> at {site.school}. Separate from the academic record on this
        profile.
      </p>
    </Frame>
  );
}
