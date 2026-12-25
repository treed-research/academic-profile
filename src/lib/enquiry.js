const aboutIds = new Set(["master", "sites", "other"]);
const controlChars = /[\u0000-\u001F\u007F]/;
const emailPattern =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
const phonePattern = /^\+?[0-9][0-9\s()-]{6,20}$/;

export const limits = { name: 80, contact: 120, message: 1000 };

function clean(value, max) {
  return String(value ?? "")
    .replace(controlChars, "")
    .trim()
    .slice(0, max);
}

export function validateNote(values) {
  const errors = {};
  const name = String(values.name ?? "");
  const contact = String(values.contact ?? "").trim();
  const message = String(values.message ?? "");
  const trimmedName = name.trim();

  if (controlChars.test(name) || trimmedName.length < 2 || trimmedName.length > limits.name || !/\p{L}/u.test(trimmedName)) {
    errors.name = trimmedName.length === 0 ? "Enter a name." : "Enter a name with at least two letters.";
  }
  if (!contact) {
    errors.contact = "Enter an email address or phone number.";
  } else if (controlChars.test(contact) || contact.length > limits.contact || (!emailPattern.test(contact) && !phonePattern.test(contact))) {
    errors.contact = "Enter a valid email address or phone number.";
  }
  if (!aboutIds.has(values.about)) errors.about = "Choose what this note is about.";
  if (controlChars.test(message) || message.length > limits.message) {
    errors.message = "Please keep the note under 1000 characters.";
  }
  return errors;
}

export function buildNoteMailto({ to, name, contact, aboutLabel, message }) {
  if (typeof to !== "string" || to.length > 254 || controlChars.test(to) || !emailPattern.test(to)) return null;
  const safeAbout = clean(aboutLabel, 40);
  if (!safeAbout) return null;

  const subject = `Note for Thomas Reed: ${safeAbout}`;
  const body = [
    `Name: ${clean(name, limits.name)}`,
    `Contact: ${clean(contact, limits.contact)}`,
    `About: ${safeAbout}`,
    "",
    clean(message, limits.message) || "(No message)",
  ].join("\n");

  return mailtoHref(to, subject, body);
}

function mailtoHref(to, subject, body) {
  let text = body;
  let href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  while (href.length > 1800 && text.length > 80) {
    text = text.slice(0, Math.floor(text.length * 0.85));
    href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  }
  if (href.length > 1800 || !href.startsWith(`mailto:${to}?`) || controlChars.test(href)) return null;
  return href;
}
