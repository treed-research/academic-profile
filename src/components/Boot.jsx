import { useEffect, useRef, useState } from "react";

const LINES = [
  "reed.local   tty1",
  "host      reed.local",
  "user      guest",
  "auth      guest login, no passphrase",
  "focus     cyber security",
  "checking session ........ ok",
  "guest login accepted",
];

export default function Boot({ onEnter }) {
  const [count, setCount] = useState(1);
  const enterRef = useRef(onEnter);
  enterRef.current = onEnter;

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    setCount(LINES.length);
    const done = setTimeout(() => enterRef.current(), 120);
    return () => clearTimeout(done);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    if (count >= LINES.length) {
      const done = setTimeout(() => enterRef.current(), 650);
      return () => clearTimeout(done);
    }
    const next = setTimeout(() => setCount((value) => value + 1), 240);
    return () => clearTimeout(next);
  }, [count]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        enterRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="room">
      <div className="bezel">
        <div className="screen">
          <div className="status">
            <span>
              host <b>reed.local</b>
            </span>
            <span>
              auth <b>guest</b>
            </span>
          </div>
          <div className="output" aria-live="polite">
            {LINES.slice(0, count).map((line) => (
              <p key={line}>{line}</p>
            ))}
            {count >= LINES.length ? <span className="caret" aria-hidden="true" /> : null}
          </div>
          <div className="dock">
            <button type="button" className="enter" onClick={onEnter}>
              Enter session
            </button>
            <p className="muted mt-2 text-sm">No passphrase. Press enter, or wait.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
