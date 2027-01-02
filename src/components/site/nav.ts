import { useLocation } from "react-router-dom";

export const NAV = [
  { href: "#methode", label: "Méthode" },
  { href: "#pricing", label: "Tarifs" },
  { href: "#pourquoi", label: "Pourquoi nous ?" },
  { href: "#realisations", label: "Réalisations" },
  { href: "#avis", label: "Avis" },
  { href: "#blog", label: "Blog" },
  { href: "#faq", label: "FAQ" },
];

/** Hors accueil, les ancres du menu doivent ramener à l'accueil ("/#pricing"). */
export function useAnchorBase() {
  return useLocation().pathname === "/" ? "" : "/";
}
