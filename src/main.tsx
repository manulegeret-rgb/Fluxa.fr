import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import { loadArticles } from "./lib/articleData";
import "./index.css";

const rootEl = document.getElementById("root")!;

// Détecte si le HTML a été pré-rendu (SSG) : présence d'un marqueur injecté au build.
const isPrerendered = rootEl.hasAttribute("data-prerendered");

// Supprime le contenu SEO fallback (uniquement en mode SPA non pré-rendu).
const seoFallback = document.querySelector(".seo-fallback");
if (seoFallback && !isPrerendered) {
  seoFallback.remove();
}

if (isPrerendered) {
  // Le HTML contient déjà le rendu React : on hydrate au lieu de reconstruire.
  const hydrate = () => hydrateRoot(rootEl, <App />);
  if (/^\/articles\/[^/]/.test(window.location.pathname)) {
    // Le corps de l'article vient d'un JSON : on l'attend pour que le 1er rendu
    // soit identique au HTML. La page statique reste lisible entre-temps.
    loadArticles().then(hydrate, hydrate);
  } else {
    hydrate();
  }
} else {
  createRoot(rootEl).render(<App />);
}
