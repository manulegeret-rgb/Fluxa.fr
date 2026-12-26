import type { FaqItem } from "@/components/SeoFaq";

/** 4 questions adaptées à une ville (cf. tâche 7). */
export function cityFaq(ville: string): FaqItem[] {
  return [
    {
      q: `Combien coûte un site internet à ${ville} ?`,
      a: "890€ tout compris : site jusqu'à 5 pages, design responsive, formulaire de contact, SEO local, hébergement et nom de domaine inclus la première année. Paiement en 2 fois sans frais.",
    },
    {
      q: "En combien de temps mon site est-il en ligne ?",
      a: "Comptez 2 à 3 semaines après validation de la maquette. On gère tout : design, développement, hébergement et mise en ligne.",
    },
    {
      q: `Est-ce que mon site sera bien référencé sur Google à ${ville} ?`,
      a: `Oui, le SEO local est inclus : on optimise votre site pour les recherches « votre métier à ${ville} » et on vous conseille sur votre fiche Google Business Profile pour apparaître dans Google Maps.`,
    },
    {
      q: "Que se passe-t-il après la mise en ligne ?",
      a: "Vous êtes propriétaire à 100% du code et du contenu. Une maintenance optionnelle à 59€/mois (2 interventions incluses) est disponible si vous souhaitez être accompagné dans la durée.",
    },
  ];
}

/** 4 questions adaptées à un métier (cf. tâche 7). */
export function metierFaq(metier: string): FaqItem[] {
  return [
    {
      q: `Combien coûte un site internet pour un ${metier} ?`,
      a: "890€ tout compris : jusqu'à 5 pages, design responsive, galerie de réalisations, formulaire de demande de devis, SEO local, hébergement et domaine inclus la première année. Paiement en 2 fois sans frais.",
    },
    {
      q: "En combien de temps mon site est-il en ligne ?",
      a: "Comptez 2 à 3 semaines après validation de la maquette. On s'occupe de tout, de la conception à la mise en ligne.",
    },
    {
      q: "Est-ce que mon site sera bien référencé sur Google ?",
      a: "Oui, le SEO local est inclus : on optimise votre site pour votre métier et vos villes (Chambéry, Aix-les-Bains, Savoie) et on vous conseille sur votre fiche Google Business Profile.",
    },
    {
      q: "Que se passe-t-il après la mise en ligne ?",
      a: "Vous êtes propriétaire à 100% du code et du contenu. Une maintenance optionnelle à 59€/mois (2 interventions incluses) reste disponible si vous le souhaitez.",
    },
  ];
}
