/**
 * Pré-rendu SSG hors build (lancé en LOCAL uniquement : `npm run prerender`).
 *
 * Pourquoi hors build : l'environnement de build Vercel n'a pas de Chrome
 * exécutable, donc lancer Puppeteer pendant `vite build` y échoue. On génère
 * donc les pages en local (Chrome présent), et on écrit le HTML pré-rendu dans
 * `public/<route>/index.html`. Vite les copie ensuite tels quels dans `dist/`
 * au build Vercel — qui reste un simple `vite build`, sans Puppeteer.
 *
 * La home (`/`) n'est PAS pré-rendue ici : son template racine `index.html`
 * contient déjà un bloc SEO statique (.seo-fallback) + toutes les métadonnées.
 * Écrire public/index.html entrerait en conflit avec ce template.
 *
 * Workflow : modifier une page pré-rendue -> relancer `npm run prerender`
 * -> committer les public/<route>/index.html mis à jour.
 */
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { mkdir, writeFile, rm, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import puppeteer from "puppeteer";
import { preview } from "vite";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const PORT = 4178;

// Slugs d'articles dérivés de src/data/articles.ts (source unique de vérité).
// On lit le fichier en texte et on extrait les "slug": "...", pour ne pas avoir
// à maintenir une liste en double ici : ajouter un article dans articles.ts
// suffit pour qu'il soit pré-rendu au prochain `npm run prerender`.
async function getArticleRoutes() {
  const src = await readFile(join(ROOT, "src", "data", "articles.ts"), "utf8");
  // On isole le tableau ARTICLES pour ne PAS capturer les "slug" de CATEGORIES
  // (site-vitrine, seo-visibilite, conseils-web) qui ne sont pas des articles.
  const start = src.indexOf("export const ARTICLES");
  const end = src.indexOf("export const CATEGORIES");
  const block = end > start ? src.slice(start, end) : src;
  const slugs = [...block.matchAll(/"slug":\s*"([^"]+)"/g)].map((m) => m[1]);
  const unique = [...new Set(slugs)];
  return unique.map((slug) => `/articles/${slug}`);
}

// Routes statiques à pré-rendre (hors "/" — voir en-tête). /demo/* exclu.
const STATIC_ROUTES = [
  "/articles",
  "/ressources",
  "/mentions-legales",
  "/politique-confidentialite",
  "/cgv",
  "/merci",
  "/guide-complet-roi-automatisation-artisans",
  "/creation-site-vitrine-artisan-chambery",
  "/creation-site-vitrine-plombier",
  "/creation-site-vitrine-electricien",
  "/creation-site-vitrine-paysagiste",
  "/creation-site-internet-aix-les-bains",
  "/creation-site-internet-la-motte-servolex",
  "/creation-site-internet-le-bourget-du-lac",
  "/prix-site-vitrine-2026",
];

function run(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { cwd: ROOT, shell: true, ...opts });
    p.on("error", reject);
    p.on("exit", (code) =>
      code === 0 ? resolve() : reject(new Error(`${cmd} exited ${code}`))
    );
  });
}

function postProcess(html) {
  // 1) Marque le HTML comme pré-rendu -> main.tsx fera hydrateRoot.
  html = html.replace('<div id="root">', '<div id="root" data-prerendered="true">');
  // 2) Force la visibilité du contenu animé (Framer Motion, opacity:0 initial)
  //    dans le HTML statique. Le JS rejoue ensuite l'animation normalement.
  html = html.replace(
    "</head>",
    '<style>[style*="opacity:0"],[style*="opacity: 0"]{opacity:1 !important}</style></head>'
  );
  // 3) Retire les composants NON déterministes dont l'état dépend du client
  //    (CookieBanner selon localStorage, Toaster/Sonner vides). Figés visibles
  //    par Puppeteer, ils provoquaient un mismatch d'hydratation (React #418/#425)
  //    puisque leur premier rendu client est vide. On les enlève du HTML statique :
  //    React les (re)monte proprement côté client, sans mismatch.
  html = stripNonDeterministic(html);
  return html;
}

// Enlève, par équilibrage de balises, les <div>/<section> de 1er niveau dans #root
// qui correspondent au bandeau cookies (z-[200]) et aux toasters (role=region /
// aria-label Notifications). Robuste aux <div> imbriqués (compte ouvrants/fermants).
function stripNonDeterministic(html) {
  const markers = [
    /<div class="fixed bottom-0 left-0 right-0 z-\[200\]/, // CookieBanner
    /<div role="region" aria-label="Notifications/,        // Toaster (shadcn)
    /<section aria-label="Notifications/,                   // Sonner
  ];
  for (const marker of markers) {
    let out = "";
    let rest = html;
    for (;;) {
      const m = rest.match(marker);
      if (!m) { out += rest; break; }
      out += rest.slice(0, m.index);
      const tag = m[0].startsWith("<section") ? "section" : "div";
      rest = removeBalanced(rest.slice(m.index), tag);
    }
    html = out;
  }
  return html;
}

// À partir d'une chaîne commençant par <tag ...>, retourne la chaîne privée de
// cet élément complet (jusqu'à son </tag> équilibré).
function removeBalanced(s, tag) {
  const open = new RegExp(`<${tag}(\\s|>)`, "g");
  const close = new RegExp(`</${tag}>`, "g");
  let depth = 0;
  let i = 0;
  while (i < s.length) {
    open.lastIndex = i;
    close.lastIndex = i;
    const o = open.exec(s);
    const c = close.exec(s);
    if (c && (!o || c.index < o.index)) {
      depth--;
      i = c.index + c[0].length;
      if (depth === 0) return s.slice(i);
    } else if (o) {
      depth++;
      i = o.index + o[0].length;
    } else {
      break; // balise non fermée : on laisse tel quel
    }
  }
  return s;
}

async function main() {
  const articleRoutes = await getArticleRoutes();
  // `npm run prerender -- /cgv /merci` ne régénère que ces pages (toutes par défaut).
  const only = process.argv.slice(2);
  const ROUTES = [...STATIC_ROUTES, ...articleRoutes].filter((r) => !only.length || only.includes(r));
  console.log(
    `→ ${ROUTES.length} routes à pré-rendre (${articleRoutes.length} articles).`
  );

  console.log("→ Build de production…");
  await run("npm", ["run", "build"]);

  console.log("→ Démarrage du serveur de preview…");
  // Dans ce processus (pas de serveur orphelin sous Windows) et sur l'URL réelle :
  // si PORT est pris, Vite en choisit un autre, et viser PORT capturerait un autre site.
  const server = await preview({ root: ROOT, preview: { port: PORT, strictPort: false, open: false } });
  const BASE = server.resolvedUrls.local[0].replace(/\/$/, "");
  console.log(`  ${BASE}`);

  const browser = await puppeteer.launch({ headless: true });
  const warnings = [];
  try {
    for (const route of ROUTES) {
      const isArticle = route.startsWith("/articles/");
      const page = await browser.newPage();
      await page.goto(`${BASE}${route}`, { waitUntil: "networkidle0", timeout: 30000 });

      if (isArticle) {
        // Le corps de l'article est chargé en async (fetch d'un JSON) puis rendu
        // par <ArticleContent>. On attend que le spinner disparaisse ET qu'au
        // moins un paragraphe/section soit présent, sinon on figerait le loader.
        try {
          await page.waitForFunction(
            () => {
              const spinner = document.querySelector(".animate-spin");
              const article = document.querySelector("article");
              const hasBody =
                article && article.querySelectorAll("p, h2, ul").length > 3;
              return !spinner && hasBody;
            },
            { timeout: 15000 }
          );
        } catch {
          warnings.push(`contenu article non détecté à temps : ${route}`);
        }
      } else {
        // Laisse l'app s'hydrater et poser title/canonical/meta via React.
        await new Promise((r) => setTimeout(r, 1500));
      }

      // React crée un nœud texte par expression JSX ("({n})" = 3 nœuds), mais la
      // sérialisation les fusionne -> mismatch à l'hydratation (#425/#418/#423).
      // On les sépare par un commentaire, comme le fait ReactDOMServer.
      await page.evaluate(() => {
        const walker = document.createTreeWalker(
          document.getElementById("root"),
          NodeFilter.SHOW_TEXT
        );
        while (walker.nextNode()) {
          const node = walker.currentNode;
          if (node.previousSibling?.nodeType === Node.TEXT_NODE) {
            node.before(document.createComment(" "));
          }
        }
      });

      let html = await page.content();
      html = postProcess(html);

      // Garde-fou : on refuse d'écrire un article qui aurait figé le title
      // générique de la home (signe que le rendu React n'a pas abouti).
      if (isArticle && /<title>\s*Fluxa \| Création de site internet/i.test(html)) {
        warnings.push(`title générique détecté, article ignoré : ${route}`);
        await page.close();
        continue;
      }

      const outDir = join(ROOT, "public", route.replace(/^\//, ""));
      await mkdir(outDir, { recursive: true });
      await writeFile(join(outDir, "index.html"), html, "utf8");
      console.log(`  ✓ ${route} -> public${route}/index.html`);
      await page.close();
    }
  } finally {
    await browser.close();
    server.httpServer.close();
  }

  if (warnings.length) {
    console.warn("\n⚠️  Avertissements :");
    for (const w of warnings) console.warn(`   - ${w}`);
  }

  console.log("✅ Pré-rendu terminé. Pense à committer les public/<route>/index.html.");
}

main().catch((e) => {
  console.error("✗ Échec du pré-rendu :", e);
  process.exit(1);
});
