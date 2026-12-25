import { useEffect, useId, useRef, useState } from "react";
import {
  aiNote,
  certifications,
  focusAreas,
  methods,
  modules,
  opsecNote,
  site,
  thesis,
} from "../data/site.js";
import SignalFigure from "./SignalFigure.jsx";
import { navigate } from "../lib/navigate.js";
import NoteForm from "./NoteForm.jsx";

const SESSION_KEY = "reed-session";

export function sessionOpen() {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function markSession() {
  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    /* private mode can block storage; the session still opens */
  }
}

const known = new Set([
  "help",
  "study",
  "ai",
  "opsec",
  "work",
  "method",
  "about",
  "contact",
  "home",
  "files",
  "certs",
]);

const aliases = {
  mail: "contact",
  write: "contact",
  whoami: "home",
  ls: "files",
  "?": "help",
  hygiene: "opsec",
  privacy: "opsec",
  thesis: "ai",
  certs: "certs",
  certifications: "certs",
};

const visible = ["help", "study", "ai", "certs", "opsec", "work", "method", "about", "contact"];

let seq = 1;
const nid = () => seq++;

function seed() {
  return [{ id: nid(), type: "block", name: "home" }];
}

function Block({ line, onRun }) {
  if (line.name === "home") return <HomeBlock />;
  if (line.name === "help") return <HelpBlock onRun={onRun} />;
  if (line.name === "study") return <StudyBlock />;
  if (line.name === "ai") return <AiBlock />;
  if (line.name === "certs") return <CertsBlock />;
  if (line.name === "opsec") return <OpsecBlock />;
  if (line.name === "work" || line.name === "files") return <WorkBlock />;
  if (line.name === "method") return <MethodBlock />;
  if (line.name === "about") return <AboutBlock />;
  if (line.name === "contact") return <ContactBlock />;
  return (
    <div className="block">
      <p>command not found: {line.echo}</p>
      <p className="muted mt-2">Type help, or press a command below.</p>
    </div>
  );
}

function HomeBlock() {
  return (
    <section className="banner block">
      <p className="muted">guest@reed.local</p>
      <h1 className="mt-2">{site.name}</h1>
      <p className="mt-2">
        {site.standing} · {site.university}
      </p>
      <p>{site.degree}</p>
      <p className="muted">{site.dates}</p>
      <div className="prose mt-4">
        <p>
          Thomas Reed is a recent graduate of the {site.university}. He holds an {site.degree}. The degree is about
          keeping systems trustworthy: who may read a thing, who may change it, and what happens when someone should
          not.
        </p>
        <p>
          He is based in Ashford. Thesis: {thesis.title} — LLM safety alignment under cybersecurity fine-tuning.
        </p>
        <p className="muted">This page is his. It is not the university, and it does not use the university&apos;s mark.</p>
        <p className="muted">Type opsec for the privacy note. No analytics. No tracking pixels.</p>
      </div>
    </section>
  );
}

function HelpBlock({ onRun }) {
  const rows = [
    ["help", "list the commands"],
    ["study", "the MSc at Kent"],
    ["ai", "Safety Tax thesis / LLM alignment"],
    ["certs", "BTL1, CSAP, CySA+"],
    ["opsec", "privacy note — careful sharing, no trackers"],
    ["work", "what this profile presents"],
    ["method", "how the page is written"],
    ["about", "who"],
    ["contact", "write a note"],
    ["clear", "clear the screen"],
    ["exit", "return to the normal page"],
  ];
  return (
    <section className="block">
      <h2>help</h2>
      <div className="kv">
        {rows.map(([name, detail]) => (
          <div key={name}>
            <dt>
              <button type="button" className="term-link" onClick={() => onRun(name)}>
                {name}
              </button>
            </dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </div>
    </section>
  );
}

function AiBlock() {
  return (
    <section className="block">
      <h2>ai</h2>
      <p className="muted mt-2">
        {thesis.title} — {thesis.subtitle}
      </p>
      <div className="prose mt-3">
        {aiNote.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <p className="muted mt-3">stack: {thesis.stack.join(", ")}</p>
      <p className="muted">benchmarks: {thesis.benchmarks.join(", ")}</p>
      <SignalFigure tone="terminal" />
      <figure className="term-fig">
        <img
          src="/images/ai-interest.jpg"
          alt="Ink drawing of notebook nodes linked toward a lock, suggesting AI inquiry beside security"
          width="1600"
          height="900"
        />
        <figcaption>fig. ai — Safety Tax thesis focus. LLM safety alignment research.</figcaption>
      </figure>
    </section>
  );
}

function CertsBlock() {
  return (
    <section className="block">
      <h2>certs</h2>
      <p className="muted mt-2">confirmed credentials from the public record</p>
      <dl className="kv mt-3">
        {certifications.map((cert) => (
          <div key={cert.name}>
            <dt>{cert.name}</dt>
            <dd>{cert.issuer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function OpsecBlock() {
  return (
    <section className="block">
      <h2>opsec</h2>
      <p className="muted mt-2">privacy for him — careful sharing, no trackers</p>
      <div className="prose mt-3">
        {opsecNote.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <figure className="term-fig">
        <img
          src="/images/opsec-hygiene.jpg"
          alt="Ink drawing of a clasped notebook, a small key, and a sealed envelope"
          width="1024"
          height="768"
        />
        <figcaption>fig. opsec — careful sharing. Original drawing for this page.</figcaption>
      </figure>
    </section>
  );
}

function StudyBlock() {
  return (
    <section className="block">
      <h2>study</h2>
      <dl className="kv">
        <div>
          <dt>degree</dt>
          <dd>{site.degree}</dd>
        </div>
        <div>
          <dt>university</dt>
          <dd>
            <a className="term-link" href={site.universityUrl} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
              {site.university}
            </a>
          </dd>
        </div>
        <div>
          <dt>dates</dt>
          <dd>{site.dates}</dd>
        </div>
        <div>
          <dt>standing</dt>
          <dd>{site.standing}</dd>
        </div>
        <div>
          <dt>thesis</dt>
          <dd>
            {thesis.title} — {thesis.subtitle}
          </dd>
        </div>
      </dl>
      <figure className="term-fig">
        <img
          src="/images/session-diagram.jpg"
          alt="Green line diagram on black: a document, a lock, and a shield. A dashed path arcs over the lock toward the shield."
          width="1280"
          height="720"
        />
        <figcaption>fig. 1 — a record, a lock, and a defence. The dashed path tries to go around the lock.</figcaption>
      </figure>
      <div className="prose mt-4">
        <p>
          Cyber security, as this degree names it, is the work of keeping systems trustworthy: who may read a thing, who
          may change it, and what happens when someone should not.
        </p>
        <p>{thesis.summary}</p>
        <p className="muted">core modules: {modules.join("; ")}</p>
      </div>
    </section>
  );
}

function WorkBlock() {
  return (
    <section className="block">
      <h2>work</h2>
      <p className="muted mt-2">~/work — academic focus from the confirmed record.</p>
      {focusAreas.map((area) => (
        <article key={area.id} className="file">
          <h3 className="text-lg">{area.name}</h3>
          <p className="muted">{area.kicker}</p>
          <p className="prose mt-2">{area.text}</p>
        </article>
      ))}
      <p className="muted mt-4">
        Elsewhere, quietly:{" "}
        <a className="term-link" href={site.websitesUrl} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
          Websites by Thomas
        </a>
        , and{" "}
        <a className="term-link" href={site.cookingUrl} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
          a cooking site
        </a>{" "}
        after the <span lang="fr">{site.diploma}</span>. Not the academic record.
      </p>
    </section>
  );
}

function MethodBlock() {
  return (
    <section className="block">
      <h2>method</h2>
      <p className="prose mt-3">How this academic profile is written.</p>
      <ol className="mt-4 grid gap-3">
        {methods.map((item, index) => (
          <li key={item.name}>
            <p>
              <span className="muted">0{index + 1} </span>
              {item.name}
            </p>
            <p className="prose mt-1">{item.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function AboutBlock() {
  return (
    <section className="block">
      <h2>about</h2>
      <div className="prose mt-3">
        <p>
          {site.name} is a recent graduate of the {site.university} ({site.dates}), with an {site.degree}. Thesis:{" "}
          {thesis.title}. He is in Ashford.
        </p>
        <p className="muted">
          Elsewhere, quietly:{" "}
          <a className="term-link" href={site.websitesUrl} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
            Websites by Thomas
          </a>
          , and a cooking site after the <span lang="fr">{site.diploma}</span> from {site.school}. Neither is part of
          the academic claim here.
        </p>
      </div>
    </section>
  );
}

function ContactBlock() {
  return (
    <section className="block">
      <h2>contact</h2>
      <p className="mt-3">
        <a className="term-link" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <span className="muted"> · {site.location}</span>
      </p>
      <p className="muted mt-2">The address is not a live inbox yet. A note prepared here stays on this page.</p>
      <NoteForm />
    </section>
  );
}

export default function Session() {
  const [lines, setLines] = useState(seed);
  const [draft, setDraft] = useState("");
  const endRef = useRef(null);
  const inputId = useId();

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  const leave = () => navigate("/");

  const run = (raw) => {
    const text = String(raw ?? "").trim();
    if (!text) return;
    const key = text.toLowerCase();
    const cmd = aliases[key] || key;
    if (cmd === "exit") {
      leave();
      return;
    }
    if (cmd === "clear") {
      setLines([{ id: nid(), type: "block", name: "home" }]);
      setDraft("");
      return;
    }
    if (!known.has(cmd)) {
      setLines((current) => [
        ...current,
        { id: nid(), type: "cmd", text },
        { id: nid(), type: "block", name: "unknown", echo: text },
      ]);
      setDraft("");
      return;
    }
    setLines((current) => [...current, { id: nid(), type: "cmd", text: cmd }, { id: nid(), type: "block", name: cmd }]);
    setDraft("");
  };

  return (
    <div className="room">
      <div className="bezel">
        <div className="screen">
          <header className="status">
            <span className="status-live">
              <span className="status-dot" aria-hidden="true" />
              host <b>reed.local</b>
            </span>
            <span>
              user <b>guest</b>
            </span>
            <span>
              session <b>open</b>
            </span>
            <span>
              focus <b>cyber security</b>
            </span>
            <span className="muted">
              opsec <b>privacy</b>
            </span>
            <button type="button" className="chip ml-auto" onClick={leave}>
              Exit
            </button>
          </header>
          <div className="output" id="main" aria-live="polite">
            {lines.map((line) =>
              line.type === "cmd" ? (
                <p key={line.id} className="cmd">
                  <span>guest@reed:~$ </span>
                  {line.text}
                </p>
              ) : (
                <Block key={line.id} line={line} onRun={run} />
              ),
            )}
            <div ref={endRef} />
          </div>
          <form
            className="dock"
            onSubmit={(event) => {
              event.preventDefault();
              run(draft);
            }}
          >
            <div className="chips" aria-label="Commands">
              {visible.map((name) => (
                <button key={name} type="button" className="chip" onClick={() => run(name)}>
                  {name}
                </button>
              ))}
            </div>
            <div className="prompt-row">
              <label className="prompt" htmlFor={inputId}>
                guest@reed:~$
              </label>
              <input
                id={inputId}
                className="prompt-input"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck="false"
                aria-label="Command"
                placeholder="type help"
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
