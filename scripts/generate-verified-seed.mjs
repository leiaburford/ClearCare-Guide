import { readFile, writeFile } from "node:fs/promises";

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

function sqlString(value) {
  return `'${String(value).replace(/'/g, "''")}'`;
}

function sqlArray(value) {
  const items = String(value ?? "")
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean);
  if (items.length === 0) return "ARRAY[]::text[]";
  return `ARRAY[${items.map(sqlString).join(", ")}]::text[]`;
}

function sqlPrice(value) {
  const trimmed = String(value ?? "").trim();
  if (!trimmed) return "null";
  const number = Number(trimmed);
  if (!Number.isFinite(number) || number <= 0) return "null";
  return String(Math.round(number));
}

const csv = await readFile(new URL("../data/verified-listings.csv", import.meta.url), "utf8");
const rows = parseCsv(csv);
const header = rows[0];
const records = rows.slice(1).map((values) => Object.fromEntries(header.map((column, index) => [column, values[index] ?? ""])));

const inserts = records.map((record) => {
  return `  (${sqlString(record.slug)}, ${sqlString(record.name)}, ${sqlString(record.city)}, ${sqlString(slugify(record.city))}, ${sqlString(record.state)}, ${sqlString(record.state_code)}, ${sqlString(slugify(record.state))}, ${sqlString(record.zip)}, ${sqlString(record.address)}, ${sqlArray(record.care_types)}, ${sqlPrice(record.price_min)}, ${sqlPrice(record.price_max)}, ${sqlArray(record.room_types)}, ${sqlArray(record.amenities)}, ${sqlString(record.phone)}, ${sqlString(record.website)}, ${sqlString(record.description)}, true, false, false, 'verified', false, true)`;
});

const sql = `-- Replace fictional sample listings with the verified community inventory.
alter table communities alter column price_min drop not null;
alter table communities alter column price_max drop not null;

update leads
set community_id = null
where community_id in (select id from communities where is_sample = true);

delete from communities where is_sample = true;

insert into communities (
  slug, name, city, city_slug, state, state_code, state_slug, zip, address,
  care_types, price_min, price_max, room_types, amenities, phone, website, description,
  verified, featured, sponsor, tier, is_sample, published
) values
${inserts.join(",\n")}
on conflict (slug) do nothing;
`;

await writeFile(new URL("../migrations/004_verified_listings.sql", import.meta.url), sql);
console.log(`wrote ${records.length} verified communities`);
