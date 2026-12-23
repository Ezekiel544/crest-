// Saves the featured shortlets (data + small web-ready photos) inside the site itself,
// so visitors never wait on the Crest API server. Runs automatically before `dev` and `build`.
//
// To change which shortlets show on the landing page, edit this list of listing numbers.
const FEATURED_IDS = [5, 19, 34, 36, 39, 28, 37, 3];

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const API = "https://api.crestapp.ng";
const APP = "https://app.crestapp.ng";
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const outImages = path.join(root, "public", "featured");
const outJson = path.join(root, "data", "featured.json");

let sharp = null;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.log("[featured] sharp not found, saving photos without resizing");
}

const why = (e) => e?.cause?.code || e?.cause?.message || e?.message || "unknown";

// tries a few times, because the Crest server is sometimes busy
async function tryFetch(url, ms) {
  let last;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(ms), headers: { "user-agent": "crest-site-build" } });
      if (!res.ok) throw new Error(`status ${res.status}`);
      return res;
    } catch (e) {
      last = e;
      await new Promise((r) => setTimeout(r, 1500 * attempt));
    }
  }
  throw new Error(why(last));
}

async function getJson(url) {
  return (await tryFetch(url, 30000)).json();
}

async function one(id) {
  const json = await getJson(`${API}/api/public/shortlets/${id}`);
  const d = json.data;
  if (!d || d.status !== "active" || !d.property) return null;

  const images = (d.property.media ?? [])
    .filter((m) => m.media_type === "image")
    .sort((a, b) => b.is_primary - a.is_primary || a.display_order - b.display_order);
  if (!images.length) return null;

  const src = images[0].media_url.startsWith("http") ? images[0].media_url : `${API}${images[0].media_url}`;
  const res = await tryFetch(src, 60000);
  const buf = Buffer.from(await res.arrayBuffer());

  let file;
  if (sharp) {
    file = `${id}.webp`;
    await sharp(buf).rotate().resize({ width: 760, withoutEnlargement: true }).webp({ quality: 74 }).toFile(path.join(outImages, file));
  } else {
    file = `${id}.jpg`;
    await fs.writeFile(path.join(outImages, file), buf);
  }

  return {
    id: d.listing_id,
    title: (d.property.title ?? "Shortlet apartment").replace(/\s+/g, " ").trim(),
    location: [d.property.city, d.property.state].filter(Boolean).join(", "),
    price: Math.round(Number(d.base_nightly_rate)),
    image: `/featured/${file}`,
    href: `${APP}/shortlets/${d.listing_id}`,
  };
}

await fs.mkdir(outImages, { recursive: true });
await fs.mkdir(path.dirname(outJson), { recursive: true });

const results = [];
for (const id of FEATURED_IDS) {
  try {
    const item = await one(id);
    if (item) results.push(item);
    console.log(`[featured] ${id} ${item ? "saved" : "skipped"}`);
  } catch (e) {
    console.log(`[featured] ${id} failed (${e.message})`);
  }
}

if (results.length > 0) {
  await fs.writeFile(outJson, JSON.stringify(results, null, 2));
  console.log(`[featured] ${results.length} shortlets ready`);
} else {
  console.log("[featured] nothing fetched, keeping what is already saved");
}
