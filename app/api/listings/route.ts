import { NextResponse } from "next/server";

// The latest properties for sale or for rent, asked from the Crest API.
const API = "https://api.crestapp.ng";
const APP = "https://app.crestapp.ng";

type Row = {
  property_id: number;
  title: string | null;
  city: string | null;
  state: string | null;
  bedrooms: number | null;
  price: string | number;
  image_url: string | null;
};

export async function GET(req: Request) {
  const url = new URL(req.url);
  const type = url.searchParams.get("type") === "rent" ? "rent" : "sale";
  const q = (url.searchParams.get("q") ?? "").trim().slice(0, 100);
  try {
    const res = await fetch(`${API}/api/public/properties?purpose=${type}&limit=12&q=${encodeURIComponent(q)}`, {
      headers: { accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) return NextResponse.json({ ok: false, items: [] });
    const json = (await res.json()) as { data?: Row[] };
    const items = (json.data ?? [])
      .filter((r) => r.image_url)
      .map((r) => ({
        id: r.property_id,
        title: (r.title ?? "Property").replace(/\s+/g, " ").trim(),
        location: [r.city, r.state].filter(Boolean).join(", "),
        price: Math.round(Number(r.price)),
        per: type === "rent" ? "year" : "",
        image: (r.image_url as string).startsWith("http") ? (r.image_url as string) : `${API}${r.image_url}`,
        href: `${APP}/properties/${r.property_id}`,
      }));
    return NextResponse.json({ ok: true, items });
  } catch {
    return NextResponse.json({ ok: false, items: [] });
  }
}
