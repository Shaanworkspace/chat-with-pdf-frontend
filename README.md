# Pagelight: chat with your PDF

Upload a PDF, ask questions about it, and see the page each answer came from.
This is the React frontend for the Spring Boot backend in `../chat-with-pdf`.

## Setup

You need Node.js 22.22 or newer, and the backend running on `http://localhost:8080`.
Set `VITE_BACKEND_URL` in `.env` to the backend origin. The local `.env` is ignored by Git;
copy `.env.example` if you need to recreate it.

```bash
npm install
npm run dev
```

Open http://localhost:5173. The port is fixed, so free it first if it is in use.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the dev server |
| `npm run lint` | Checks the code with oxlint |
| `npm run build` | Creates the production build in `dist` |

## Good to know

- In development and production, API requests go directly from the browser to `VITE_BACKEND_URL`;
  Vite does not proxy them. Use an absolute `http://` or `https://` URL. For local development,
  the example points to `http://localhost:8080`.
- `VITE_BACKEND_URL` is embedded when the frontend starts/builds. Set it in `.env` locally or in
  your hosting provider's Environment Variables, then restart/rebuild and redeploy after changes.
  A `localhost` value refers to the machine running the browser, so use it only when the backend
  is reachable there. The backend must allow the frontend's origin through CORS in both
  development and production.
- The backend returns neither the file name nor the PDF. The browser keeps the name in
  `localStorage` and the file in IndexedDB, so the PDF preview only works in the browser where
  you uploaded it. Chat works everywhere.
- The backend has no profile endpoint. Name, avatar color and preferences are saved in
  `localStorage`, so they do not follow the user to another browser.
- A login lasts 1 hour. After that you log in again.

To rename the site, change `src/site.js` and the title in `index.html`.

## Structure

```
src/
├── api/         fetch client and one file per backend area
├── auth/        login state, token handling, protected routes
├── storage/     file names and PDFs kept in the browser
├── components/  small reusable pieces
├── features/    landing, profile, sidebar, upload, chat, pdf, search
└── pages/       one component per route
```
