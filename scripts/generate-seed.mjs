import { writeFile } from "node:fs/promises";

const communities = [
  ["harborlight-residences", "Harborlight Residences", "San Diego", "CA", "92103", "1840 Sample Harbor Ave", ["Independent Living", "Assisted Living"], 4200, 6900, ["Studio", "One bedroom", "Two bedroom"], ["Garden courtyard", "Chef-prepared dining", "Fitness studio", "Scheduled transportation"], true, true, false, "featured"],
  ["wilshire-garden", "Wilshire Garden", "Los Angeles", "CA", "90036", "720 Sample Wilshire Blvd", ["Assisted Living", "Memory Care"], 5100, 8600, ["Private suite", "Companion suite"], ["Memory care neighborhood", "24-hour care team", "Therapy gym", "Family dining room"], true, true, true, "sponsor"],
  ["silver-lake-manor", "Silver Lake Manor", "Los Angeles", "CA", "90026", "315 Sample Silver Lake Blvd", ["Independent Living"], 3800, 5600, ["One bedroom", "Two bedroom"], ["Rooftop terrace", "Walking club", "Library", "Housekeeping"], true, false, false, "verified"],
  ["bay-laurel-house", "Bay Laurel House", "San Francisco", "CA", "94117", "88 Sample Cole St", ["Memory Care"], 7200, 9800, ["Private room", "Companion room"], ["Secure garden", "Music therapy", "Small-neighborhood dining", "Family support group"], true, true, false, "featured"],
  ["mission-creek-house", "Mission Creek House", "San Francisco", "CA", "94107", "410 Sample Channel St", ["Assisted Living"], 6400, 8900, ["Studio", "One bedroom"], ["Bay views", "Medication support", "On-site salon", "Scheduled outings"], false, false, false, "none"],
  ["capitol-oak", "Capitol Oak", "Sacramento", "CA", "95816", "1220 Sample Capitol Ave", ["Assisted Living", "Independent Living"], 3600, 6100, ["Studio", "One bedroom", "Two bedroom"], ["Shaded courtyard", "Wellness clinic", "Art studio", "Pet-friendly residences"], true, false, false, "verified"],
  ["mesa-verde-commons", "Mesa Verde Commons", "Phoenix", "AZ", "85016", "4550 Sample Camelback Rd", ["Assisted Living", "Memory Care"], 3900, 7200, ["Private suite", "Shared suite"], ["Desert courtyard", "Memory care program", "Heated therapy pool", "Care coordination"], true, true, false, "featured"],
  ["camelback-grove", "Camelback Grove", "Scottsdale", "AZ", "85251", "7010 Sample Camelback Rd", ["Independent Living", "Assisted Living"], 4100, 7400, ["One bedroom", "Two bedroom", "Cottage"], ["Resort-style dining", "Fitness pavilion", "Concierge", "Walking paths"], true, true, false, "featured"],
  ["old-pueblo-house", "Old Pueblo House", "Tucson", "AZ", "85716", "2190 Sample Speedway Blvd", ["Assisted Living"], 3400, 5400, ["Studio", "One bedroom"], ["Mountain views", "Daily living support", "Garden patio", "Transportation"], false, false, false, "none"],
  ["bluebonnet-place", "Bluebonnet Place", "Austin", "TX", "78704", "1604 Sample South Congress Ave", ["Independent Living", "Assisted Living"], 3500, 6400, ["Studio", "One bedroom", "Two bedroom"], ["Live music lounge", "Farm-to-table dining", "Fitness room", "Pet park"], true, true, false, "featured"],
  ["galleria-court", "Galleria Court", "Houston", "TX", "77056", "5080 Sample Westheimer Rd", ["Independent Living", "Continuing Care"], 3700, 7800, ["One bedroom", "Two bedroom", "Care suite"], ["Continuing care campus", "Indoor pool", "Multiple dining rooms", "On-site clinic"], true, false, false, "verified"],
  ["preston-hollow-house", "Preston Hollow House", "Dallas", "TX", "75225", "9200 Sample Preston Rd", ["Assisted Living"], 4000, 6700, ["Private suite", "Companion suite"], ["Chef dining", "Care planning", "Salon", "Scheduled transportation"], true, false, false, "verified"],
  ["alamo-springs", "Alamo Springs", "San Antonio", "TX", "78212", "640 Sample Broadway", ["Assisted Living", "Memory Care"], 3300, 6100, ["Studio", "One bedroom"], ["Courtyard gardens", "Memory care neighborhood", "Therapy gym", "Chapel"], false, false, false, "none"],
  ["biscayne-palms", "Biscayne Palms", "Miami", "FL", "33137", "2550 Sample Biscayne Blvd", ["Independent Living", "Assisted Living"], 4300, 7600, ["One bedroom", "Two bedroom"], ["Waterfront terrace", "Bilingual staff", "Fitness studio", "Cultural outings"], true, true, false, "featured"],
  ["palmetto-grove", "Palmetto Grove", "Tampa", "FL", "33609", "3100 Sample Kennedy Blvd", ["Assisted Living", "Memory Care"], 3600, 6900, ["Private suite", "Companion suite"], ["Memory care garden", "Rehab gym", "Family cafe", "24-hour care team"], true, true, true, "sponsor"],
  ["orange-blossom-manor", "Orange Blossom Manor", "Orlando", "FL", "32803", "1414 Sample Colonial Dr", ["Memory Care"], 5200, 8100, ["Private room", "Companion room"], ["Secure courtyard", "Sensory programs", "Small dining rooms", "Caregiver training"], true, false, false, "verified"],
  ["st-johns-landing", "St. Johns Landing", "Jacksonville", "FL", "32207", "1880 Sample Hendricks Ave", ["Assisted Living"], 3200, 5300, ["Studio", "One bedroom"], ["River views", "Medication support", "Activity studio", "Transportation"], false, false, false, "none"],
  ["soundview-manor", "Soundview Manor", "Seattle", "WA", "98119", "720 Sample Queen Anne Ave N", ["Independent Living", "Continuing Care"], 4500, 8200, ["One bedroom", "Two bedroom", "Care suite"], ["Continuing care campus", "Sound views", "Indoor pool", "Lifelong learning"], true, true, false, "featured"],
  ["lake-union-house", "Lake Union House", "Seattle", "WA", "98109", "1010 Sample Westlake Ave N", ["Assisted Living"], 5400, 7900, ["Studio", "One bedroom"], ["Lake views", "Daily living support", "Therapy gym", "Cafe"], true, false, false, "verified"],
  ["inland-cedar", "Inland Cedar", "Spokane", "WA", "99201", "415 Sample Riverside Ave", ["Assisted Living"], 3100, 5000, ["Studio", "One bedroom"], ["Riverfront path", "Garden patio", "Housekeeping", "Scheduled transportation"], false, false, false, "none"],
  ["mile-high-terrace", "Mile High Terrace", "Denver", "CO", "80206", "2500 Sample East 6th Ave", ["Assisted Living", "Memory Care"], 4100, 7500, ["Private suite", "Companion suite"], ["Mountain views", "Memory care program", "Fitness studio", "Family dining"], true, true, false, "featured"],
  ["cherry-creek-lodge", "Cherry Creek Lodge", "Denver", "CO", "80246", "300 Sample Steele St", ["Independent Living"], 3900, 6200, ["One bedroom", "Two bedroom"], ["Walking district access", "Chef dining", "Library", "Concierge"], true, false, false, "verified"],
  ["flatiron-commons", "Flatiron Commons", "Boulder", "CO", "80302", "180 Sample Pearl St", ["Independent Living"], 4200, 6500, ["One bedroom", "Two bedroom"], ["Trail access", "Farmers market outings", "Yoga studio", "Pet-friendly residences"], false, false, false, "none"],
  ["queen-city-gardens", "Queen City Gardens", "Charlotte", "NC", "28203", "1500 Sample South Blvd", ["Assisted Living"], 3400, 5800, ["Studio", "One bedroom"], ["Garden courtyard", "Care coordination", "Salon", "Transportation"], true, false, false, "verified"],
  ["south-end-commons", "South End Commons", "Charlotte", "NC", "28203", "210 Sample East Blvd", ["Independent Living"], 3200, 5100, ["One bedroom", "Two bedroom"], ["Rail trail access", "Bistro dining", "Fitness room", "Social calendar"], false, false, false, "none"],
  ["oak-city-house", "Oak City House", "Raleigh", "NC", "27601", "400 Sample Fayetteville St", ["Assisted Living", "Memory Care"], 3500, 6400, ["Private suite", "Companion suite"], ["Memory care neighborhood", "Therapy gym", "Art studio", "Family support"], true, true, false, "featured"],
  ["lakeshore-haven", "Lakeshore Haven", "Chicago", "IL", "60611", "200 Sample East Lake Shore Dr", ["Independent Living", "Assisted Living", "Continuing Care"], 4400, 8400, ["Studio", "One bedroom", "Two bedroom", "Care suite"], ["Lakefront campus", "Continuing care", "Indoor pool", "Multiple restaurants"], true, true, false, "featured"],
  ["river-north-house", "River North House", "Chicago", "IL", "60654", "640 Sample North Wells St", ["Memory Care"], 6100, 8900, ["Private room", "Companion room"], ["Secure floor", "Music therapy", "Small dining rooms", "Family education"], true, false, false, "verified"],
  ["hudson-park-residences", "Hudson Park Residences", "New York", "NY", "10014", "88 Sample Hudson St", ["Independent Living", "Assisted Living"], 6200, 9800, ["Studio", "One bedroom", "Two bedroom"], ["Village location", "Concierge", "Chef dining", "Cultural calendar"], true, true, false, "featured"],
  ["midtown-terrace", "Midtown Terrace", "New York", "NY", "10016", "310 Sample East 34th St", ["Memory Care"], 7800, 11200, ["Private room", "Companion room"], ["Secure neighborhood", "24-hour nursing", "Therapy gym", "Family lounge"], true, false, false, "verified"],
  ["erieview-residences", "Erieview Residences", "Buffalo", "NY", "14202", "50 Sample Lakefront Blvd", ["Assisted Living"], 3200, 5400, ["Studio", "One bedroom"], ["Lake views", "Daily living support", "Activity room", "Transportation"], false, false, false, "none"],
  ["magnolia-court", "Magnolia Court", "Atlanta", "GA", "30309", "980 Sample Peachtree St NE", ["Assisted Living", "Memory Care"], 3600, 6700, ["Private suite", "Companion suite"], ["Garden courtyard", "Memory care program", "Fitness studio", "Family dining"], true, true, false, "featured"],
  ["peachtree-manor", "Peachtree Manor", "Atlanta", "GA", "30305", "3100 Sample Peachtree Rd NE", ["Independent Living"], 3500, 5800, ["One bedroom", "Two bedroom"], ["Buckhead access", "Chef dining", "Library", "Scheduled outings"], true, false, false, "verified"],
  ["buckhead-gardens", "Buckhead Gardens", "Atlanta", "GA", "30326", "340 Sample Pharr Rd NE", ["Continuing Care"], 4000, 8200, ["Independent apartment", "Assisted suite", "Care suite"], ["Full continuum of care", "Clinic", "Pool", "Lifelong learning"], true, false, false, "verified"],
  ["cedar-pine-house", "Cedar & Pine House", "Portland", "OR", "97205", "1120 Sample SW Morrison St", ["Assisted Living"], 4300, 6800, ["Studio", "One bedroom"], ["Garden courtyard", "Daily living support", "Art studio", "Transportation"], true, false, false, "verified"],
  ["pearl-district-house", "Pearl District House", "Portland", "OR", "97209", "880 Sample NW Lovejoy St", ["Independent Living", "Continuing Care"], 4100, 7900, ["One bedroom", "Two bedroom", "Care suite"], ["Pearl District walks", "Continuing care", "Fitness studio", "Cafe"], true, true, false, "featured"],
  ["beacon-hill-house", "Beacon Hill House", "Boston", "MA", "02108", "42 Sample Beacon St", ["Assisted Living", "Memory Care"], 5800, 9200, ["Private suite", "Companion suite"], ["Historic neighborhood", "Memory care program", "Therapy gym", "Family dining"], true, true, false, "featured"],
  ["back-bay-commons", "Back Bay Commons", "Boston", "MA", "02116", "200 Sample Commonwealth Ave", ["Independent Living"], 5400, 8100, ["One bedroom", "Two bedroom"], ["Commonwealth Mall walks", "Concierge", "Chef dining", "Library"], true, false, false, "verified"],
  ["music-row-cottages", "Music Row Cottages", "Nashville", "TN", "37203", "1600 Sample Division St", ["Assisted Living"], 3300, 5600, ["Cottage", "One bedroom"], ["Cottage neighborhood", "Live music lounge", "Garden paths", "Care coordination"], true, false, false, "verified"],
  ["east-nashville-house", "East Nashville House", "Nashville", "TN", "37206", "1010 Sample Woodland St", ["Independent Living"], 3000, 4900, ["One bedroom", "Two bedroom"], ["Neighborhood dining", "Walking club", "Pet-friendly residences", "Housekeeping"], false, false, false, "none"],
  ["liberty-bell-house", "Liberty Bell House", "Philadelphia", "PA", "19107", "720 Sample Walnut St", ["Assisted Living", "Memory Care"], 3900, 7100, ["Studio", "One bedroom"], ["Center City access", "Memory care neighborhood", "Therapy gym", "Chapel"], true, false, false, "verified"],
  ["fishtown-court", "Fishtown Court", "Philadelphia", "PA", "19125", "1400 Sample Frankford Ave", ["Independent Living"], 3400, 5300, ["One bedroom", "Two bedroom"], ["River trail access", "Bistro dining", "Fitness room", "Social calendar"], false, false, false, "none"],
  ["scioto-gardens", "Scioto Gardens", "Columbus", "OH", "43215", "250 Sample South Civic Center Dr", ["Independent Living", "Assisted Living"], 3100, 5700, ["Studio", "One bedroom", "Two bedroom"], ["Riverfront walks", "Care coordination", "Chef dining", "Transportation"], true, false, false, "verified"],
  ["short-north-residences", "Short North Residences", "Columbus", "OH", "43201", "780 Sample North High St", ["Memory Care"], 4900, 7400, ["Private room", "Companion room"], ["Secure courtyard", "Sensory programs", "Small dining rooms", "Family support"], true, true, false, "featured"],
  ["minnehaha-court", "Minnehaha Court", "Minneapolis", "MN", "55417", "4800 Sample Minnehaha Ave", ["Assisted Living", "Continuing Care"], 3600, 7300, ["One bedroom", "Care suite"], ["Park access", "Continuing care", "Indoor pool", "Clinic"], true, false, false, "verified"],
  ["james-river-lodge", "James River Lodge", "Richmond", "VA", "23221", "3100 Sample Monument Ave", ["Assisted Living"], 3300, 5600, ["Studio", "One bedroom"], ["Monument Avenue walks", "Daily living support", "Garden patio", "Salon"], false, false, false, "none"],
  ["desert-bloom", "Desert Bloom", "Las Vegas", "NV", "89109", "3700 Sample Las Vegas Blvd S", ["Independent Living", "Assisted Living"], 3400, 6200, ["Studio", "One bedroom", "Two bedroom"], ["Desert courtyard", "Fitness studio", "Chef dining", "Scheduled transportation"], true, false, false, "verified"],
  ["huron-house", "Huron House", "Ann Arbor", "MI", "48104", "820 Sample Packard St", ["Memory Care"], 5100, 7800, ["Private room", "Companion room"], ["Secure garden", "University-town outings", "Music therapy", "Family education"], true, true, false, "featured"],
];

const STATE_NAMES = {
  CA: "California", AZ: "Arizona", TX: "Texas", FL: "Florida", WA: "Washington",
  CO: "Colorado", NC: "North Carolina", IL: "Illinois", NY: "New York", GA: "Georgia",
  OR: "Oregon", MA: "Massachusetts", TN: "Tennessee", PA: "Pennsylvania", OH: "Ohio",
  MN: "Minnesota", VA: "Virginia", NV: "Nevada", MI: "Michigan",
};

function slugify(value) {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function sqlString(value) {
  return `'${String(value).replace(/'/g, "''")}'`;
}

function sqlArray(values) {
  return `ARRAY[${values.map(sqlString).join(", ")}]::text[]`;
}

function phoneFor(index) {
  const n = String(140 + index).padStart(4, "0");
  return `(555) 010-${n}`;
}

const rows = communities.map((item, index) => {
  const [slug, name, city, stateCode, zip, address, careTypes, priceMin, priceMax, roomTypes, amenities, verified, featured, sponsor, tier] = item;
  const state = STATE_NAMES[stateCode];
  const description = `${name} is a clearly labeled sample listing in ${city}, ${state}. Families can review illustrative monthly price ranges, care types, and amenities, then contact the community directly. This sample record is for directory demonstration and is not a live availability quote.`;
  const website = `https://example.com/sample/${slug}`;
  return `  (${sqlString(slug)}, ${sqlString(name)}, ${sqlString(city)}, ${sqlString(slugify(city))}, ${sqlString(state)}, ${sqlString(stateCode)}, ${sqlString(slugify(state))}, ${sqlString(zip)}, ${sqlString(address)}, ${sqlArray(careTypes)}, ${priceMin}, ${priceMax}, ${sqlArray(roomTypes)}, ${sqlArray(amenities)}, ${sqlString(phoneFor(index))}, ${sqlString(website)}, ${sqlString(description)}, ${verified}, ${featured}, ${sponsor}, ${sqlString(tier)}, true, true)`;
});

const sql = `-- Sample directory listings for ClearCare Guide. All rows are labeled sample data.
insert into communities (
  slug, name, city, city_slug, state, state_code, state_slug, zip, address,
  care_types, price_min, price_max, room_types, amenities, phone, website, description,
  verified, featured, sponsor, tier, is_sample, published
) values
${rows.join(",\n")}
on conflict (slug) do nothing;
`;

await writeFile(new URL("../migrations/002_seed.sql", import.meta.url), sql);
console.log(`wrote ${communities.length} sample communities`);
const states = new Set(communities.map((c) => c[3]));
const cities = new Set(communities.map((c) => `${c[2]}, ${c[3]}`));
console.log(`states=${states.size} cities=${cities.size}`);
