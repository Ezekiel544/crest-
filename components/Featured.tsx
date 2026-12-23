import FeaturedCarousel, { type FeaturedItem } from "./FeaturedCarousel";
import saved from "@/data/featured.json";

/**
 * The shortlets shown here are real Crest listings.
 * 1) Normally they come from data/featured.json + public/featured, saved by
 *    scripts/fetch-featured.mjs (runs before `npm run dev` and `npm run build`).
 * 2) If that download has not happened yet, we fall back to asking the platform live,
 *    so the section never goes empty.
 */
const API = "https://api.crestapp.ng";
const APP = "https://app.crestapp.ng";
const FALLBACK_IDS = [5, 19, 34, 36, 39, 28, 37, 3];

type Live = {
  data?: {
    listing_id: number;
    base_nightly_rate: string;
    status: string;
    property?: {
      title?: string;
      city?: string;
      state?: string;
      media?: { media_type: string; media_url: string; is_primary: number; display_order: number }[];
    };
  };
};

async function live(id: number): Promise<FeaturedItem | null> {
  try {
    const res = await fetch(`${API}/api/public/shortlets/${id}`, { next: { revalidate: 600 } });
    if (!res.ok) return null;
    const d = ((await res.json()) as Live).data;
    if (!d || d.status !== "active" || !d.property) return null;
    const imgs = (d.property.media ?? [])
      .filter((m) => m.media_type === "image")
      .sort((a, b) => b.is_primary - a.is_primary || a.display_order - b.display_order);
    if (imgs.length === 0) return null;
    const u = imgs[0].media_url;
    return {
      id: d.listing_id,
      title: (d.property.title ?? "Shortlet apartment").replace(/\s+/g, " ").trim(),
      location: [d.property.city, d.property.state].filter(Boolean).join(", "),
      price: Math.round(Number(d.base_nightly_rate)),
      image: u.startsWith("http") ? u : `${API}${u}`,
      href: `${APP}/shortlets/${d.listing_id}`,
    };
  } catch {
    return null;
  }
}

export default async function Featured() {
  let items = saved as FeaturedItem[];
  if (!items || items.length === 0) {
    const results = await Promise.all(FALLBACK_IDS.map(live));
    items = results.filter((x): x is FeaturedItem => x !== null);
  }
  if (items.length === 0) return null;
  return <FeaturedCarousel items={items} />;
}
