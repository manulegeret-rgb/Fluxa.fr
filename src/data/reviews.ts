/**
 * SOURCE UNIQUE DE VÉRITÉ pour les avis clients Fluxa.
 *
 * Ce fichier alimente DEUX choses en même temps :
 *   1. L'affichage des avis sur la home (importé par src/pages/Index.tsx).
 *   2. Le Schema.org Review / AggregateRating dans index.html
 *      (généré par `npm run gen-reviews` -> voir scripts/gen-reviews.mjs).
 *
 * ➜ POUR AJOUTER UN AVIS :
 *   1. Copier le texte + le prénom/nom exacts depuis ta fiche Google.
 *   2. Ajouter une entrée dans le tableau REVIEWS ci-dessous.
 *   3. Lancer `npm run gen-reviews` (met à jour le Schema dans index.html).
 *   4. Committer les 2 fichiers modifiés (reviews.ts + index.html).
 *
 * ⚠️ HONNÊTETÉ : n'ajoute QUE des avis réellement présents sur ta fiche Google.
 * Un Schema qui ne correspond pas aux avis visibles peut être pénalisé par Google.
 * La note moyenne et le nombre d'avis sont calculés automatiquement à partir
 * de ce tableau — pas besoin de les tenir à jour à la main.
 */

export interface Review {
  /** Prénom + nom tels qu'affichés sur Google */
  name: string;
  /** Note de 1 à 5 (entier) */
  rating: number;
  /** Date lisible pour l'affichage, ex: "Juillet 2026" */
  date: string;
  /** Date ISO (AAAA-MM-JJ) pour le Schema.org datePublished */
  isoDate: string;
  /** Le texte exact de l'avis */
  text: string;
}

export const REVIEWS: Review[] = [
  {
    name: "Caflow",
    rating: 5,
    date: "Septembre 2026",
    isoDate: "2026-09-09",
    text: "Très satisfait de la collaboration avec Fluxa.\n\nEmmanuel a géré la création de notre site de A à Z. Dès le début, il a bien compris l'univers de Caflow et nos attentes.\n\nLes maquettes étaient déjà très réussies, et le résultat final est clair, pro et met vraiment en valeur nos machines à café portables. Il a été à l'écoute, de bon conseil et toujours réactif.\n\nLe suivi a été sérieux et humain, à notre rythme. On recommande sans hésitation.",
  },
  {
    name: "Hanaë Ferroud-Plattet",
    rating: 5,
    date: "Juillet 2026",
    isoDate: "2026-07-14",
    text: "Je recommande, c'est très professionnel. À l'écoute des demandes, réalisation rapide et efficace encore merci !! 😊 ✌️",
  },
];

/** Nombre total d'avis (calculé). */
export const REVIEW_COUNT = REVIEWS.length;

/** Note moyenne sur 5, arrondie à 1 décimale (calculée). */
export const REVIEW_AVG =
  REVIEWS.length > 0
    ? Math.round((REVIEWS.reduce((sum, r) => sum + r.rating, 0) / REVIEWS.length) * 10) / 10
    : 0;
