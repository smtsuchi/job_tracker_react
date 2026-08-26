# Trackr

A job application tracker with a drag-and-drop board (wishlist → applied → interviewing → offer),
per-job notes, contacts and keywords.

Built with **React 19**, **Vite**, **Tailwind CSS v4** and **React Router 7**.

## Getting started

```bash
npm install
npm run dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

## Environment

Create a `.env` in the project root:

```
VITE_BACKEND_URL=https://your-api-host
```

Only variables prefixed with `VITE_` are exposed to the client, and they are read via
`import.meta.env.VITE_*`. Note that anything you put here is **bundled into the public
JavaScript** — never put secrets in it.

## Scripts

| Command            | What it does                                              |
| ------------------ | --------------------------------------------------------- |
| `npm run dev`      | Start the dev server with hot module replacement           |
| `npm run build`    | Production build into `dist/`                              |
| `npm run preview`  | Serve the production build locally to check it             |
| `npm test`         | Run Vitest in watch mode                                   |
| `npm run test:run` | Run the test suite once (CI)                               |

## Deployment

`npm run build` emits to `dist/`, which is what `firebase.json` serves:

```bash
npm run build
firebase deploy
```

## Notes on the stack

- Files containing JSX use the `.jsx` extension — Vite does not transform JSX inside `.js`.
- Tailwind v4 is configured CSS-first: `src/index.css` is just `@import "tailwindcss";` and
  there is no `tailwind.config.js`. Customise the theme with `@theme` in that file.
- Drag and drop uses [`@hello-pangea/dnd`](https://github.com/hello-pangea/dnd), the maintained
  fork of the abandoned `react-beautiful-dnd`. The API is identical, but the DOM data
  attributes are `data-rfd-*` rather than `data-rbd-*`.
- Animations use `motion` (the package formerly published as `framer-motion`), imported
  from `motion/react`.
