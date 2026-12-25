import { certifications, site, thesis } from "../data/site.js";
import Figure from "./Figure.jsx";
import Frame from "./Frame.jsx";
import OpSecNote from "./OpSecNote.jsx";
import RecordList from "./RecordList.jsx";
import RouteLink from "./RouteLink.jsx";

const lines = [
  { label: "Name", value: site.name },
  { label: "University", value: site.university, href: site.universityUrl },
  { label: "Degree", value: site.degree },
  { label: "Dates", value: site.dates },
  { label: "Standing", value: site.standing },
  { label: "Where", value: site.location },
];

export default function About() {
  return (
    <Frame className="py-10 sm:py-14">
      <div className="grid items-start gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12" data-reveal>
        <Figure
          src="/images/desk-study.jpg"
          width="768"
          height="1024"
          alt="Ink and wash drawing of a person at a desk, seen from behind, with a lamp, papers, and a laptop"
          caption="Figure 1. The same desk study as the home page. Not a photograph."
          className="mx-auto w-full max-w-[17rem] lg:mx-0"
        />
        <div className="min-w-0">
          <h1 className="font-name text-[2.5rem] leading-[1.05] font-medium tracking-tight sm:text-5xl">About</h1>
          <p className="mt-4 max-w-[68ch] text-pretty">
            A recent graduate of the {site.university}, with an {site.degree} ({site.dates}). Thesis work: {thesis.title}.
            He is in Ashford.
          </p>
          <RecordList rows={lines} />
          <div className="mt-8 max-w-[68ch]">
            <h2 className="font-name text-xl font-medium tracking-tight">Certifications</h2>
            <ul className="mt-3 grid gap-2">
              {certifications.map((cert) => (
                <li key={cert.name}>
                  {cert.name} <span className="text-muted">· {cert.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6 max-w-[68ch] text-pretty text-muted">
            Elsewhere, quietly:{" "}
            <a href={site.websitesUrl} className="link" target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
              Websites by Thomas
            </a>
            , and a cooking site after the <span lang="fr">{site.diploma}</span> from {site.school}. Neither is part of
            the academic claim on this page.
          </p>
          <p className="mt-6">
            <RouteLink href="/contact" className="link">
              Write to Thomas
            </RouteLink>
          </p>
        </div>
      </div>
      <section className="mt-12 border-t border-rule pt-8" aria-labelledby="about-opsec" data-reveal>
        <h2 id="about-opsec" className="sr-only">
          OpSec
        </h2>
        <OpSecNote />
      </section>
    </Frame>
  );
}
