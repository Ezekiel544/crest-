import { NextResponse } from "next/server";

// The website's search box asks this route, which asks the Crest API for matching shortlets.
// Going through our own route means the browser never has to call the API directly.
const API = "https://api.crestapp.ng";
const APP = "https://app.crestapp.ng";

type Row = {
  listing_id: number;
  title: string | null;
  city: string | null;
  state: string | null;
  base_nightly_rate: string | number;
  image_url: string | null;
};

export async function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get("q") ?? "").trim().slice(0, 100);
  try {
    const res = await fetch(`${API}/api/public/shortlets?limit=12&q=${encodeURIComponent(q)}`, {
      headers: { accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) return NextResponse.json({ ok: false, items: [] });
    const json = (await res.json()) as { data?: Row[] };
    const items = (json.data ?? [])
      .filter((r) => r.image_url)
      .map((r) => ({
        id: r.listing_id,
        title: (r.title ?? "Shortlet apartment").replace(/\s+/g, " ").trim(),
        location: [r.city, r.state].filter(Boolean).join(", "),
        price: Math.round(Number(r.base_nightly_rate)),
        image: (r.image_url as string).startsWith("http") ? (r.image_url as string) : `${API}${r.image_url}`,
        href: `${APP}/shortlets/${r.listing_id}`,
      }));
    return NextResponse.json({ ok: true, items });
  } catch {
    return NextResponse.json({ ok: false, items: [] });
  }
}
