const listeners = new Set();

function currentLocation() {
  return window.location.pathname + window.location.hash;
}

function emit() {
  listeners.forEach((listener) => listener());
}

window.addEventListener("popstate", () => {
  scrollBehavior = "instant";
  emit();
});

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getLocation() {
  return currentLocation();
}

let scrollBehavior = "instant";

function scrollToY(top, behavior) {
  window.scrollTo({ top, left: 0, behavior });
}

export function scrollToLocation() {
  const behavior = scrollBehavior;
  const id = window.location.hash.slice(1);
  if (/^[A-Za-z][\w-]{0,40}$/.test(id)) {
    const target = document.getElementById(id);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 20;
      scrollToY(Math.max(0, top), behavior);
      return;
    }
  }
  scrollToY(0, behavior === "auto" ? "auto" : "instant");
}

export function navigate(to) {
  if (typeof to !== "string" || to.length === 0 || to.length > 200) return;
  let url;
  try {
    url = new URL(to, window.location.href);
  } catch {
    return;
  }
  if (url.origin !== window.location.origin || url.username || url.password) return;
  const next = url.pathname + url.hash;
  if (!next.startsWith("/")) return;
  const pathChanged = url.pathname !== window.location.pathname;
  if (next === currentLocation()) {
    scrollBehavior = "auto";
    scrollToLocation();
    return;
  }
  window.history.pushState(null, "", next);
  scrollBehavior = !pathChanged ? "auto" : "instant";
  emit();
}
