# Natnael Habteselassie — Portfolio

Personal portfolio built with Vite, React and TypeScript. No UI or animation libraries — motion is plain CSS plus a small canvas renderer.

## Run

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
npm run lint      # oxlint
```

The build uses a relative `base`, so `dist/` works on GitHub Pages (user or project URL) or any static host.

## Where things live

| What | File |
| --- | --- |
| Name, intro, email, links, **photo**, résumé | `src/content/profile.ts` |
| Featured projects & "Also built" list | `src/content/projects.ts` |
| Skills, education, figures | `src/content/background.ts` |
| Colour tokens (light & dark) | `src/styles/tokens.css` |
| Project screenshots | `public/projects/` |

### Replacing the photo placeholder

1. Put your photo in `public/`, e.g. `public/portrait.webp` (portrait orientation, ~1000px tall).
2. In `src/content/profile.ts` set
   `portrait: \`${import.meta.env.BASE_URL}portrait.webp\``
3. `src/components/Portrait.tsx` will render it through the same line-raster frame and drop the "Placeholder" tag.

### Adding a résumé

Put the PDF in `public/` and set `resume` in `src/content/profile.ts` — a download link appears in the contact section.

## Notes

- Theme: saved choice (localStorage) → OS preference → light. Resolved before first paint in `index.html`.
- Project case studies open in a dialog and are linkable: `#project/<slug>`.
- MiniGit, Verba and Solar System use generated illustrations (labelled as such) because they are command-line / desktop apps without screenshots.
