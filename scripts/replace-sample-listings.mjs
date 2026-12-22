import { readFile } from "node:fs/promises";
import path from "node:path";

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];
    if (quoted) {
      if (char === '"' && next === '"') {
        cell += '"';
        i += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        cell += char;
      }
      continue;
    }
    if (char === '"') quoted = true;
    else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\n") {
      row.push(cell);
      if (row.some((value) => value !== "")) rows.push(row);
      row = [];
      cell = "";
    } else if (char !== "\r") {
      cell += char;
    }
  }
  row.push(cell);
  if (row.some((value) => value !== "")) rows.push(row);
  return rows;
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function splitList(value) {
  return String(value ?? "")
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean);
}

function optionalPrice(value) {
  const trimmed = String(value ?? "").trim();
  if (!trimmed) return null;
  const number = Number(trimmed);
  if (!Number.isFinite(number) || number <= 0) return null;
  return Math.round(number);
}

export async function replaceSampleListings(query) {
  await query(
    `update leads
     set community_id = null
     where community_id in (select id from communities where is_sample = true)`,
  );
  await query("delete from communities where is_sample = true");

  const csv = await readFile(path.join(process.cwd(), "data/verified-listings.csv"), "utf8");
  const rows = parseCsv(csv);
  const header = rows[0];
  for (const values of rows.slice(1)) {
    const record = Object.fromEntries(header.map((column, index) => [column, values[index] ?? ""]));
    await query(
      `insert into communities (
         slug, name, city, city_slug, state, state_code, state_slug, zip, address,
         care_types, price_min, price_max, room_types, amenities, phone, website, description,
         verified, featured, sponsor, tier, is_sample, published
       ) values (
         $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,
         true,false,false,'verified',false,true
       )
       on conflict (slug) do nothing`,
      [
        record.slug,
        record.name,
        record.city,
        slugify(record.city),
        record.state,
        record.state_code,
        slugify(record.state),
        record.zip,
        record.address,
        splitList(record.care_types),
        optionalPrice(record.price_min),
        optionalPrice(record.price_max),
        splitList(record.room_types),
        splitList(record.amenities),
        record.phone,
        record.website,
        record.description,
      ],
    );
  }
}
