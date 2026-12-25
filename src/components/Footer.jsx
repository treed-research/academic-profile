import { navLinks, site } from "../data/site.js";
import Frame from "./Frame.jsx";
import RouteLink from "./RouteLink.jsx";

export default function Footer({ pathname }) {
  return (
    <footer className="mt-16 border-t border-rule">
      <Frame className="py-8">
        <p className="font-display text-lg font-medium tracking-tight">{site.name}</p>
        <p className="mt-2 max-w-[65ch] text-pretty text-sm leading-relaxed text-muted">
          {site.standing} of the {site.university}, with an {site.degree}.
        </p>
        <p className="mt-3 text-sm leading-relaxed">
          <a href={site.mapsUrl} className="link" target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
            {site.location}
          </a>
          <span aria-hidden="true"> · </span>
          <a href={`mailto:${site.email}`} className="link">
            {site.email}
          </a>
        </p>
        <p className="mt-3 max-w-[65ch] text-pretty text-sm leading-relaxed text-muted">
          This website is Thomas&apos;s. It is not the university, and it does not use the university&apos;s mark.
        </p>
        <p className="mt-3 max-w-[65ch] text-pretty text-sm leading-relaxed text-muted">
          OpSec here is for his privacy: careful public sharing, least privilege thinking, and no Google Analytics,
          Facebook pixels, or other third-party trackers. A note stays local until you send it.
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <RouteLink
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`inline-flex min-h-11 items-center font-sans text-sm ${
                  pathname === link.href ? "font-medium text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {link.label}
              </RouteLink>
            </li>
          ))}
        </ul>
        <p className="mt-6 font-sans text-xs leading-relaxed text-muted">
          © {new Date().getFullYear()} {site.name}. No cookies. No ad pixels. No visitor tracking.
        </p>
      </Frame>
    </footer>
  );
}
