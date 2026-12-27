import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from "react-router-dom";
import { useEffect, useLayoutEffect, useState } from "react";

import { CookieBanner } from "./components/CookieBanner";
import { SiteHeader } from "./components/site/SiteHeader";
import { SiteFooter } from "./components/site/SiteFooter";
import "@/styles/sable.css";
import "@/styles/accueil.css";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import MentionsLegales from "./pages/Mentions-Legales";
import PolitiqueConfidentialite from "./pages/politique-confidentialite";
import CGV from "./pages/CGV";
import Ressources from "./pages/Ressources/Ressources";
import ArticlesHub from "./pages/ArticlesHub";
import ArticleDetail from "./pages/ArticleDetail";
import ArticleViral from "./pages/ArticleViral";
import Merci from "./pages/Merci";
import MaquetteExemple from "./pages/MaquetteExemple";
import SiteVitrineArtisanChambery from "./pages/seo/SiteVitrineArtisanChambery";
import SiteVitrineArtisanPlombier from "./pages/seo/SiteVitrineArtisanPlombier";
import SiteVitrineElectricien from "./pages/seo/SiteVitrineElectricien";
import SiteVitrinePaysagiste from "./pages/seo/SiteVitrinePaysagiste";
import PrixSiteVitrine from "./pages/seo/PrixSiteVitrine";
import SiteInternetAixLesBains from "./pages/seo/SiteInternetAixLesBains";
import SiteInternetLaMotteServolex from "./pages/seo/SiteInternetLaMotteServolex";
import SiteInternetLeBourgetDuLac from "./pages/seo/SiteInternetLeBourgetDuLac";

const queryClient = new QueryClient();

// Composants dont le rendu dépend du client (localStorage, notifications) et qui
// sont retirés du HTML pré-rendu (cf. scripts/prerender.mjs). On ne les monte
// qu'APRÈS hydratation : ainsi le 1er rendu client == HTML pré-rendu (ils sont
// absents des deux) → aucun mismatch d'hydratation (React #418/#425).
const ClientOnly = ({ children }: { children: React.ReactNode }) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? <>{children}</> : null;
};

const AppInner = () => {
  const location = useLocation();
  const navigationType = useNavigationType();

  // Nouvelle page = haut de page (ex. formulaire → /merci). Pas sur « Retour » (POP) :
  // le navigateur restaure la position. useLayoutEffect passe avant le défilement
  // vers une ancre fait par l'accueil dans son useEffect.
  useLayoutEffect(() => {
    if (navigationType !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname, navigationType]);

  // La maquette de démonstration a son propre habillage ; tout le reste partage le cadre du site.
  // « /page/ » et « /page » sont la même page
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const bare = path === "/maquette-exemple";

  return (
    <>
      <ClientOnly><CookieBanner /></ClientOnly>

      <div className={bare ? undefined : path === "/" ? "sable accueil" : "sable"}>
      {!bare && <SiteHeader />}
      <div className={bare ? undefined : path === "/" ? undefined : "site-page pt-20"}>
      <Routes>
        {/* Routes principales */}
        <Route path="/" element={<Index />} />
        <Route path="/ressources" element={<Ressources />} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
        <Route path="/cgv" element={<CGV />} />

        {/* Routes articles */}
        <Route path="/articles" element={<ArticlesHub />} /> {/* ✅ Hub des 26 articles */}
        <Route path="/articles/:slug" element={<ArticleDetail />} />
        <Route path="/guide-complet-roi-automatisation-artisans" element={<ArticleViral />} />
        <Route path="/merci" element={<Merci />} />

        {/* Maquette de démo prospect — cf. docs/PROMPT-MAQUETTE-LOVABLE.md */}
        <Route path="/maquette-exemple" element={<MaquetteExemple />} />

        {/* Pages SEO locales — non visibles dans le menu */}
        <Route path="/creation-site-vitrine-artisan-chambery" element={<SiteVitrineArtisanChambery />} />
        <Route path="/creation-site-vitrine-plombier" element={<SiteVitrineArtisanPlombier />} />
        <Route path="/creation-site-vitrine-electricien" element={<SiteVitrineElectricien />} />
        <Route path="/creation-site-vitrine-paysagiste" element={<SiteVitrinePaysagiste />} />
        <Route path="/creation-site-internet-aix-les-bains" element={<SiteInternetAixLesBains />} />
        <Route path="/creation-site-internet-la-motte-servolex" element={<SiteInternetLaMotteServolex />} />
        <Route path="/creation-site-internet-le-bourget-du-lac" element={<SiteInternetLeBourgetDuLac />} />
        <Route path="/prix-site-vitrine-2026" element={<PrixSiteVitrine />} />

        {/* Catch-all 404 route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      </div>
      {!bare && <SiteFooter />}
      </div>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ClientOnly>
        <Toaster />
        <Sonner />
      </ClientOnly>
      <BrowserRouter>
        <AppInner />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;