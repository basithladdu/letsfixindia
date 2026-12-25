// Rewrites sitemap.xml (root and public copies) from the fixed pages plus every record in data/events.json.
import fs from "node:fs";

const site = "https://letsfixindia.wedevit.in";
const events = JSON.parse(fs.readFileSync("data/events.json", "utf8"));
const current = fs.readFileSync("sitemap.xml", "utf8");
const pages = [...current.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((url) => !url.includes("/record/"));
const urls = [...pages, ...events.map((event) => `${site}/record/${event.id}/`)];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`;
for (const file of ["sitemap.xml", "public/sitemap.xml"]) fs.writeFileSync(file, xml);
console.log(`Sitemap written: ${urls.length} pages.`);
