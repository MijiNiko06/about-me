/**
 * ============================================================================
 *  LATEST SYNCING WORKS — EDIT THIS FILE TO UPDATE YOUR SITE
 * ============================================================================
 *  How to add a new entry:
 *  1. Find the movie or TV show on https://www.themoviedb.org/
 *     - From the URL (e.g. themoviedb.org/movie/129-spirited-away),
 *       tmdbId is 129 and mediaType is "movie".
 *     - For TV series (e.g. themoviedb.org/tv/1429-attack-on-titan),
 *       tmdbId is 1429 and mediaType is "tv".
 *  2. Copy one of the blocks below and paste it at the TOP of the list.
 *  3. Save & commit (even directly on GitHub) — Cloudflare Pages auto-deploys!
 * ============================================================================
 */

window.SYNC_WORKS = [
  {
    tmdbId: 129,
    mediaType: "movie", // "movie" or "tv"
    title: "Spirited Away", // Fallback title if TMDB is unavailable
    dubSource: "Astro Ceria / TV3",
    targetSource: "Blu-ray 1080p (Uncensored)",
    syncDate: "2026-12-10", // YYYY-MM-DD
    note: "Example entry — replace with your latest sync"
  },
  {
    tmdbId: 4935,
    mediaType: "movie",
    title: "Howl's Moving Castle",
    dubSource: "TV Broadcast Malay Dub",
    targetSource: "BDMV Remux",
    syncDate: "2026-11-28",
    note: "Example entry — replace with your latest sync"
  }
];
