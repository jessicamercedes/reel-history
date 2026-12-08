#!/usr/bin/env node
/*
  TMDB sync: pulls posters, links and where-to-watch info for every title in data/titles.js
  and bakes them into data/tmdb.js + posters/*.jpg, so the site stays static and the key never ships.

  Usage (Node 18+):
    TMDB_TOKEN="your API Read Access Token" node scripts/tmdb-sync.mjs
  Options (env):
    TMDB_COUNTRIES=US,MX,ES,GB,CA   countries for where-to-watch (default shown)
    TMDB_REFRESH=1                  re-download posters that already exist

  If a title matches the wrong TMDB entry, add  tmdb: { type: "movie" | "tv", id: 12345 }  to it in titles.js.
  Check scripts/tmdb-matches.txt after each run.
*/
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TOKEN = process.env.TMDB_TOKEN;
if (!TOKEN) { console.error("Set TMDB_TOKEN to your TMDB API Read Access Token."); process.exit(1); }
const COUNTRIES = (process.env.TMDB_COUNTRIES || "US,MX,ES,GB,CA").split(",").map((s) => s.trim().toUpperCase()).filter(Boolean);
const API = "https://api.themoviedb.org/3";
const IMG = "https://image.tmdb.org/t/p/w342";

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "data/titles.js"), "utf8"), ctx);
const { TITLES } = ctx.window.TIMELINE_DATA;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function api(p, params = {}) {
  const url = new URL(API + p);
  Object.entries(params).forEach(([k, v]) => v != null && url.searchParams.set(k, v));
  for (let tries = 0; tries < 4; tries++) {
    const res = await fetch(url, { headers: { Authorization: `Bearer ${TOKEN}`, accept: "application/json" } });
    if (res.status === 429) { await sleep(1500 * (tries + 1)); continue; }
    if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${p}`);
    return res.json();
  }
  throw new Error("Rate limited too many times: " + p);
}

const usedIds = new Set();
async function findId(t) {
  if (t.tmdb?.id) return { type: t.tmdb.type, id: t.tmdb.id };
  const type = t.format === "Movie" ? "movie" : "tv";
  const year = parseInt(t.released, 10) || undefined;
  const q = t.searchTitle || t.title;
  let r = await api(`/search/${type}`, { query: q, [type === "movie" ? "year" : "first_air_date_year"]: year });
  if (!r.results.length) r = await api(`/search/${type}`, { query: q });
  if (!r.results.length) return null;
  // Prefer an exact title match (e.g. "Earth" over "Planet Earth III"), else the top result.
  const norm = (x) => String(x || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const isExact = (x) => norm(x.title || x.name) === norm(q) || norm(x.original_title || x.original_name) === norm(q);
  const yearOf = (x) => parseInt((x.release_date || x.first_air_date || "").slice(0, 4), 10);
  // Skip entries already used by another title (e.g. two different "Emma" films from 1996).
  const free = (x) => !usedIds.has(`${type}:${x.id}`);
  const exact = r.results.find((x) => isExact(x) && yearOf(x) === year && free(x)) || r.results.find((x) => isExact(x) && free(x)) || r.results.find(isExact);
  const pick = exact || r.results[0];
  usedIds.add(`${type}:${pick.id}`);
  return { type, id: pick.id };
}

const pick = (list) => (list || []).map((p) => p.provider_name);
const out = {};
const report = [];
fs.mkdirSync(path.join(root, "posters"), { recursive: true });

for (const t of TITLES) {
  try {
    const m = await findId(t);
    if (!m) { report.push(`NOT FOUND   ${t.title}`); continue; }
    const d = await api(`/${m.type}/${m.id}`, { append_to_response: "watch/providers,external_ids" });
    const name = d.title || d.name;
    const date = d.release_date || d.first_air_date || "";
    report.push(`${m.type.padEnd(5)} ${String(m.id).padEnd(8)} ${t.title}  →  ${name} (${date.slice(0, 4)})`);

    let poster = null;
    if (d.poster_path) {
      const file = `posters/${t.id}.jpg`;
      const abs = path.join(root, file);
      if (!fs.existsSync(abs) || process.env.TMDB_REFRESH) {
        const img = await fetch(IMG + d.poster_path);
        if (img.ok) fs.writeFileSync(abs, Buffer.from(await img.arrayBuffer()));
      }
      if (fs.existsSync(abs)) poster = file;
    }

    const wp = d["watch/providers"]?.results || {};
    const watch = {};
    for (const c of COUNTRIES) {
      const r = wp[c];
      if (!r) continue;
      watch[c] = { stream: pick([...(r.flatrate || []), ...(r.free || []), ...(r.ads || [])]), rent: pick(r.rent), buy: pick(r.buy), link: r.link };
    }
    out[t.id] = {
      tmdbId: m.id, type: m.type, poster,
      tmdbUrl: `https://www.themoviedb.org/${m.type}/${m.id}`,
      imdbUrl: d.external_ids?.imdb_id ? `https://www.imdb.com/title/${d.external_ids.imdb_id}/` : null,
      watch
    };
    await sleep(120);
  } catch (e) {
    report.push(`ERROR       ${t.title}: ${e.message}`);
  }
}

const payload = { generated: new Date().toISOString().slice(0, 10), countries: COUNTRIES, titles: out };
fs.writeFileSync(path.join(root, "data/tmdb.js"),
  `/* Generated by scripts/tmdb-sync.mjs from TMDB. Do not edit by hand; re-run the script instead. */\nwindow.TMDB_DATA = ${JSON.stringify(payload, null, 1)};\n`);
fs.writeFileSync(path.join(root, "scripts/tmdb-matches.txt"), report.join("\n") + "\n");
console.log(report.join("\n"));
console.log(`\nDone: ${Object.keys(out).length} of ${TITLES.length} titles matched. Review scripts/tmdb-matches.txt.`);
