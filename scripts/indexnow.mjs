// IndexNow: сообщает Яндексу и Bing об обновлённых страницах. Запускать после деплоя: npm run indexnow
// Берёт все URL из out/sitemap.xml. Ключ — site.indexNowKey, файл ключа — public/<ключ>.txt (уже на сайте).
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const siteTs = fs.readFileSync(path.join(ROOT, "src/lib/site.ts"), "utf8");
const key = siteTs.match(/indexNowKey:\s*"([^"]+)"/)[1];
const host = siteTs.match(/url:\s*"https?:\/\/([^"/]+)/)[1];
const sitemap = fs.readFileSync(path.join(ROOT, "out/sitemap.xml"), "utf8");
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

for (const endpoint of ["https://yandex.com/indexnow", "https://api.indexnow.org/indexnow"]) {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
  });
  console.log(`${endpoint}: ${res.status} (${urlList.length} URL)`);
}
