/**
 * Postbuild (lancé APRÈS `vite build`, y compris sur Vercel — pur Node, aucun
 * Puppeteer, donc n'impacte pas le build).
 *
 * Problème résolu : le pré-rendu SSG tourne en LOCAL (`npm run prerender`) et
 * fige dans `public/<route>/index.html` des liens vers `assets/index-<hash>.js`
 * et `assets/index-<hash>.css`. Le hash dépend du contenu compilé, qui peut
 * différer entre le build local (Windows) et le build Vercel (Linux) → les liens
 * figés pointent alors vers des fichiers inexistants → 404 → page sans style.
 *
 * Solution : au build réel (Vercel), on lit les VRAIS chemins d'assets dans le
 * `dist/index.html` que Vite vient de produire, puis on réécrit chaque
 * `dist/<route>/index.html` (copié depuis public/) pour pointer vers ces chemins.
 * Le cache-busting par hash est conservé, et les liens restent valides quel que
 * soit l'OS de build.
 */
import { readFile, writeFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, "..", "dist");

// Extrait le premier chemin d'asset d'entrée (index-<hash>.ext) du HTML racine.
function extractAsset(html, ext) {
  const re = new RegExp(`assets/index-[A-Za-z0-9_-]+\\.${ext}`);
  const m = html.match(re);
  return m ? m[0] : null;
}

// Remplace toute référence à assets/index*.js|css (hashée ou non) par la cible.
function rewrite(html, ext, target) {
  if (!target) return html;
  const re = new RegExp(`assets/index[A-Za-z0-9_.-]*\\.${ext}`, "g");
  return html.replace(re, target);
}

async function findPrerendered(dir, acc = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "assets") continue; // pas de HTML à patcher là-dedans
      await findPrerendered(full, acc);
    } else if (e.name === "index.html" && dir !== DIST) {
      // On patche les index.html de sous-dossiers (pages pré-rendues),
      // pas le dist/index.html racine (déjà correct, produit par Vite).
      acc.push(full);
    }
  }
  return acc;
}

async function main() {
  const rootHtml = await readFile(join(DIST, "index.html"), "utf8");
  const jsTarget = extractAsset(rootHtml, "js");
  const cssTarget = extractAsset(rootHtml, "css");

  if (!jsTarget || !cssTarget) {
    throw new Error(
      `Assets d'entrée introuvables dans dist/index.html (js=${jsTarget}, css=${cssTarget})`
    );
  }
  console.log(`→ Assets cibles : ${jsTarget} / ${cssTarget}`);

  const files = await findPrerendered(DIST);
  let patched = 0;
  for (const file of files) {
    const before = await readFile(file, "utf8");
    let after = rewrite(before, "js", jsTarget);
    after = rewrite(after, "css", cssTarget);
    if (after !== before) {
      await writeFile(file, after, "utf8");
      patched++;
    }
  }
  console.log(`✅ ${patched}/${files.length} pages pré-rendues réalignées sur les assets du build.`);
}

main().catch((e) => {
  console.error("✗ Échec fix-prerendered-assets :", e);
  process.exit(1);
});
