// FILE: scripts/fetch-images.mjs
// Fetches one photo per entry of src/Components/constants/imageQueries.js from the Unsplash API and writes
// public/data/images.json. The app only reads that JSON, so the access key never reaches the browser and the
// 50-requests-per-hour demo limit is not used up by visitors.
//
//   npm run images                  fetch everything that is missing
//   npm run images -- --force       fetch everything again
//   npm run images -- --only=hero,about
//
// The key is read from UNSPLASH_ACCESS_KEY in .env.local (or the environment).
import fs from "node:fs";
import path from "node:path";
import { IMAGE_QUERIES } from "../src/Components/constants/imageQueries.js";

const root = process.cwd();
for (const f of [".env.local", ".env"]) {
  const p = path.join(root, f);
  if (!fs.existsSync(p)) continue;
  for (const line of fs.readFileSync(p, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env))
      process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
const KEY = process.env.UNSPLASH_ACCESS_KEY;
if (!KEY) {
  console.error(
    "UNSPLASH_ACCESS_KEY is missing. Put it in .env.local:  UNSPLASH_ACCESS_KEY=your_access_key",
  );
  process.exit(1);
}

const force = process.argv.includes("--force");
const onlyArg = process.argv.find((a) => a.startsWith("--only="));
const only = onlyArg ? onlyArg.slice(7).split(",").filter(Boolean) : null;
const outFile = path.join(root, "public", "data", "images.json");
const current = fs.existsSync(outFile)
  ? JSON.parse(fs.readFileSync(outFile, "utf8"))
  : { items: {} };
const headers = { Authorization: `Client-ID ${KEY}`, "Accept-Version": "v1" };
const save = () =>
  fs.writeFileSync(
    outFile,
    JSON.stringify(
      { generatedAt: new Date().toISOString(), items: current.items },
      null,
      1,
    ),
  );
const utm = "utm_source=farriz_erp&utm_medium=referral";

let remaining = null;
let fetched = 0;
for (const [key, spec] of Object.entries(IMAGE_QUERIES)) {
  if (only && !only.includes(key)) continue;
  if (!force && !only && current.items[key]) continue;
  const params = new URLSearchParams({
    query: spec.q,
    per_page: "10",
    orientation: spec.orientation || "landscape",
    content_filter: "high",
  });
  const res = await fetch(`https://api.unsplash.com/search/photos?${params}`, {
    headers,
  });
  remaining = res.headers.get("x-ratelimit-remaining");
  if (res.status === 401) {
    console.error(
      "Unsplash rejected the access key (401). Check UNSPLASH_ACCESS_KEY.",
    );
    process.exit(1);
  }
  if (res.status === 403 || res.status === 429) {
    save();
    console.error(
      `Unsplash hourly limit reached after ${fetched} photo(s). Run "npm run images" again in an hour; finished photos are already saved.`,
    );
    process.exit(0);
  }
  if (!res.ok) {
    console.error(`${key}: Unsplash answered ${res.status}`);
    continue;
  }
  const { results = [] } = await res.json();
  const photo = results[spec.pick || 0] || results[0];
  if (!photo) {
    console.warn(
      `${key}: no photo found for "${spec.q}"   change the phrase in imageQueries.js`,
    );
    continue;
  }
  // Unsplash rule: report the use of a photo by calling its download_location once.
  try {
    await fetch(photo.links.download_location, { headers });
  } catch {
    /* the photo is still usable */
  }
  current.items[key] = {
    id: photo.id,
    query: spec.q,
    url: photo.urls.raw,
    alt: photo.alt_description || photo.description || spec.q,
    author: photo.user.name,
    authorUrl: `${photo.user.links.html}?${utm}`,
    photoUrl: `${photo.links.html}?${utm}`,
  };
  fetched++;
  save();
  console.log(
    `✓ ${key.padEnd(20)} ${photo.user.name}  (requests left this hour: ${remaining ?? "?"})`,
  );
}
save();
console.log(`Done. ${fetched} photo(s) saved to public/data/images.json`);
