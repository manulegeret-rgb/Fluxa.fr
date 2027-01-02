import { nbsp } from "@/lib/utils";
import SEOHead from "@/components/SEOHead";
import emailjs from "@emailjs/browser";
import { useEffect, useState, type CSSProperties } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowUpRight, Check, Plus, Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ARTICLES } from "@/data/articles";
import { REVIEWS, REVIEW_AVG, REVIEW_COUNT } from "@/data/reviews";
import { cn } from "@/lib/utils";
import paysagiste from "@/assets/exemples/paysagiste.webp";
import plombier from "@/assets/exemples/plombier.webp";
import menuisier from "@/assets/exemples/menuisier.webp";
import electricien from "@/assets/exemples/electricien.webp";
import architecte from "@/assets/exemples/architecte.webp";
import hfpMotorsport from "@/assets/realisations/hfp-motorsport.webp";
import posturePulse from "@/assets/realisations/posturepulse.webp";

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

const EXEMPLES = [
  { src: menuisier, alt: "Exemple de site pour un menuisier" },
  { src: plombier, alt: "Exemple de site pour un plombier" },
  { src: architecte, alt: "Exemple de site pour une architecte d'intérieur" },
  { src: electricien, alt: "Exemple de site pour un électricien" },
  { src: paysagiste, alt: "Exemple de site pour un paysagiste" },
];

// Sites réels, en ligne. Un projet maison doit rester présenté comme tel (pas comme un client).
const REALISATIONS = [
  {
    src: hfpMotorsport,
    alt: "Page d'accueil du site HFP Motorsport",
    url: "https://hfp-motorsport.fr/",
    badge: "Site vitrine · Cliente",
    title: "HFP Motorsport",
    text: "Le site de Hanaë, mécanicienne et tyrewoman en sport mécanique : services, galerie photos, interviews et contact direct.",
    quote: "À l'écoute des demandes, réalisation rapide et efficace",
    author: "Hanaë, avis Google",
  },
  {
    src: posturePulse,
    alt: "Page d'accueil de la boutique en ligne PosturePulse",
    url: "https://posturepulse.fr/",
    badge: "Boutique en ligne · Projet maison",
    title: "PosturePulse",
    text: "Notre propre marque, conçue et développée par Fluxa : boutique complète, panier, paiement par carte et PayPal, offres groupées.",
  },
];

const STEPS = [
  { title: "On se parle", text: "Votre activité, vos besoins, vos objectifs. C'est gratuit et sans engagement." },
  { title: "Vous voyez la maquette", text: "Vous découvrez votre futur site en image. On ajuste ensemble, puis vous validez." },
  { title: "On le construit", text: "Votre site est développé, rapide, adapté au mobile et préparé pour Google." },
  { title: "Il est en ligne", text: "Nom de domaine et hébergement sont configurés. Vous n'avez rien à installer." },
];

const INCLUDED = [
  "Jusqu'à 5 pages (Accueil, Services, À propos, Galerie, Contact)",
  "Adapté au mobile, à la tablette et à l'ordinateur",
  "Formulaire de contact",
  "Référencement Google de base",
  "Chargement rapide",
  "Hébergement et nom de domaine la première année",
  "Une série de modifications",
];

const COMPARISON = [
  { name: "Agence web", price: "3 000 à 8 000 €", delay: "2 à 4 mois" },
  { name: "Fluxa", price: "dès 890 €", delay: "Livré en 2 à 3 semaines" },
  { name: "Freelance", price: "1 000 à 4 000 €", delay: "Délai variable" },
];

const OPTIONS = [
  { label: "Pages supplémentaires", price: "+100 € par page", desc: "Blog, Équipe, Actualités, etc." },
  { label: "Galerie photo avancée", price: "+150 €", desc: "Lightbox, filtres, mise en page optimisée" },
  { label: "Prise de RDV en ligne", price: "+180 €", desc: "Calendrier + notifications email" },
  { label: "Rédaction SEO", price: "+250 €", desc: "Textes pro optimisés Google (2 000 mots)" },
  { label: "Multilingue", price: "+250 € par langue", desc: "Anglais, espagnol ou autre" },
  { label: "Maintenance mensuelle", price: "59 € par mois", desc: "Mises à jour de sécurité, sauvegardes hebdomadaires, support technique prioritaire, modifications de contenu" },
];

const GUARANTEES = [
  { title: "Propriété totale", text: "Le site est à vous. Code source, contenu, domaine : tout vous appartient." },
  { title: "Rapide et performant", text: "Sites optimisés pour la vitesse. Vos visiteurs n'attendent pas, Google non plus." },
  { title: "Code propre", text: "Pas de WordPress ni de constructeur. Du code sur-mesure, maintenable et évolutif." },
  { title: "Support dédié", text: "Un interlocuteur unique, disponible et réactif. Pas de ticket, pas de robot." },
];

function Stars({ size = 15 }: { size?: number }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label="5 sur 5 étoiles">
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={size} className="fill-amber-400 text-amber-400" />)}
    </span>
  );
}

const H2 = "display text-balance text-[clamp(2.1rem,4.6vw,3.75rem)]";

const Index = () => {
  const navigate = useNavigate();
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
    <>
      <SEOHead />

      <main>
        {/* ACCROCHE */}
        <section className="overflow-hidden pt-32 text-center sm:pt-36">
          <div className="shell">
            <a href="#avis" className="inline-flex items-center gap-2 text-[0.95rem]"><Stars /> <span><b>{REVIEW_AVG.toFixed(1).replace(".", ",")}</b> sur Google</span></a>
            <h1 className="display mx-auto mt-6 max-w-[15ch] text-balance text-[clamp(2.6rem,6.2vw,4.9rem)] lg:max-w-none">
              Votre site professionnel, <br className="hidden lg:block" />livré <span className="text-[var(--vif)]">clé en main</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--soft)]">
              Pour les artisans, les indépendants et les petites entreprises. Gardez votre temps pour vos clients, Fluxa s'occupe du reste.
            </p>
            <div className="mx-auto mt-8 flex max-w-xs flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
              <a href="#contact-form" className="btn btn-solid">Demander un devis gratuit</a>
              <a href="#pricing" className="btn btn-line">Voir les tarifs</a>
            </div>
            <p className="main mt-5 -rotate-2 text-2xl text-[var(--accent)]">réponse sous 48 h, sans engagement</p>
          </div>
          <ul className="eventail" aria-label="Exemples de sites par métier">
            {EXEMPLES.map((e, i) => (
              <li key={e.src} style={{ "--i": i - 2 } as CSSProperties}><img src={e.src} alt={e.alt} width={720} height={960} /></li>
            ))}
          </ul>
        </section>

        {/* EN BREF */}
        <section className="relative z-[1] bg-[var(--surface)] py-20 sm:py-28">
          <div className="shell">
            <p className="mb-10 text-sm text-[var(--soft)]">Ci-dessus : exemples de démonstration, entreprises fictives.</p>
            <p className="display max-w-[24ch] text-[clamp(1.75rem,4.4vw,3.6rem)] !leading-[1.16] text-[#8794ad] sm:max-w-[30ch]">
              Un site clair, rapide et prêt pour Google. <span className="text-[var(--ink)]">890&nbsp;€ tout compris,</span> en ligne en <span className="text-[var(--ink)]">2 à 3 semaines,</span> et <span className="text-[var(--ink)]">il est à vous.</span>
            </p>
          </div>
        </section>

        {/* MÉTHODE */}
        <section id="methode" className="py-20 sm:py-28">
          <div className="shell">
            <h2 className={cn(H2, "max-w-[16ch]")}>De votre premier message à la mise en ligne</h2>
            <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3.5rem_1fr] border-t-2 border-[var(--vif)] pt-6 sm:block">
                  <span aria-hidden="true" className="display row-span-2 text-5xl text-[var(--vif)] sm:text-6xl">{i + 1}</span>
                  <h3 className="text-xl font-semibold sm:mt-6">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-[var(--soft)]">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* TARIFS */}
        <section id="pricing" className="nuit !bg-[#0040b0] py-20 [--soft:#d3e2ff] sm:py-28">
          <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className={H2}>Un prix clair, annoncé d'avance</h2>
              <p className="display mt-10 whitespace-nowrap text-[clamp(5.5rem,14vw,11rem)] !leading-[0.9]">890&nbsp;€</p>
              <p className="mt-6 max-w-sm text-lg leading-relaxed text-[var(--soft)]">Tout compris, payable en 2 fois sans frais. Hébergement et domaine offerts la première année.</p>
              <a href="#contact-form" className="btn btn-solid mt-8 w-full sm:w-auto">Démarrer mon projet</a>
            </div>
            <ul className="self-end border-t border-white/25">
              {INCLUDED.map((item) => <li key={item} className="flex gap-3 border-b border-white/25 py-4 text-lg"><Check size={20} aria-hidden="true" className="mt-1 shrink-0" />{item}</li>)}
            </ul>
          </div>
        </section>

        {/* OPTIONS ET COMPARAISON */}
        <section className="bg-[var(--surface)] py-20 sm:py-24">
          <div className="shell grid gap-14 lg:grid-cols-[3fr_2fr] lg:gap-20">
            <div>
              <h3 className="display text-3xl">Et si vous voulez plus</h3>
              <ul className="mt-6">
                {OPTIONS.map((opt) => (
                  <li key={opt.label} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-[var(--line)] py-4">
                    <span className="text-lg font-semibold">{opt.label}</span><span className="font-semibold text-[var(--accent)]">{opt.price}</span>
                    <span className="mt-1 w-full max-w-lg text-[var(--soft)]">{opt.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="display text-3xl">Pour comparer</h3>
              <ul className="mt-6 space-y-3">
                {COMPARISON.map((c) => (
                  <li key={c.name} className={cn("rounded-2xl p-5", c.name === "Fluxa" ? "bg-[#0e1a33] text-white" : "bg-[var(--paper)]")}>
                    <span className="block">{c.name}</span>
                    <span className="display mt-2 block text-2xl sm:text-3xl">{c.price}</span>
                    <span className="mt-1 block opacity-80">{c.delay}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* QUI EST DERRIÈRE */}
        <section id="pourquoi" className="py-20 sm:py-28">
          <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className={H2}>Derrière Fluxa, il&nbsp;y&nbsp;a Emmanuel</h2>
              <p className="mt-7 max-w-md text-lg leading-relaxed text-[var(--soft)]">
                « Je crée vos sites depuis Cognin, en Savoie. Quand vous écrivez, c'est moi qui vous réponds. Et une fois votre site en ligne, c'est encore moi. »
              </p>
              <p className="main mt-6 -rotate-3 text-5xl text-[var(--accent)]">Emmanuel</p>
            </div>
            <dl>
              {GUARANTEES.map((g) => (
                <div key={g.title} className="border-t border-[var(--line)] py-6">
                  <dt className="text-xl font-semibold">{g.title}</dt>
                  <dd className="mt-1.5 text-lg leading-relaxed text-[var(--soft)]">{g.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* RÉALISATIONS */}
        <section id="realisations" className="nuit py-20 sm:py-28">
          <div className="shell">
            <h2 className={H2}>Nos réalisations</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--soft)]">De vrais sites, en ligne. Allez les visiter.</p>
            <ul className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
              {REALISATIONS.map((r) => (
                <li key={r.url} className="flex flex-col overflow-hidden rounded-3xl bg-[var(--surface)]">
                  <img src={r.src} alt={r.alt} width={1280} height={800} loading="lazy" className="h-auto w-full" />
                  <div className="flex flex-1 flex-col items-start p-7 sm:p-9">
                    <p className="text-sm font-semibold text-[var(--accent)]">{r.badge}</p>
                    <h3 className="display mt-3 text-3xl">{r.title}</h3>
                    <p className="mt-4 text-lg leading-relaxed text-[var(--soft)]">{r.text}</p>
                    {r.quote && (
                      <a href="#avis" className="mt-6 block">
                        <Stars />
                        <span className="mt-2 block text-lg leading-relaxed">«&nbsp;{r.quote}&nbsp;»</span>
                        <span className="mt-1 block text-sm text-[var(--soft)]">{r.author}</span>
                      </a>
                    )}
                    <div className="mt-auto w-full pt-8">
                      <a href={r.url} target="_blank" rel="noopener" aria-label={`Voir le site ${r.title} (nouvel onglet)`} className="btn btn-solid w-full sm:w-auto">Voir le site <ArrowUpRight size={17} aria-hidden="true" /></a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* AVIS */}
        <section id="avis" className="bg-[var(--surface)] py-20 sm:py-28">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className={H2}>Ils nous ont fait confiance</h2>
              <p className="flex items-center gap-2"><Stars size={18} /> <span><b>{REVIEW_AVG.toFixed(1).replace(".", ",")}</b>, {REVIEW_COUNT} avis Google</span></p>
            </div>
            <div className="mt-12 grid items-start gap-5 lg:grid-cols-[3fr_2fr]">
              {REVIEWS.map((review, i) => (
                <figure key={review.name} className={cn("rounded-3xl p-7 sm:p-10", i === 0 ? "bg-[var(--paper)]" : "bg-[#d9ecff] lg:mt-16")}>
                  <blockquote className="whitespace-pre-line text-lg leading-relaxed sm:text-xl">« {review.text} »</blockquote>
                  <figcaption className="mt-7"><b>{review.name}</b><span className="block text-[var(--soft)]">{review.date}</span></figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-line">Voir nos avis sur Google</a>
              <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="btn btn-line">Laisser un avis</a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 sm:py-28">
          <div className="shell max-w-4xl">
            <h2 className={cn(H2, "text-center")}>Vos questions</h2>
            <div className="mt-12 space-y-3">
              {FAQ_DATA.map((item) => (
                <details key={item.q} className="rounded-2xl bg-[var(--surface)] px-6">
                  <summary className="flex items-center justify-between gap-5 py-5 text-lg font-semibold">{nbsp(item.q)}<Plus size={20} aria-hidden="true" className="shrink-0 text-[var(--accent)] transition-transform" /></summary>
                  <p className="max-w-2xl pb-6 leading-relaxed text-[var(--soft)]">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* BLOG */}
        <section id="blog" className="pb-20 sm:pb-28">
          <div className="shell">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--line)] pb-6">
              <h2 className="display text-3xl sm:text-4xl">Conseils pour votre site</h2>
              <Link to="/articles" className="font-semibold text-[var(--accent)] underline underline-offset-4">Tous les articles</Link>
            </div>
            <div className="mt-8 grid gap-10 lg:grid-cols-3">
              {HOME_ARTICLES.map((article) => (
                <Link key={article.slug} to={`/articles/${article.slug}`} className="group">
                  <h3 className="text-xl font-semibold leading-snug group-hover:text-[var(--accent)]">{nbsp(article.title)}</h3>
                  <p className="mt-3 line-clamp-3 leading-relaxed text-[var(--soft)]">{article.excerpt}</p>
                  <p className="mt-3 text-sm text-[var(--soft)]">{article.readingTime} min de lecture</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="nuit py-20 sm:py-28">
          <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="display text-balance text-[clamp(2.6rem,6vw,5rem)]">Parlons de votre site</h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--soft)]">Quelques lignes suffisent. Vous recevez un devis personnalisé sous 48 h, sans engagement.</p>
              <p className="mt-8 text-lg leading-loose"><a href="mailto:fluxa.contact@gmail.com" className="underline underline-offset-4">fluxa.contact@gmail.com</a><br />Basé à Cognin, près de Chambéry</p>
            </div>
            <div id="contact-form" className="formulaire rounded-3xl p-6 sm:p-10">
              <form onSubmit={onSubmit} className="flex flex-col gap-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="text-sm font-medium">Nom<input name="name" type="text" required autoComplete="name" placeholder="Jean Dupont" className="field" /></label>
                  <label className="text-sm font-medium">Email<input name="email" type="email" required autoComplete="email" placeholder="jean@exemple.fr" className="field" /></label>
                </div>
                <label className="text-sm font-medium">Type de site souhaité
                  <select name="need" required defaultValue="" className="field cursor-pointer">
                    <option value="" disabled>Sélectionner</option>
                    <option>Site web simple (890 €)</option>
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
                  <input type="checkbox" name="consent" required className="mt-1 size-4 shrink-0 accent-[#0040b0]" />
                  <span>J'accepte que mes données soient utilisées pour traiter ma demande, conformément à la <a href="/politique-confidentialite" className="text-[var(--ink)] underline">politique de confidentialité</a>.</span>
                </label>
                {sendError && <p role="alert" className="text-sm text-red-700">Erreur d'envoi. Réessayez ou écrivez-nous directement.</p>}
                <button type="submit" disabled={sending} className="btn btn-solid w-full disabled:cursor-not-allowed disabled:opacity-70">{sending ? "Envoi en cours…" : "Envoyer ma demande"}</button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Index;
