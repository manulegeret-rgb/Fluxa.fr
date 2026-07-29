/**
 * Génère le Schema.org AggregateRating + Review dans index.html à partir de la
 * source unique de vérité src/data/reviews.ts.
 *
 * Pourquoi : les avis doivent exister DEUX fois — visibles sur la home (React)
 * ET dans le JSON-LD statique de index.html (pour que Google affiche les
 * étoiles dès le premier chargement, sans attendre l'exécution de React).
 * Plutôt que de maintenir ces deux copies à la main (risque d'incohérence, que
 * Google pénalise), on écrit les avis UNE fois dans reviews.ts et ce script
 * régénère le bloc JSON-LD statique.
 *
 * Usage :  npm run gen-reviews
 * Workflow : éditer src/data/reviews.ts -> npm run gen-reviews
 *            -> committer reviews.ts + index.html.
 *
 * Le bloc régénéré est délimité dans index.html par les clés repères
 * "GEN_REVIEWS_START" et "GEN_REVIEWS_END" (clés JSON inertes, ignorées par
 * Google qui ne lit que les propriétés Schema.org connues).
 */
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { readFile, writeFile } from "node:fs/promises";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const REVIEWS_TS = join(ROOT, "src", "data", "reviews.ts");
const INDEX_HTML = join(ROOT, "index.html");

/** Échappe une chaîne pour l'insérer dans une valeur JSON. */
function jsonEscape(str) {
  return JSON.stringify(str).slice(1, -1); // retire les guillemets ajoutés
}

/**
 * Extrait le tableau REVIEWS de reviews.ts sans exécuter de TS.
 * On lit les objets entre `export const REVIEWS ... = [` et le `];` fermant,
 * puis on capture name / rating / isoDate / text de chaque entrée.
 */
async function parseReviews() {
  const src = await readFile(REVIEWS_TS, "utf8");
  const start = src.indexOf("export const REVIEWS");
  if (start === -1) throw new Error("REVIEWS introuvable dans reviews.ts");
  const open = src.indexOf("[", start);
  const close = src.indexOf("];", open);
  const block = src.slice(open, close);

  // Découpe en objets { ... } de premier niveau.
  const objects = [...block.matchAll(/\{[\s\S]*?\}/g)].map((m) => m[0]);

  const field = (obj, key) => {
    // name/date/isoDate/text : valeurs entre guillemets (simples ou doubles).
    const m = obj.match(new RegExp(`${key}\\s*:\\s*(["'])([\\s\\S]*?)\\1`));
    return m ? m[2] : null;
  };
  const numField = (obj, key) => {
    const m = obj.match(new RegExp(`${key}\\s*:\\s*(\\d+)`));
    return m ? Number(m[1]) : null;
  };

  const reviews = objects.map((o) => ({
    name: field(o, "name"),
    rating: numField(o, "rating"),
    isoDate: field(o, "isoDate"),
    text: field(o, "text"),
  }));

  const valid = reviews.filter((r) => r.name && r.rating && r.isoDate && r.text);
  if (valid.length !== reviews.length) {
    console.warn(`⚠️  ${reviews.length - valid.length} avis ignoré(s) (champ manquant).`);
  }
  return valid;
}

/** Construit le fragment JSON-LD (indentation alignée sur index.html : 8 espaces). */
function buildReviewSchema(reviews) {
  const I = " ".repeat(8); // niveau du LocalBusiness
  const avg =
    Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10;

  const reviewObjects = reviews
    .map(
      (r) => `${I}  {
${I}    "@type": "Review",
${I}    "reviewRating": {
${I}      "@type": "Rating",
${I}      "ratingValue": "${r.rating}",
${I}      "bestRating": "5",
${I}      "worstRating": "1"
${I}    },
${I}    "author": {
${I}      "@type": "Person",
${I}      "name": "${jsonEscape(r.name)}"
${I}    },
${I}    "datePublished": "${r.isoDate}",
${I}    "reviewBody": "${jsonEscape(r.text)}"
${I}  }`
    )
    .join(",\n");

  return `${I}"GEN_REVIEWS_START": "Bloc genere automatiquement par npm run gen-reviews depuis src/data/reviews.ts — NE PAS EDITER A LA MAIN",
${I}"aggregateRating": {
${I}  "@type": "AggregateRating",
${I}  "ratingValue": "${avg.toFixed(1)}",
${I}  "reviewCount": "${reviews.length}",
${I}  "bestRating": "5",
${I}  "worstRating": "1"
${I}},
${I}"review": [
${reviewObjects}
${I}],
${I}"GEN_REVIEWS_END": true`;
}

async function main() {
  const reviews = await parseReviews();
  if (reviews.length === 0) {
    console.error("❌ Aucun avis valide trouvé dans reviews.ts. Abandon.");
    process.exit(1);
  }

  const html = await readFile(INDEX_HTML, "utf8");
  const startRe = /[ ]*"GEN_REVIEWS_START":[\s\S]*?"GEN_REVIEWS_END":\s*true/;
  if (!startRe.test(html)) {
    console.error(
      "❌ Repères GEN_REVIEWS_START / GEN_REVIEWS_END introuvables dans index.html.\n" +
        "   Le bloc avis a peut-être été modifié à la main — vérifie index.html."
    );
    process.exit(1);
  }

  const updated = html.replace(startRe, buildReviewSchema(reviews));

  // Sécurité : on ne réécrit que si le JSON-LD reste valide.
  const blocks = [...updated.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  for (let i = 0; i < blocks.length; i++) {
    try {
      JSON.parse(blocks[i][1]);
    } catch (e) {
      console.error(`❌ Le JSON-LD généré est invalide (bloc #${i + 1}) : ${e.message}`);
      console.error("   Aucune modification écrite.");
      process.exit(1);
    }
  }

  await writeFile(INDEX_HTML, updated, "utf8");
  const avg =
    Math.round((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length) * 10) / 10;
  console.log(
    `✅ Schema avis régénéré dans index.html : ${reviews.length} avis, note moyenne ${avg.toFixed(1)}/5.`
  );
  reviews.forEach((r) => console.log(`   • ${r.name} — ${r.rating}★ (${r.isoDate})`));
  console.log("\n⚠️  Pense à committer index.html + src/data/reviews.ts.");
}

main().catch((e) => {
  console.error("❌ gen-reviews a échoué :", e.message);
  process.exit(1);
});
