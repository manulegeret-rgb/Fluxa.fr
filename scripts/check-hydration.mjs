/**
 * Vérifie les pages du blog servies depuis dist/ (lancer `npm run build` avant) :
 *  - aucune erreur console / exception (dont React #418/#423/#425) à l'hydratation ;
 *  - contenu présent sans JavaScript.
 * Usage : node scripts/check-hydration.mjs
 */
import { readdirSync } from "node:fs";
import { preview } from "vite";
import puppeteer from "puppeteer";

const routes = [
  "/articles",
  ...readdirSync("dist/articles", { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => `/articles/${d.name}`),
];

const server = await preview({ preview: { port: 4179, strictPort: true, open: false } });
const browser = await puppeteer.launch({ headless: true });
let failed = 0;

async function check(route) {
  const errors = [];
  // Barre finale obligatoire : sans elle, vite preview sert le fallback SPA (index.html racine).
  const url = `http://localhost:4179${route}/`;

  const noJs = await browser.newPage();
  await noJs.setJavaScriptEnabled(false);
  await noJs.goto(url, { waitUntil: "domcontentloaded" });
  const text = await noJs.$eval("#root[data-prerendered] main", (e) => e.textContent).catch(() => "");
  if (text.length < 1500) errors.push(`contenu sans JS insuffisant (${text.length} caractères)`);
  await noJs.close();

  const page = await browser.newPage();
  // Fuseau éloigné : révèle les dates formatées selon l'heure locale du visiteur.
  await page.emulateTimezone("America/Los_Angeles");
  page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 400)));
  page.on("pageerror", (e) => errors.push(String(e.message).slice(0, 400)));
  await page.goto(url, { waitUntil: "load" });
  // __reactContainer$… est posé sur #root au démarrage de React.
  await page
    .waitForFunction(
      () => Object.keys(document.getElementById("root")).some((k) => k.startsWith("__reactContainer")),
      { timeout: 15000 }
    )
    .catch(() => errors.push("React n'a pas démarré"));
  await new Promise((r) => setTimeout(r, 1500));
  const after = await page.$eval("main", (e) => e.textContent).catch(() => "");
  if (after !== text) errors.push("le texte change après hydratation");
  await page.close();

  if (errors.length) failed++;
  console.log(`${errors.length ? "✗" : "✓"} ${route}${errors.map((e) => `\n    ${e}`).join("")}`);
}

try {
  for (let i = 0; i < routes.length; i += 4) {
    await Promise.all(routes.slice(i, i + 4).map(check));
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
process.exit(failed ? 1 : 0);
