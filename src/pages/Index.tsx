import SEOHead from "@/components/SEOHead";
import emailjs from "@emailjs/browser";
import { useEffect, useState, type ReactNode } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ArrowRight, Check, Plus, Star, Instagram, Facebook, Linkedin } from "lucide-react";
import fluxaLogo from "@/assets/logo-transparent.webp";
import { MethodShowcase } from "@/components/home/MethodShowcase";
import { Reveal } from "@/components/Reveal";
import { ARTICLES } from "@/data/articles";
import { REVIEWS, REVIEW_AVG, REVIEW_COUNT } from "@/data/reviews";
import { cn } from "@/lib/utils";
import "@/styles/sable.css";

// Articles mis en avant sur la home (fort intérêt SEO / questions clients fréquentes).
// Maillage interne : la home (page la plus autoritaire) transmet du jus au blog.
const HOME_ARTICLES = [
  "tendances-site-internet-2027",
  "combien-coute-un-site-vitrine-professionnel-en-2025",
  "seo-local-artisan-comment-apparaitre-dans-google-maps-et-les-recherches-locales",
]
  .map((slug) => ARTICLES.find((a) => a.slug === slug))
  .filter((a): a is (typeof ARTICLES)[number] => Boolean(a));

// Liens vers la fiche Google Business.
// GOOGLE_PROFILE_URL : lien direct vers la fiche (feature ID /g/11nqwt4dbd = identifiant permanent de Fluxa).
// GOOGLE_REVIEW_URL : ouvre directement la fenêtre "Rédiger un avis" (placeid = Place ID officiel de Fluxa).
const GOOGLE_PROFILE_URL = "https://www.google.com/maps/place/Fluxa/@45.5524291,5.5847614,10z/data=!4m10!1m2!2m1!1sfluxa!3m6!1s0x478ba95c0df596d3:0x7d10839b260563b4!8m2!3d45.5582633!4d5.8996624!15sCgVmbHV4YZIBEHdlYnNpdGVfZGVzaWduZXLgAQA!16s%2Fg%2F11nqwt4dbd";
const GOOGLE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJ05b1DVypi0cRtGMFJpuDEH0";

// Avis clients : REVIEWS, REVIEW_AVG et REVIEW_COUNT proviennent de la source
// unique de vérité src/data/reviews.ts (importée ci-dessus). Le MÊME fichier
// alimente le Schema.org Review/AggregateRating de index.html via
// `npm run gen-reviews`. Pour ajouter un avis : éditer reviews.ts puis lancer
// la commande — l'affichage ET les étoiles Google restent synchronisés.

const FAQ_DATA = [
  { q: "Combien coûte un site web ?", a: "Notre formule de base est à 890 € pour un site jusqu'à 5 pages, avec hébergement et domaine inclus la première année. Des options sont disponibles pour personnaliser selon vos besoins." },
  { q: "Combien de temps pour créer mon site ?", a: "Après validation de la maquette, votre site est développé et mis en ligne généralement en 2 à 3 semaines, selon les options choisies et le contenu à intégrer." },
  { q: "Qu'est-ce qui est inclus dans le prix ?", a: "Design responsive, jusqu'à 5 pages, formulaire de contact, SEO de base, hébergement et nom de domaine la première année, 1 round de modifications et le support technique." },
  { q: "L'hébergement et le domaine sont-ils inclus ?", a: "Oui, l'hébergement et le nom de domaine sont inclus la première année. Ensuite, le renouvellement est à prévoir (environ 50 à 80 €/an selon l'hébergeur)." },
  { q: "Puis-je payer en plusieurs fois ?", a: "Oui, paiement en 2 fois sans frais : 50% à la commande, 50% à la livraison. D'autres arrangements sont possibles pour des projets plus importants." },
  { q: "Que se passe-t-il si je ne suis pas satisfait ?", a: "Nous incluons 1 round de modifications et travaillons avec vous jusqu'à validation complète. Notre objectif est votre satisfaction à 100%." },
];

const NAV = [
  { href: "#methode", label: "Méthode" },
  { href: "#pricing", label: "Tarifs" },
  { href: "#pourquoi", label: "Pourquoi nous ?" },
  { href: "#avis", label: "Avis" },
  { href: "#blog", label: "Blog" },
  { href: "#faq", label: "FAQ" },
];

const STATS = [
  { value: "890€", label: "Tout compris" },
  { value: "2 à 3 sem.", label: "Livraison" },
  { value: "100%", label: "Propriété" },
  { value: "48h", label: "Pour votre devis" },
];

const INCLUDED = [
  "Jusqu'à 5 pages (Accueil, Services, À propos, Galerie, Contact)",
  "Design responsive mobile + desktop",
  "Formulaire de contact fonctionnel",
  "SEO de base (balises, métadonnées)",
  "Optimisation vitesse et performance",
  "Hébergement et domaine 1ère année inclus",
  "1 round de modifications inclus",
];

const COMPARISON = [
  { name: "Agence web", price: "3k à 8k€", delay: "2 à 4 mois" },
  { name: "Fluxa", price: "dès 890€", delay: "Livré en 2 à 3 semaines" },
  { name: "Freelance", price: "1k à 4k€", delay: "Délai variable" },
];

const OPTIONS = [
  { label: "Pages supplémentaires", price: "+100€/page", desc: "Blog, Équipe, Actualités, etc." },
  { label: "Galerie photo avancée", price: "+150€", desc: "Lightbox, filtres, mise en page optimisée" },
  { label: "Prise de RDV en ligne", price: "+180€", desc: "Calendrier + notifications email" },
  { label: "Rédaction SEO", price: "+250€", desc: "Textes pro optimisés Google (2 000 mots)" },
  { label: "Multilingue", price: "+250€/langue", desc: "Anglais, espagnol ou autre" },
  { label: "Maintenance mensuelle", price: "59€/mois", desc: "Mises à jour de sécurité, sauvegardes hebdomadaires, support technique prioritaire, modifications de contenu" },
];

const GUARANTEES = [
  { title: "Propriété totale", text: "Le site est à vous. Code source, contenu, domaine : tout vous appartient." },
  { title: "Rapide et performant", text: "Sites optimisés pour la vitesse. Vos visiteurs n'attendent pas, Google non plus." },
  { title: "Code propre", text: "Pas de WordPress ni de constructeur. Du code sur-mesure, maintenable et évolutif." },
  { title: "Support dédié", text: "Un interlocuteur unique, disponible et réactif. Pas de ticket, pas de robot." },
];

const FOOTER_PAGES = [
  { href: "/articles", label: "Blog & conseils" },
  { href: "/creation-site-vitrine-artisan-chambery", label: "Site internet Chambéry" },
  { href: "/creation-site-internet-aix-les-bains", label: "Site internet Aix-les-Bains" },
  { href: "/creation-site-internet-la-motte-servolex", label: "Site internet La Motte-Servolex" },
  { href: "/creation-site-internet-le-bourget-du-lac", label: "Site internet Le Bourget-du-Lac" },
  { href: "/creation-site-vitrine-plombier", label: "Site internet plombier" },
  { href: "/creation-site-vitrine-electricien", label: "Site internet électricien" },
  { href: "/creation-site-vitrine-paysagiste", label: "Site internet paysagiste" },
];

const SOCIALS = [
  { href: "https://www.instagram.com/fluxa.fr", label: "Instagram", Icon: Instagram },
  { href: "https://www.facebook.com/profile.php?id=61592734316392", label: "Facebook", Icon: Facebook },
  { href: "https://www.linkedin.com/company/fluxa-fr/", label: "LinkedIn", Icon: Linkedin },
];

function Stars({ size = 15 }: { size?: number }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label="5 sur 5 étoiles">
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={size} className="fill-amber-400 text-amber-400" />)}
    </span>
  );
}

function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <Reveal className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display mt-5 text-balance text-[clamp(2.5rem,6vw,5.5rem)]">{title}</h2>
      </div>
      {children && <div className="max-w-sm text-[0.95rem] leading-relaxed text-[var(--soft)] lg:col-span-4 lg:justify-self-end">{children}</div>}
    </Reveal>
  );
}

const SECTION = "border-b border-[var(--line)] py-20 sm:py-24 lg:py-28";

const Index = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);

  useEffect(() => {
    const target = sessionStorage.getItem("scrollTo") || window.location.hash.slice(1);
    if (target) {
      sessionStorage.removeItem("scrollTo");
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", "/" + window.location.search);
    }
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const f = new FormData(e.currentTarget);
    setSending(true); setSendError(false);
    try {
      await emailjs.send("service_mxfwifu", "template_co6wxnr", {
        from_name: f.get("name") as string || "",
        from_email: f.get("email") as string || "",
        subject: `Demande de site : ${f.get("need") || ""}`,
        message: f.get("message") as string || "(aucun message)",
      }, "RZoXBavBZ_H8G_AYk");
      navigate("/merci");
    } catch {
      setSendError(true);
      setSending(false);
    }
  };

  return (
    <div className="sable min-h-screen">
      <SEOHead />

      {/* EN-TÊTE */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[var(--paper)]">
        <div className="shell flex h-20 items-center justify-between gap-6">
          <a href="/" className="flex h-20 items-center overflow-hidden">
            <img src={fluxaLogo} alt="Fluxa" className="-ml-7 h-[150px] w-auto max-w-none" />
          </a>
          <nav aria-label="Navigation principale" className="hidden items-center gap-8 lg:flex">
            {NAV.map((item) => <a key={item.href} href={item.href} className="text-[0.95rem] text-[var(--soft)] transition-colors hover:text-[var(--ink)]">{item.label}</a>)}
          </nav>
          <a href="#contact-form" className="btn btn-solid !hidden lg:!inline-flex">Nous contacter <ArrowRight size={15} /></a>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <button aria-label="Menu" className="grid size-11 place-items-center border border-[var(--line)] lg:hidden"><Menu size={20} /></button>
            </SheetTrigger>
            <SheetContent side="right" aria-describedby={undefined} className="sable w-[88vw] max-w-sm border-[var(--line)] bg-[var(--paper)]">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav className="mt-12 flex flex-col">
                {NAV.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="display border-b border-[var(--line)] py-4 text-3xl">{item.label}</a>)}
                <a href="#contact-form" onClick={() => setMenuOpen(false)} className="btn btn-solid mt-8">Nous contacter <ArrowRight size={15} /></a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-[var(--line)] pt-20">
          <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[34%] border-l border-[var(--line)] lg:block" />
          <div aria-hidden="true" className="absolute -right-24 top-28 size-64 rounded-full border border-[var(--line)] lg:right-[3%] lg:top-[19%] lg:size-[28vw] lg:max-h-[30rem] lg:max-w-[30rem]" />
          <div aria-hidden="true" className="blue-orb absolute -right-16 top-36 size-48 rounded-full lg:right-[6%] lg:top-[24%] lg:size-[22vw] lg:max-h-[24rem] lg:max-w-[24rem]" />
          <div className="shell relative flex min-h-[calc(100svh-5rem)] flex-col justify-between pb-8 pt-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-5">
              <p className="eyebrow">Agence web · Artisans &amp; indépendants</p>
              <p className="hidden text-xs text-[var(--soft)] sm:block">Cognin, Savoie</p>
            </div>
            <h1 className="display pb-12 pt-44 text-[11vw] lg:py-14 lg:text-[clamp(5rem,8.8vw,9rem)]">
              <span className="rise"><span>Votre site </span></span>
              <span className="rise"><span className="text-[var(--accent)]">professionnel, </span></span>
              <span className="rise"><span>livré clé en main.</span></span>
            </h1>
            <div className="grid gap-8 border-t border-[var(--line)] pt-7 lg:grid-cols-12 lg:items-end">
              <p className="max-w-lg text-base leading-relaxed text-[var(--soft)] lg:col-span-5">
                Artisan, indépendant ou petite structure. Fluxa conçoit votre site rapide, soigné et bien référencé. Vous restez concentré sur votre métier.
              </p>
              <a href="#avis" className="flex items-center gap-3 text-sm lg:col-span-2"><Stars /> <span><b>{REVIEW_AVG.toFixed(1).replace(".", ",")}</b> sur Google</span></a>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
                <a href="#contact-form" className="btn btn-solid whitespace-nowrap">Demander un devis gratuit <ArrowRight size={15} /></a>
                <a href="#pricing" className="btn btn-line whitespace-nowrap bg-[var(--paper)]">Voir les tarifs</a>
              </div>
            </div>
          </div>
        </section>

        {/* CHIFFRES */}
        <dl className="grid grid-cols-2 border-b border-[var(--line)] lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <div key={stat.label} className={cn("flex flex-col-reverse justify-end gap-3 border-[var(--line)] p-5 sm:p-8 lg:p-10", i % 2 === 1 && "border-l", i >= 2 && "border-t lg:border-t-0", i === 2 && "lg:border-l")}>
              <dt className="text-sm text-[var(--soft)]">{stat.label}</dt>
              <dd className="display whitespace-nowrap text-[clamp(1.8rem,4vw,3.8rem)]">{stat.value}</dd>
            </div>
          ))}
        </dl>

        {/* MÉTHODE */}
        <section id="methode" className={SECTION}>
          <div className="shell">
            <SectionHeading eyebrow="Notre méthode" title="Simple, rapide, efficace">De votre premier message à la mise en ligne, en 4 étapes claires.</SectionHeading>
            <MethodShowcase />
          </div>
        </section>

        {/* TARIFS */}
        <section id="pricing" className={cn("sable-light", SECTION)}>
          <div className="shell">
            <SectionHeading eyebrow="Tarifs" title="Transparents, tout compris">Un site soigné, livré rapidement, à partir de <b className="text-[var(--ink)]">890€</b> tout compris.</SectionHeading>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
              <Reveal className="lg:col-span-6">
                <div className="bg-[#151515] p-6 text-[#f3f2ef] sm:p-10">
                  <h3 className="text-sm font-semibold">Formule Site Web</h3>
                  <p className="mt-6 flex flex-wrap items-baseline gap-x-4"><span className="display text-[clamp(4.5rem,10vw,8.5rem)]">890€</span><span>tout compris</span></p>
                  <p className="mt-2 text-sm text-[#a9aaad]">Hébergement + domaine offerts la 1ère année</p>
                  <ul className="my-8 border-t border-white/15">
                    {INCLUDED.map((item) => <li key={item} className="flex gap-3 border-b border-white/15 py-3 text-[0.95rem]"><Check size={17} className="mt-1 shrink-0 text-[#5b9bff]" />{item}</li>)}
                  </ul>
                  <a href="#contact-form" className="btn btn-solid w-full">Démarrer mon projet <ArrowRight size={15} /></a>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-6">
                <h3 className="display text-3xl">Options à la carte</h3>
                <p className="mt-2 text-sm text-[var(--soft)]">Toutes les options sont cumulables.</p>
                <ul className="mt-6 border-t border-[var(--line)]">
                  {OPTIONS.map((opt) => (
                    <li key={opt.label} className="grid grid-cols-[1fr_auto] gap-x-5 border-b border-[var(--line)] py-4">
                      <span className="font-semibold">{opt.label}</span><span className="font-semibold text-[var(--accent)]">{opt.price}</span>
                      <span className="mt-1 text-sm text-[var(--soft)]">{opt.desc}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal className="mt-14">
              <ul className="grid border-y border-[var(--line)] sm:grid-cols-3">
                {COMPARISON.map((c, i) => (
                  <li key={c.name} className={cn("grid grid-cols-2 items-baseline border-[var(--line)] py-5 sm:block sm:px-6 sm:py-7", i > 0 && "border-t sm:border-l sm:border-t-0", c.name !== "Fluxa" && "text-[var(--soft)]")}>
                    <span className="text-sm font-semibold">{c.name}</span>
                    <span className={cn("display block text-2xl sm:mt-4 sm:text-4xl", c.name === "Fluxa" && "text-[var(--accent)]")}>{c.price}</span>
                    <span className="col-start-2 mt-1 block text-sm sm:mt-2">{c.delay}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-[var(--soft)]">Paiement en 2 fois sans frais · Propriété totale du site · Support inclus</p>
            </Reveal>
          </div>
        </section>

        {/* POURQUOI FLUXA */}
        <section id="pourquoi" className={SECTION}>
          <div className="shell">
            <SectionHeading eyebrow="Nos garanties" title="Pourquoi choisir Fluxa">Ce qui nous différencie des autres agences et freelances.</SectionHeading>
            <Reveal>
              <ul className="border-t border-[var(--line)]">
                {GUARANTEES.map((g) => (
                  <li key={g.title} className="grid gap-3 border-b border-[var(--line)] py-7 lg:grid-cols-12 lg:items-baseline">
                    <h3 className="display text-[clamp(1.7rem,3vw,2.6rem)] lg:col-span-6">{g.title}</h3>
                    <p className="max-w-xl leading-relaxed text-[var(--soft)] lg:col-span-6">{g.text}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* AVIS */}
        <section id="avis" className={cn("bg-[var(--surface)]", SECTION)}>
          <div className="shell">
            <SectionHeading eyebrow="Avis clients" title="Ils nous font confiance">
              <span className="flex items-center gap-3"><b className="display text-5xl text-[var(--ink)]">{REVIEW_AVG.toFixed(1).replace(".", ",")}</b><span><Stars /><br />{REVIEW_COUNT} avis sur Google</span></span>
            </SectionHeading>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              {REVIEWS.map((review, i) => (
                <Reveal key={review.name} delay={i * 0.1} className={i % 2 === 0 ? "lg:col-span-7" : "lg:col-span-5"}>
                  <figure className="border-t border-[var(--line)] pt-6">
                    <Stars />
                    <blockquote className="mt-5 whitespace-pre-line text-lg leading-relaxed sm:text-xl">« {review.text} »</blockquote>
                    <figcaption className="mt-6 text-sm"><b>{review.name}</b><span className="text-[var(--soft)]"> · {review.date}</span></figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
            <div className="mt-12 flex flex-col gap-3 sm:flex-row">
              <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-line">Voir nos avis sur Google</a>
              <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="btn btn-line">Laisser un avis <ArrowRight size={15} /></a>
            </div>
          </div>
        </section>

        {/* BLOG */}
        <section id="blog" className={SECTION}>
          <div className="shell">
            <SectionHeading eyebrow="Conseils & ressources" title="Nos derniers articles">
              <p>Guides pratiques pour artisans et TPE : prix, référencement, présence en ligne.</p>
              <Link to="/articles" className="mt-4 inline-flex items-center gap-2 font-semibold text-[var(--ink)] underline underline-offset-4">Voir tous les articles <ArrowRight size={15} /></Link>
            </SectionHeading>
            <Reveal>
              <div className="border-t border-[var(--line)]">
                {HOME_ARTICLES.map((article) => (
                  <Link key={article.slug} to={`/articles/${article.slug}`} className="group grid gap-3 border-b border-[var(--line)] py-7 lg:grid-cols-12 lg:gap-8">
                    <span className="text-sm text-[var(--soft)] lg:col-span-2">{article.categoryName}<br />{article.readingTime} min</span>
                    <h3 className="display text-[clamp(1.5rem,2.4vw,2.2rem)] !leading-[1.1] transition-colors group-hover:text-[var(--accent)] lg:col-span-6">{article.title}</h3>
                    <p className="line-clamp-3 text-[0.95rem] leading-relaxed text-[var(--soft)] lg:col-span-4">{article.excerpt}</p>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className={SECTION}>
          <div className="shell grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">FAQ</p>
              <h2 className="display mt-5 text-[clamp(2.5rem,5vw,4.5rem)]">Questions fréquentes</h2>
            </Reveal>
            <div className="border-t border-[var(--line)] lg:col-span-7">
              {FAQ_DATA.map((item) => (
                <details key={item.q} className="border-b border-[var(--line)]">
                  <summary className="flex items-center justify-between gap-5 py-5 text-lg font-medium">{item.q}<Plus size={20} aria-hidden="true" className="shrink-0 text-[var(--accent)] transition-transform" /></summary>
                  <p className="max-w-2xl pb-6 leading-relaxed text-[var(--soft)]">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
          <div aria-hidden="true" className="blue-orb absolute -bottom-28 -left-20 hidden size-72 rounded-full lg:block" />
          <div className="shell relative grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <p className="eyebrow">Contact</p>
              <h2 className="display mt-5 text-[clamp(2.8rem,7vw,6.5rem)]">Créons votre site web</h2>
              <p className="mt-6 max-w-md leading-relaxed text-[var(--soft)]">Parlez-nous de votre projet et recevez un devis personnalisé sous 48h, sans engagement.</p>
              <p className="mt-6 leading-loose"><a href="mailto:fluxa.contact@gmail.com" className="underline underline-offset-4">fluxa.contact@gmail.com</a><br />Cognin, Savoie · France entière</p>
            </Reveal>
            <div id="contact-form" className="border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-10 lg:col-span-6">
              <form onSubmit={onSubmit} className="flex flex-col gap-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="text-sm font-medium">Nom<input name="name" type="text" required autoComplete="name" placeholder="Jean Dupont" className="field" /></label>
                  <label className="text-sm font-medium">Email<input name="email" type="email" required autoComplete="email" placeholder="jean@exemple.fr" className="field" /></label>
                </div>
                <label className="text-sm font-medium">Type de site souhaité
                  <select name="need" required defaultValue="" className="field cursor-pointer">
                    <option value="" disabled>Sélectionner</option>
                    <option>Site web simple (890€)</option>
                    <option>Site avec galerie photo</option>
                    <option>Site avec prise de RDV</option>
                    <option>Refonte de site existant</option>
                    <option>Autre / Je ne sais pas encore</option>
                  </select>
                </label>
                <label className="text-sm font-medium">Votre message
                  <textarea name="message" rows={4} placeholder="Décrivez votre projet : votre activité, vos besoins, vos attentes…" className="field resize-none" />
                </label>
                {/* Consentement RGPD */}
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[var(--soft)]">
                  <input type="checkbox" name="consent" required className="mt-1 size-4 shrink-0 accent-[#2563eb]" />
                  <span>J'accepte que mes données soient utilisées pour traiter ma demande, conformément à la <a href="/politique-confidentialite" className="text-[var(--ink)] underline">politique de confidentialité</a>.</span>
                </label>
                {sendError && <p role="alert" className="text-sm text-red-400">Erreur d'envoi. Réessayez ou écrivez-nous directement.</p>}
                <button type="submit" disabled={sending} className="btn btn-solid w-full disabled:cursor-not-allowed disabled:opacity-70">{sending ? "Envoi en cours…" : "Envoyer ma demande"} <ArrowRight size={15} /></button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* PIED DE PAGE */}
      <footer className="relative border-t border-[var(--line)] bg-[var(--paper)]">
        <div className="shell pb-8 pt-14">
          <div className="grid grid-cols-2 gap-10 text-sm lg:grid-cols-12">
            <div className="col-span-2 lg:col-span-5">
              <p className="display text-6xl">Fluxa</p>
              <p className="mt-5 max-w-xs leading-relaxed text-[var(--soft)]">Agence web spécialisée dans la création de sites professionnels pour artisans, TPE et indépendants.</p>
            </div>
            <nav aria-label="Pied de page" className="lg:col-span-2">
              <h3 className="mb-4 font-semibold">Navigation</h3>
              {[...NAV.filter((n) => n.href !== "#blog"), { href: "#contact", label: "Contact" }].map((l) => <a key={l.href} href={l.href} className="block py-1.5 text-[var(--soft)] hover:text-[var(--ink)]">{l.label}</a>)}
            </nav>
            <div className="lg:col-span-3">
              <h3 className="mb-4 font-semibold">Ressources</h3>
              {FOOTER_PAGES.map((l) => <a key={l.href} href={l.href} className="block py-1.5 text-[var(--soft)] hover:text-[var(--ink)]">{l.label}</a>)}
            </div>
            <div className="col-span-2">
              <h3 className="mb-4 font-semibold">Suivez-nous</h3>
              <div className="flex gap-2">
                {SOCIALS.map(({ href, label, Icon }) => <a key={href} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center border border-[var(--line)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"><Icon size={17} /></a>)}
              </div>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-[var(--line)] pt-6 text-xs text-[var(--soft)]">
            <p>© 2026 Fluxa. Tous droits réservés.</p>
            <p className="flex gap-5"><a href="/mentions-legales">Mentions légales</a><a href="/politique-confidentialite">Confidentialité</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
