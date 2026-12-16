# VibeZ Unified — Airtel RBT Client Management

One React 19 + TypeScript + Vite frontend, one BrowserRouter, one package.json and one public development port (5173). Converted from the uploaded VibeZ-Airtel-Reports-Updated (2).zip. No TanStack Start, Nitro, gateway or second frontend server is needed.

## Run in VS Code

1. Extract the ZIP and open the `VibeZ-Unified` directory (the directory containing package.json).
2. Stop old VibeZ/Airtel development servers before starting this version.
3. Run `npm install` and `npm run dev`.
4. Open http://localhost:5173/. Click Airtel Ziki Na Biso — Congo-Brazzaville to go to `/airtel/`.
5. For a temporary VS Code demonstration, forward only 5173; use sample data, never real customer records.

## Google OAuth (optional for local email/password demo)

Copy `.env.example` to `.env` in the new project root. On Windows PowerShell: `Copy-Item .env.example .env`. Edit it privately. Enter valid OAuth credentials, `VITE_GOOGLE_AUTH_URL=/api/auth/google`, and `APP_ORIGIN=http://localhost:5173` (no trailing slash or path). Rotate any previously exposed secret. The original .env and node_modules are deliberately not included.

In Google Cloud use the exact authorized origin `http://localhost:5173` and callback `http://localhost:5173/api/auth/google/callback`. For a public tunnel, set APP_ORIGIN to its HTTPS origin and register the corresponding callback. Restart both processes after changing .env.

Run `npm run auth:server` in a second terminal, from this same project root. OAuth runs privately on loopback port 8787; Vite proxies `/api/auth/google` to it. Only 5173 is exposed. If the auth server is not configured or running, use the existing local email/password demo. The callback returns to `/airtel/google-callback`. This bridge is for development, not a production authentication/authorization system.

## Build and deployment

`npm run build` creates one `dist` folder. `npm run preview` serves it locally. Static hosting must serve index.html for frontend routes (SPA fallback); sample Vercel and Netlify fallback configurations are included. Google OAuth on a deployed site needs an independently deployed secure backend or serverless API at `/api/auth/google/*`; the Vite development proxy is not part of the static build. Do not embed GOOGLE_CLIENT_SECRET in VITE_ variables or frontend files.

## Folder structure

- `src/App.tsx`: shared router and portal theme selection
- `src/modules/vibez/`: VibeZ pages, service cards, assets, directory, and scoped purple CSS
- `src/modules/airtel/`: existing Airtel pages, components, navigation config, routing adapter, browser-local authentication, and scoped corporate CSS
- `public/`: existing Airtel logo, phone validator, workspace engine, engine CSS, sample data logic
- `server/google-auth.mjs`: existing local OAuth bridge
- `vite.config.ts`: single Vite configuration and development OAuth proxy

## Existing behavior and limits

The original workspace JavaScript engine and phone-validation file are preserved byte-for-byte: create/edit client, list and delete, tariff fields, demo organizations, WAV upload, unlimited tones per mobile, single/bulk operations, multi-company report date filters and exports remain in that engine. Its browser-local storage keys are unchanged. Data previously entered on the same origin can be reused; data on another origin/port or browser does not automatically migrate. Use its backup/export tools as appropriate. The English/French selector remains local and partially translated; its observer is scoped to Airtel. VibeZ and Airtel retain separate scoped visual styles. There is no live telecom provisioning or production account isolation.

## Verification

TypeScript check (`tsc -b`) passed using dependencies extracted temporarily from the supplied archive. All imported Lucide icon exports exist. Nested route matching for `/airtel`, `/airtel/`, `/airtel/workspace/reports` passed using React Router memory-router tests. JavaScript syntax checks passed for the retained engine and OAuth server. A full Vite build could not run in this Linux environment because the supplied Windows dependency archive lacks the native Linux Rollup module. Install fresh dependencies on your machine. Browser rendering, live Google authentication, production deployment and end-to-end workspace workflows have not been re-tested after migration.
