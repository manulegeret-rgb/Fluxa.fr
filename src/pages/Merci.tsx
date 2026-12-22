import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import PageSEO from "@/components/PageSEO";

const Merci = () => {
  const sent = useRef(false);

  // GA4 ne tire pas de page_view sur changement de route SPA : on l'envoie à la main.
  // Le ref garde contre le double-rendu (StrictMode) → une seule conversion comptée.
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    gtag?.("event", "page_view", {
      page_location: window.location.href,
      page_path: "/merci",
    });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-6 text-center">
      <PageSEO
        title="Merci, votre demande est bien envoyée · Fluxa"
        description="Votre demande a bien été reçue. Je vous réponds sous 48 h à l'adresse indiquée."
        canonicalPath="/merci"
        noindex
      />
      <div className="max-w-md space-y-6">
        <div className="text-5xl">✅</div>
        <h1 className="text-3xl font-bold">Merci, votre demande est bien envoyée</h1>
        <p className="text-muted-foreground text-lg">
          Je vous réponds sous 48 h à l'adresse indiquée.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-2xl px-6 py-3 text-base font-medium bg-primary text-primary-foreground hover:opacity-90 transition"
        >
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
};

export default Merci;
