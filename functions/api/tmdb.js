/**
 * Cloudflare Pages Function: /api/tmdb
 * Proxies TMDB movie/TV details & poster URLs using environment variables:
 *   - TMDB_READ_TOKEN (recommended: TMDB API Read Access Token v4)
 *   - OR TMDB_API_KEY (TMDB v3 API key)
 */
export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const type = url.searchParams.get("type");
  const id = url.searchParams.get("id");

  if (!["movie", "tv"].includes(type) || !id || !/^\d+$/.test(id)) {
    return jsonResponse({ error: "Invalid 'type' or 'id' parameter." }, 400);
  }

  const readToken = env.TMDB_READ_TOKEN;
  const apiKey = env.TMDB_API_KEY;

  if (!readToken && !apiKey) {
    return jsonResponse({ error: "TMDB credentials not configured." }, 503);
  }

  const tmdbUrl = new URL(`https://api.themoviedb.org/3/${type}/${id}`);
  tmdbUrl.searchParams.set("language", "en-US");
  if (!readToken && apiKey) {
    tmdbUrl.searchParams.set("api_key", apiKey);
  }

  const headers = { Accept: "application/json" };
  if (readToken) {
    headers.Authorization = `Bearer ${readToken}`;
  }

  try {
    const res = await fetch(tmdbUrl.toString(), {
      headers,
      cf: { cacheTtl: 86400, cacheEverything: true }
    });

    if (!res.ok) {
      return jsonResponse({ error: `TMDB returned ${res.status}` }, res.status);
    }

    const data = await res.json();
    const releaseDate = data.release_date || data.first_air_date || "";

    return jsonResponse(
      {
        id: data.id,
        mediaType: type,
        title: data.title || data.name || "",
        originalTitle: data.original_title || data.original_name || "",
        year: releaseDate ? releaseDate.slice(0, 4) : "",
        posterUrl: data.poster_path
          ? `https://image.tmdb.org/t/p/w342${data.poster_path}`
          : null,
        overview: data.overview || "",
        genres: Array.isArray(data.genres) ? data.genres.map((g) => g.name).slice(0, 3) : [],
        tmdbUrl: `https://www.themoviedb.org/${type}/${data.id}`
      },
      200,
      { "Cache-Control": "public, max-age=3600, s-maxage=86400" }
    );
  } catch (err) {
    return jsonResponse({ error: "Failed to reach TMDB API." }, 502);
  }
}

function jsonResponse(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...extraHeaders
    }
  });
}
