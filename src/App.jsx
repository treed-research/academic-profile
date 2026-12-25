import { useCallback, useEffect, useLayoutEffect, useState, useSyncExternalStore } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./components/Home.jsx";
import Study from "./components/Study.jsx";
import Work from "./components/Work.jsx";
import Method from "./components/Method.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Boot from "./components/Boot.jsx";
import Session, { markSession, sessionOpen } from "./components/Session.jsx";
import Frame from "./components/Frame.jsx";
import RevealOnScroll from "./components/RevealOnScroll.jsx";
import RouteLink from "./components/RouteLink.jsx";
import { pageTitles } from "./data/site.js";
import { getLocation, scrollToLocation, subscribe } from "./lib/navigate.js";

function useLocation() {
  return useSyncExternalStore(subscribe, getLocation, () => "/");
}

function NotFound() {
  return (
    <Frame className="py-10 sm:py-14">
      <h1 className="font-name text-[2rem] font-medium leading-tight tracking-tight sm:text-[2.5rem]">
        That page is not here.
      </h1>
      <p className="mt-4 max-w-[68ch] text-pretty">The study, the work, and the method are on the other pages.</p>
      <p className="mt-6">
        <RouteLink href="/" className="link">
          Back to the home page
        </RouteLink>
      </p>
    </Frame>
  );
}

function TerminalGate() {
  const [ready, setReady] = useState(sessionOpen);
  const enter = useCallback(() => {
    markSession();
    setReady(true);
  }, []);
  if (!ready) return <Boot onEnter={enter} />;
  return <Session />;
}

export default function App() {
  const location = useLocation();
  const pathname = location.replace(/#.*$/, "") || "/";
  const terminal = pathname === "/terminal";

  useLayoutEffect(() => {
    if (terminal) return;
    scrollToLocation();
  }, [location, terminal]);

  useEffect(() => {
    document.title = terminal ? "Terminal · Thomas Reed" : (pageTitles[pathname] ?? "Page not found · Thomas Reed");
  }, [pathname, terminal]);

  if (terminal) return <TerminalGate />;

  let page = <NotFound />;
  if (pathname === "/") page = <Home />;
  else if (pathname === "/study") page = <Study />;
  else if (pathname === "/work") page = <Work />;
  else if (pathname === "/method") page = <Method />;
  else if (pathname === "/about") page = <About />;
  else if (pathname === "/contact") page = <Contact />;

  return (
    <>
      <RevealOnScroll key={pathname} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-field focus:px-3 focus:py-2 focus:font-sans focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>
      <Navbar pathname={pathname} />
      <main id="main">{page}</main>
      <Footer pathname={pathname} />
    </>
  );
}
