# Yusuf Portfolio — React (Vite)

This is your portfolio site migrated from static HTML into a component-based React app, built with Vite and plain CSS (matching your original design tokens exactly).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

To build for production:

```bash
npm run build
```

The output goes to `dist/`, ready to deploy anywhere static (Vercel, Netlify, GitHub Pages, S3, etc).

## Project structure

```
src/
  components/
    Header.jsx / Header.css          Nav bar + mobile menu
    Hero.jsx / Hero.css              Hero section
    Stats.jsx / Stats.css            Stats bar (20+ projects, etc)
    About.jsx / About.css            About Me section
    Skills.jsx / Skills.css          Tech stack grid
    Projects.jsx / Projects.css      Featured project cards
    Experience.jsx / Experience.css  Work timeline
    CtaBanner.jsx / CtaBanner.css    "Let's build something" banner
    Footer.jsx / Footer.css          Footer + contact
  App.jsx        Assembles all sections, tracks active nav link on scroll
  index.css      Design tokens (CSS variables) + global resets
public/
  images/        Put hero-photo.jpg here (see README.txt inside)
  Mohammad_Yusuf_Resume.pdf   Add your resume PDF here (see RESUME_NOTE.txt)
```

## Things to finish before deploying

1. **Add your photo**: drop a headshot into `public/images/hero-photo.jpg`.
2. **Add your resume**: drop your PDF into `public/` as `Mohammad_Yusuf_Resume.pdf`.
3. **Content**: all copy (name, projects, experience, skills) lives as plain data arrays at the top of each component file — edit those arrays directly rather than hunting through JSX.
4. **Favicon**: `public/favicon.svg` is currently the default Vite icon — swap it for your own mark if you'd like.

## Notes

- All icons are inline SVG (same as your original HTML), so there's no icon library dependency.
- Skill logos are pulled live from `cdn.simpleicons.org`, same as your original markup.
- The active nav-link highlight now uses an `IntersectionObserver` to track which section is in view as you scroll, instead of a static class.
- Styling is plain CSS per component (colocated `Component.jsx` + `Component.css`), using the same CSS custom properties (`--primary`, `--bg`, etc.) from your original stylesheet, so the look is unchanged.
