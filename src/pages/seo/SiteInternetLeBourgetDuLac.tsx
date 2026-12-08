import { useEffect } from "react";
import RelatedArticles from "@/components/RelatedArticles";
import { CheckCircle2, Zap, Shield, Clock, MapPin, ArrowRight } from "lucide-react";
import SeoFaq from "@/components/SeoFaq";
import SeoFooter from "@/components/SeoFooter";
import { applySeoHead } from "@/lib/seoHead";
import { cityFaq } from "@/data/seoFaq";

export default function SiteInternetLeBourgetDuLac() {
  useEffect(() => {
    const cleanupHead = applySeoHead({
      title: "Création site internet Le Bourget-du-Lac dès 890€ | Fluxa",
      description: "Création de site internet au Bourget-du-Lac pour artisans, commerçants, restaurateurs et indépendants. SEO local, hébergement inclus, dès 890€ tout compris.",
      canonicalPath: "/creation-site-internet-le-bourget-du-lac",
      breadcrumb: [
        { name: "Accueil", url: "/" },
        { name: "Création site internet Le Bourget-du-Lac", url: "/creation-site-internet-le-bourget-du-lac" },
      ],
    });

    const ld = { "@context": "https://schema.org", "@type": "Service", "name": "Création site internet Le Bourget-du-Lac", "provider": { "@type": "LocalBusiness", "name": "Fluxa", "url": "https://fluxa.fr" }, "areaServed": [
      { "@type": "City", "name": "Le Bourget-du-Lac" },
      { "@type": "City", "name": "Bourdeau" },
      { "@type": "City", "name": "La Chapelle-du-Mont-du-Chat" },
      { "@type": "City", "name": "Viviers-du-Lac" },
      { "@type": "City", "name": "Aix-les-Bains" },
      { "@type": "City", "name": "La Motte-Servolex" },
      { "@type": "City", "name": "Chambéry" },
      { "@type": "AdministrativeArea", "name": "Savoie" }
    ], "description": "Création de sites internet professionnels pour artisans, commerçants, restaurateurs et indépendants au Bourget-du-Lac et autour du lac du Bourget.", "offers": { "@type": "Offer", "price": "890", "priceCurrency": "EUR" } };
    const s = document.createElement("script"); s.type = "application/ld+json"; s.setAttribute("data-seo-page", "true"); s.text = JSON.stringify(ld); document.head.appendChild(s);
    return () => { cleanupHead(); document.querySelectorAll('script[data-seo-page]').forEach(e => e.remove()); };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-[hsl(217_40%_6%)] to-background">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full mb-6">
            <MapPin className="w-3.5 h-3.5" /> Le Bourget-du-Lac · Lac du Bourget · Savoie
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Création de site internet<br className="hidden md:block" />
            <span className="bg-gradient-to-r from-primary to-[hsl(217,77%,39%)] bg-clip-text text-transparent"> au Bourget-du-Lac</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Artisan, commerçant, restaurateur, hébergeur ou indépendant au Bourget-du-Lac ? Fluxa crée votre site internet professionnel en 2 à 3 semaines, clé en main, dès 890€ tout compris. Basés à Cognin, à 15 minutes.
          </p>
          <a href="/#contact-form" className="group inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-base font-semibold bg-primary text-primary-foreground hover:opacity-90 transition">
            Demander un devis gratuit
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          <p className="mt-3 text-xs text-muted-foreground">Réponse sous 48h · Sans engagement</p>
        </div>
      </section>

      {/* Contexte local */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-bold mb-4">Un site internet pour les pros du Bourget-du-Lac</h2>
          <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
            Le Bourget-du-Lac vit au rythme du plus grand lac naturel de France. L'été, la commune change de dimension : la plage, le port, les restaurants et les hébergements voient affluer des milliers de visiteurs. Pour un restaurateur, un loueur de bateaux, un commerçant ou un hébergeur, cette saison se joue en grande partie sur mobile — des recherches « restaurant près de moi », « location paddle lac du Bourget », « où dormir au Bourget-du-Lac » tapées sur un téléphone, au bord de l'eau. Sans site bien référencé, vous passez à côté de cette clientèle de passage prête à réserver dans la minute.
          </p>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            La commune accueille aussi <strong className="text-foreground">Savoie Technolac</strong>, l'un des plus grands technopôles de la région, avec son campus universitaire, ses laboratoires et ses centaines d'entreprises. Un indépendant, un consultant ou un prestataire qui gravite autour de cet écosystème a tout intérêt à soigner sa présence en ligne pour être crédible auprès de ces interlocuteurs exigeants. Enfin, les artisans du bâtiment installés au Bourget-du-Lac interviennent dans tout le bassin aixois et chambérien : un site clair, avec zone d'intervention et réalisations, les aide à capter des chantiers bien au-delà de la commune.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "Capter les recherches « près de moi » des touristes l'été",
              "Crédibilité face aux entreprises de Savoie Technolac",
              "Réservation ou devis en ligne 24h/24",
              "Visible dans tout le bassin aixois et chambérien",
            ].map((text, i) => (
              <div key={i} className="flex items-start gap-3 rounded-xl border border-border/60 bg-card/40 p-4">
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span className="text-sm text-muted-foreground">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ce qu'on fait */}
      <section className="py-16 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-bold mb-4">Comment nous créons votre site</h2>
          <p className="text-muted-foreground mb-10 leading-relaxed">
            Fluxa est basée à Cognin, à un quart d'heure du Bourget-du-Lac. On connaît le territoire, le lac et sa saisonnalité, et on conçoit des sites pensés pour votre métier et votre clientèle locale — pas des modèles standardisés.
          </p>
          <div className="space-y-4">
            {[
              { num: "1", title: "Échange & maquette", text: "On part de votre activité, de votre clientèle au Bourget-du-Lac et de votre zone. On crée une maquette que vous validez avant tout développement." },
              { num: "2", title: "Développement responsive", text: "Un site rapide, parfait sur mobile — l'écran des visiteurs au bord du lac — avec formulaire de contact, galerie, réservation ou prise de rendez-vous si besoin." },
              { num: "3", title: "SEO local lac du Bourget", text: "On optimise votre site pour les recherches locales : votre métier, Le Bourget-du-Lac et les communes autour (Aix-les-Bains, Viviers-du-Lac, Bourdeau)." },
              { num: "4", title: "Mise en ligne clé en main", text: "Hébergement, domaine, certificat SSL : on gère tout. Votre site est en ligne en 2 à 3 semaines, prêt pour la saison." },
            ].map((step, i) => (
              <div key={i} className="flex gap-4 rounded-2xl border border-border/60 bg-card/40 p-5">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shrink-0">{step.num}</div>
                <div>
                  <h3 className="font-semibold mb-1">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tarif */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-bold mb-4">Combien coûte un site internet au Bourget-du-Lac ?</h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Notre formule est à <strong className="text-foreground">890€ tout compris</strong> : design responsive, jusqu'à 5 pages, formulaire de contact, optimisation SEO local, hébergement et nom de domaine inclus la première année. Paiement en 2 fois sans frais.
          </p>
          <div className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-3xl font-bold text-primary">890€</p>
                <p className="text-sm text-muted-foreground mt-1">Site 5 pages · hébergement + domaine inclus 1ère année</p>
              </div>
              <ul className="text-sm text-muted-foreground space-y-1.5">
                {["Design responsive mobile + desktop", "SEO local Le Bourget-du-Lac", "Formulaire de contact", "1 round de modifications", "Livraison 2-3 semaines"].map((f, i) => (
                  <li key={i} className="flex items-center gap-2"><span className="text-primary">✓</span> {f}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Shield className="w-4 h-4 text-emerald-400" />
            Satisfaction garantie · Propriété totale du code · Support inclus
          </div>
        </div>
      </section>

      {/* Zone géo */}
      <section className="py-12 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-2xl font-bold mb-4">Le Bourget-du-Lac et tout le bassin du lac</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Depuis Cognin, nous intervenons pour les professionnels du Bourget-du-Lac et des communes voisines. Au bord du lac, sur Savoie Technolac ou dans les hauteurs, votre site est optimisé pour votre secteur.
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              { v: "Le Bourget-du-Lac" },
              { v: "Bourdeau" },
              { v: "La Chapelle-du-Mont-du-Chat" },
              { v: "Viviers-du-Lac" },
              { v: "Aix-les-Bains", href: "/creation-site-internet-aix-les-bains" },
              { v: "La Motte-Servolex", href: "/creation-site-internet-la-motte-servolex" },
              { v: "Chambéry", href: "/creation-site-vitrine-artisan-chambery" },
              { v: "Savoie Technolac" },
            ].map(({ v, href }) =>
              href ? (
                <a key={v} href={href} className="text-xs font-medium px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 transition-colors">{v}</a>
              ) : (
                <span key={v} className="text-xs font-medium px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary">{v}</span>
              )
            )}
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            Spécialisé par métier :{" "}
            <a href="/creation-site-vitrine-plombier" className="text-primary hover:underline">site internet plombier</a>,{" "}
            <a href="/creation-site-vitrine-electricien" className="text-primary hover:underline">électricien</a>,{" "}
            <a href="/creation-site-vitrine-paysagiste" className="text-primary hover:underline">paysagiste</a>.
          </p>
        </div>
      </section>

      <SeoFaq items={cityFaq("Le Bourget-du-Lac")} />

      <RelatedArticles
        slugs={[
          "seo-local-artisan-comment-apparaitre-dans-google-maps-et-les-recherches-locales",
          "comment-obtenir-des-avis-google-pour-son-activite-artisanale",
          "combien-coute-un-site-vitrine-professionnel-en-2025",
        ]}
      />

      {/* CTA final */}
      <section className="py-20 bg-gradient-to-b from-background to-[hsl(217_40%_6%)]">
        <div className="container mx-auto px-6 max-w-2xl text-center">
          <h2 className="text-3xl font-bold mb-4">Prêt à être visible au Bourget-du-Lac ?</h2>
          <p className="text-muted-foreground mb-8">Contactez-nous pour un devis gratuit et personnalisé. Réponse sous 48h, sans engagement.</p>
          <a href="/#contact-form" className="group inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-base font-semibold bg-primary text-primary-foreground hover:opacity-90 transition">
            Demander mon devis gratuit
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Livraison 2-3 semaines</span>
            <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5" /> Devis gratuit sous 48h</span>
            <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5" /> Sans engagement</span>
          </div>
        </div>
      </section>

      <SeoFooter />
    </div>
  );
}
