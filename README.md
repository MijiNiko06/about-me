# Miji-desu みじです — Cloudflare Pages Site

Personal portfolio for Miji-desu, featuring **Latest Syncing Works** powered by **TMDB API** via a Cloudflare Pages Function.

## Project Structure

- `index.html` — Main page (self-contained HTML + Tailwind CSS CDN).
- `works.js` — **Edit this file** to add, edit, or remove your latest syncing works.
- `functions/api/tmdb.js` — Cloudflare Pages Function (`/api/tmdb`) that securely fetches movie/TV posters and details from TMDB without exposing your API key.

## How to Update Latest Syncing Works

Open `works.js` (locally or directly in GitHub's web editor) and add a new object at the top of `window.SYNC_WORKS`:

```js
{
  tmdbId: 129,                        // ID from themoviedb.org/movie/129 or /tv/...
  mediaType: "movie",                 // "movie" or "tv"
  title: "Spirited Away",             // Fallback title
  dubSource: "Astro Ceria / TV3",     // Dubbing source
  targetSource: "Blu-ray 1080p",      // Target video source
  syncDate: "2026-12-10",             // YYYY-MM-DD
  note: "Optional short note"         // Optional (if omitted, shows TMDB overview)
}
```

## Cloudflare Pages Setup

1. Push this folder to your GitHub repository (or upload directly in Cloudflare Pages — note that **Pages Functions** require Git integration or Wrangler CLI).
   - **Build command**: *(leave empty)*
   - **Build output directory**: `/` (root)
2. In **Cloudflare Dashboard → Workers & Pages → your project → Settings → Variables and Secrets**, add:
   - `TMDB_READ_TOKEN` = your TMDB **API Read Access Token** (from https://www.themoviedb.org/settings/api)
   *(Or `TMDB_API_KEY` if using the v3 API key.)*
3. Redeploy so the environment variable takes effect.
