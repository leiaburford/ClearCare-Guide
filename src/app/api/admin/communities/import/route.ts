import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { parseCsv, splitList } from "@/lib/csv";
import { sql } from "@/lib/db";
import { isSafeHttpUrl, slugify } from "@/lib/format";
import { clip, isTrustedBrowserRequest } from "@/lib/request";

const REQUIRED = [
  "slug",
  "name",
  "city",
  "state",
  "state_code",
  "zip",
  "address",
  "care_types",
  "price_min",
  "price_max",
  "room_types",
  "amenities",
  "phone",
  "website",
  "description",
];

export async function POST(request: Request) {
  if (!isTrustedBrowserRequest(request)) {
    return NextResponse.json({ error: "Request blocked." }, { status: 403 });
  }
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as { csv?: unknown } | null;
  const csv = String(body?.csv ?? "");
  if (!csv || csv.length > 200_000) {
    return NextResponse.json({ error: "CSV is missing or too large." }, { status: 400 });
  }

  const rows = parseCsv(csv);
  if (rows.length < 2) {
    return NextResponse.json({ error: "CSV needs a header row and at least one community." }, { status: 400 });
  }
  const header = rows[0].map((value) => value.toLowerCase());
  if (REQUIRED.some((column) => !header.includes(column))) {
    return NextResponse.json({ error: "CSV is missing required columns." }, { status: 400 });
  }
  const dataRows = rows.slice(1, 201);
  let imported = 0;

  for (const values of dataRows) {
    const record = Object.fromEntries(header.map((column, index) => [column, values[index] ?? ""]));
    const slug = slugify(clip(record.slug || record.name, 160));
    const name = clip(record.name, 160);
    const city = clip(record.city, 80);
    const state = clip(record.state, 80);
    const stateCode = clip(record.state_code, 2).toUpperCase();
    const zip = clip(record.zip, 12);
    const address = clip(record.address, 160);
    const careTypes = splitList(record.care_types).slice(0, 8);
    const roomTypes = splitList(record.room_types).slice(0, 8);
    const amenities = splitList(record.amenities).slice(0, 16);
    const priceMin = Number(record.price_min);
    const priceMax = Number(record.price_max);
    const phone = clip(record.phone, 40);
    const website = clip(record.website, 200);
    const description = clip(record.description, 2000);

    if (
      !slug ||
      !name ||
      !city ||
      !state ||
      stateCode.length !== 2 ||
      !zip ||
      careTypes.length === 0 ||
      !Number.isFinite(priceMin) ||
      !Number.isFinite(priceMax) ||
      !isSafeHttpUrl(website)
    ) {
      continue;
    }

    await sql(
      `insert into communities (
         slug, name, city, city_slug, state, state_code, state_slug, zip, address,
         care_types, price_min, price_max, room_types, amenities, phone, website, description,
         verified, featured, sponsor, tier, is_sample, published
       ) values (
         $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,
         false,false,false,'none',false,true
       )
       on conflict (slug) do update set
         name = excluded.name,
         city = excluded.city,
         city_slug = excluded.city_slug,
         state = excluded.state,
         state_code = excluded.state_code,
         state_slug = excluded.state_slug,
         zip = excluded.zip,
         address = excluded.address,
         care_types = excluded.care_types,
         price_min = excluded.price_min,
         price_max = excluded.price_max,
         room_types = excluded.room_types,
         amenities = excluded.amenities,
         phone = excluded.phone,
         website = excluded.website,
         description = excluded.description,
         updated_at = now()`,
      [
        slug,
        name,
        city,
        slugify(city),
        state,
        stateCode,
        slugify(state),
        zip,
        address,
        careTypes,
        Math.round(priceMin),
        Math.round(priceMax),
        roomTypes,
        amenities,
        phone,
        website,
        description,
      ],
    );
    imported += 1;
  }

  return NextResponse.json({ imported });
}
