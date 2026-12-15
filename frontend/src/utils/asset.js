// Resolve a file from /public so it works under a sub-path (e.g. GitHub Pages
// project sites served from /<repo>/). BASE_URL is "/" unless VITE_BASE is set.
export function asset(path) {
  const base = import.meta.env.BASE_URL || "/";
  return base + String(path).replace(/^\/+/, "");
}
