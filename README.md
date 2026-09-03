# Health AI Companion

An AI-powered disease prediction and medicine recommendation system, built with Python-based ML techniques (Scikit-learn) and a TanStack Start web front end with 3D-accented UI, authentication, and prediction history.

## Development

You need Node.js and Bun (or npm) installed. If you don't have Bun, [install it here](https://bun.sh).

```sh
git clone <this-repository-url>
cd <repository-name>
bun install
bun run dev
```

If you'd rather use npm:

```sh
npm install
npm run dev
```

## Environment variables

Copy `.env` and fill in your own Supabase project credentials:

- `VITE_SUPABASE_URL` / `SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY` / `SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-side only, never expose to the client)

Google sign-in is handled directly through Supabase Auth — configure the Google provider in your Supabase project's Authentication settings.

## Scripts

- `dev` — start the local dev server
- `build` — production build
- `preview` — preview the production build locally
- `lint` — run ESLint
- `format` — run Prettier
