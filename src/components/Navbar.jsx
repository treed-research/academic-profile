import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "../data/site.js";
import { column } from "./Frame.jsx";
import RouteLink from "./RouteLink.jsx";

export default function Navbar({ pathname }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;

    firstLinkRef.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setOpen(false);
    const onHash = () => setOpen(false);

    window.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onHash);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  const itemClass = (current, mobile) =>
    `font-sans whitespace-nowrap ${mobile ? "flex min-h-12 items-center text-base" : "inline-flex min-h-11 items-center text-sm"} ${
      current ? "font-medium text-ink underline decoration-ink underline-offset-[0.35em]" : "text-muted hover:text-ink"
    }`;

  return (
    <header className="border-b border-rule bg-paper">
      <nav aria-label="Main" className={`${column} flex h-14 items-center justify-between gap-3`}>
        <RouteLink href="/" onClick={close} className="min-w-0 truncate font-name text-lg font-medium tracking-tight">
          {site.name}
        </RouteLink>

        <ul className="hidden items-center gap-x-4 lg:flex">
          {navLinks.map((link) => {
            const current = pathname === link.href;
            return (
              <li key={link.href}>
                <RouteLink href={link.href} aria-current={current ? "page" : undefined} className={itemClass(current, false)}>
                  {link.label}
                </RouteLink>
              </li>
            );
          })}
        </ul>

        <RouteLink
          href="/terminal"
          onClick={close}
          className="inline-flex min-h-11 shrink-0 items-center border border-ink bg-ink px-3 font-sans text-sm font-medium text-paper"
          aria-label="Open terminal"
        >
          <span className="sm:hidden">Terminal</span>
          <span className="hidden sm:inline">Open terminal</span>
        </RouteLink>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-11 w-11 shrink-0 place-items-center border border-rule lg:hidden"
        >
          <span className="sr-only">{open ? "Close" : "Menu"}</span>
          <span aria-hidden="true" className="flex w-4 flex-col gap-[5px]">
            <span className={`h-px bg-ink transition ${open ? "translate-y-[6px] rotate-45" : ""}`} />
            <span className={`h-px bg-ink ${open ? "opacity-0" : ""}`} />
            <span className={`h-px bg-ink transition ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
          </span>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-rule lg:hidden">
          <ul className={`${column} py-1`}>
            {navLinks.map((link, index) => {
              const current = pathname === link.href;
              return (
                <li key={link.href} className="border-b border-rule last:border-b-0">
                  <RouteLink
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={link.href}
                    onClick={close}
                    aria-current={current ? "page" : undefined}
                    className={`${itemClass(current, true)} w-full`}
                  >
                    {link.label}
                  </RouteLink>
                </li>
              );
            })}
            <li className="border-b border-rule last:border-b-0">
              <RouteLink href="/terminal" onClick={close} className="flex min-h-12 w-full items-center font-sans text-base font-medium text-ink">
                Open terminal
              </RouteLink>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
