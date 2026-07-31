// Prefixes a public-folder asset path with Vite's configured base path,
// so assets resolve correctly both locally (base "/") and on GitHub Pages
// (base "/your-repo-name/").
export function withBase(path) {
  const base = import.meta.env.BASE_URL; // e.g. "/" or "/yusuf-portfolio/"
  const clean = path.replace(/^\//, '');  // strip any leading slash
  return `${base}${clean}`;
}