# Notes.id: Capture ideas, track progress, keep moving

Live site: [notesid.web.app](https://notesid.web.app)

Simple notes app for capturing ideas and tracking progress.

## Tech stack

- React 19
- Vite 7
- TypeScript
- Tailwind CSS 4
- Motion
- React Icons
- Firebase Hosting

## Features

- Create, edit, and delete notes
- Mark notes as In Progress or Done
- Expand / collapse note editors
- Export / import notes as JSON (merge or replace)
- Offline-friendly PWA shell

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with ESLint |
| `npm run deploy` | Build and deploy to Firebase Hosting |

## Deployment

```bash
npx firebase-tools login   # first time only
npm run deploy
```
