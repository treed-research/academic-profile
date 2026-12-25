import { useId, useState } from "react";
import { aboutOptions, inboxReady, site } from "../data/site.js";
import { buildNoteMailto, limits, validateNote } from "../lib/enquiry.js";

const empty = { name: "", contact: "", about: "", message: "" };

export default function NoteForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [held, setHeld] = useState(false);
  const uid = useId();

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  if (held) {
    return (
      <div role="status">
        <p>The note stayed on this page.</p>
        <p className="muted mt-2">The study email is not connected yet, so nothing was sent.</p>
        <button type="button" className="enter mt-4" onClick={() => { setHeld(false); setValues(empty); }}>
          Write another note
        </button>
      </div>
    );
  }

  if (sent) {
    return (
      <div role="status">
        <p>Your email app should be open. Press send there.</p>
        <p className="muted mt-2">Nothing was stored on this website.</p>
      </div>
    );
  }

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

  return (
    <form noValidate onSubmit={onSubmit} className="mt-4 grid max-w-xl gap-3">
      <p className="muted">Handled as an email. Nothing is saved on the site.</p>
      <div>
        <label htmlFor={`${uid}-name`}>Name</label>
        <input id={`${uid}-name`} className="field" autoComplete="name" maxLength={limits.name} placeholder="First name is fine" value={values.name} onChange={update("name")} aria-invalid={Boolean(errors.name)} />
        {errors.name ? <p className="err">{errors.name}</p> : null}
      </div>
      <div>
        <label htmlFor={`${uid}-contact`}>Email or phone</label>
        <input id={`${uid}-contact`} className="field" inputMode="email" autoComplete="email" maxLength={limits.contact} placeholder="So Thomas can reply" value={values.contact} onChange={update("contact")} aria-invalid={Boolean(errors.contact)} />
        {errors.contact ? <p className="err">{errors.contact}</p> : null}
      </div>
      <fieldset>
        <legend>This note is about</legend>
        {errors.about ? <p className="err">{errors.about}</p> : null}
        <div className="mt-2 grid gap-2">
          {aboutOptions.map((option, index) => (
            <button
              key={option.id}
              id={index === 0 ? `${uid}-about` : undefined}
              type="button"
              className="choice"
              aria-pressed={values.about === option.id}
              onClick={() => {
                setValues((current) => ({ ...current, about: option.id }));
                if (errors.about) setErrors((current) => ({ ...current, about: undefined }));
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor={`${uid}-message`}>
          Note <span className="muted">optional</span>
        </label>
        <textarea id={`${uid}-message`} className="field field-area" rows={5} maxLength={limits.message} placeholder="As much detail as you like" value={values.message} onChange={update("message")} />
        {errors.message ? <p className="err">{errors.message}</p> : null}
      </div>
      <button type="submit" className="enter">Prepare the note</button>
    </form>
  );
}
