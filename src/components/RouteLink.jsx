import { forwardRef } from "react";
import { navigate } from "../lib/navigate.js";

const RouteLink = forwardRef(function RouteLink({ href, onClick, ...props }, ref) {
  return (
    <a
      ref={ref}
      href={href}
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        let url;
        try {
          url = new URL(href, window.location.href);
        } catch {
          event.preventDefault();
          return;
        }
        if (url.protocol !== "http:" && url.protocol !== "https:") {
          event.preventDefault();
          return;
        }
        if (url.origin !== window.location.origin || url.username || url.password) return;
        event.preventDefault();
        navigate(url.pathname + url.hash);
      }}
    />
  );
});

export default RouteLink;
