import { useId, useState } from "react";
import { aboutOptions, inboxReady, site } from "../data/site.js";
import { buildNoteMailto, limits, validateNote } from "../lib/enquiry.js";
import Frame from "./Frame.jsx";
import { Check, Lock } from "./Icons.jsx";

const empty = { name: "", contact: "", about: "", message: "" };

const fieldClass =
  "mt-1.5 block min-h-12 w-full max-w-full border border-rule bg-field px-3 font-sans text-base text-ink placeholder:text-muted focus:border-link focus:outline-none";

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [held, setHeld] = useState(false);
  const uid = useId();

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const chooseAbout = (id) => {
    setValues((current) => ({ ...current, about: id }));
    if (errors.about) setErrors((current) => ({ ...current, about: undefined }));
  };

  const reset = () => {
    setValues(empty);
    setErrors({});
    setSent(false);
    setHeld(false);
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const found = validateNote(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(`${uid}-${Object.keys(found)[0]}`)?.focus({ preventScroll: true });
      return;
    }

    if (!inboxReady()) {
      setHeld(true);
      return;
    }

    const about = aboutOptions.find((option) => option.id === values.about);
    const href = buildNoteMailto({
      to: site.email,
      name: values.name,
      contact: values.contact,
      aboutLabel: about?.label,
      message: values.message,
    });
    if (!href) {
      setHeld(true);
      return;
    }

    window.location.href = href;
    setSent(true);
  };

  const errorText = (field) =>
    errors[field] && (
      <p id={`${uid}-${field}-error`} className="mt-1.5 text-sm leading-snug text-danger">
        {errors[field]}
      </p>
    );

  return (
    <Frame className="py-10 sm:py-14">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
      <header className="min-w-0">
        <h1 className="font-name text-[2.5rem] leading-[1.05] font-medium tracking-tight sm:text-5xl">Write</h1>
        <p className="mt-4 max-w-[65ch] text-pretty">
          The master's, the sites, or something else. Thomas reads it himself. The form does not store anything on this
          website.
        </p>
        <p className="mt-4 text-pretty">
          {site.name} · {site.location}. {site.degree}, {site.university}.
        </p>
        <p className="mt-2">
          <a href={`mailto:${site.email}`} className="link">
            {site.email}
          </a>
        </p>
      </header>

      <div id="write" className="min-w-0 border-t border-rule pt-6 lg:border-t-0 lg:pt-0">
        {held ? (
          <div role="status">
            <Lock className="h-5 w-5 text-ink" />
            <h2 className="mt-3 font-display text-xl font-medium tracking-tight">The note stayed here.</h2>
            <p className="mt-3 max-w-[65ch] text-pretty">
              The study email is not connected yet, so nothing was sent. The note is still on this page only.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 inline-flex min-h-12 items-center border border-ink px-4 font-sans text-sm font-medium"
            >
              Write another note
            </button>
          </div>
        ) : sent ? (
          <div role="status">
            <Check className="h-5 w-5 text-ink" />
            <h2 className="mt-3 font-display text-xl font-medium tracking-tight">Your email app should be open.</h2>
            <p className="mt-3 max-w-[65ch] text-pretty">Press send there. Nothing was stored on this website.</p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 inline-flex min-h-12 items-center border border-ink px-4 font-sans text-sm font-medium"
            >
              Write another note
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={onSubmit} className="space-y-5">
            <p className="flex items-start gap-2 font-sans text-sm leading-snug text-muted">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
              <span>Handled as an email. Nothing is saved on the site.</span>
            </p>

            <div>
              <label htmlFor={`${uid}-name`} className="font-sans text-sm font-medium">
                Name
              </label>
              <input
                id={`${uid}-name`}
                type="text"
                autoComplete="name"
                placeholder="First name is fine"
                maxLength={limits.name}
                value={values.name}
                onChange={update("name")}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? `${uid}-name-error` : undefined}
                className={`${fieldClass} ${errors.name ? "border-danger" : ""}`}
              />
              {errorText("name")}
            </div>

            <div>
              <label htmlFor={`${uid}-contact`} className="font-sans text-sm font-medium">
                Email or phone
              </label>
              <input
                id={`${uid}-contact`}
                type="text"
                inputMode="email"
                autoComplete="email"
                placeholder="So Thomas can reply"
                maxLength={limits.contact}
                spellCheck="false"
                value={values.contact}
                onChange={update("contact")}
                aria-invalid={Boolean(errors.contact)}
                aria-describedby={errors.contact ? `${uid}-contact-error` : undefined}
                className={`${fieldClass} ${errors.contact ? "border-danger" : ""}`}
              />
              {errorText("contact")}
            </div>

            <fieldset>
              <legend className="font-sans text-sm font-medium">This note is about</legend>
              {errorText("about")}
              <div className="mt-2 grid gap-2">
                {aboutOptions.map((option, index) => {
                  const selected = values.about === option.id;
                  return (
                    <button
                      key={option.id}
                      id={index === 0 ? `${uid}-about` : undefined}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => chooseAbout(option.id)}
                      className={`min-h-12 w-full border px-3 text-left font-sans text-sm font-medium ${
                        selected ? "border-ink bg-ink text-paper" : "border-rule bg-field text-ink"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label htmlFor={`${uid}-message`} className="font-sans text-sm font-medium">
                Note <span className="font-normal text-muted">optional</span>
              </label>
              <textarea
                id={`${uid}-message`}
                rows={5}
                maxLength={limits.message}
                placeholder="As much detail as you like"
                value={values.message}
                onChange={update("message")}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? `${uid}-message-error` : undefined}
                className={`${fieldClass} min-h-32 resize-y py-3 ${errors.message ? "border-danger" : ""}`}
              />
              {errorText("message")}
            </div>

            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center bg-ink px-5 font-sans text-sm font-medium text-paper sm:w-auto"
            >
              Prepare the note
            </button>
          </form>
        )}
      </div>
      </div>
    </Frame>
  );
}
