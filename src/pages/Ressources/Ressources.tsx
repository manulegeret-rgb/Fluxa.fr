import { useEffect } from "react";

const PAGES_LOCALES = [
  {
    title: "Autour de Chambéry",
    links: [
      { href: "/creation-site-vitrine-artisan-chambery", label: "Site internet à Chambéry" },
      { href: "/creation-site-internet-aix-les-bains", label: "Site internet à Aix-les-Bains" },
      { href: "/creation-site-internet-la-motte-servolex", label: "Site internet à La Motte-Servolex" },
      { href: "/creation-site-internet-le-bourget-du-lac", label: "Site internet au Bourget-du-Lac" },
    ],
  },
  {
    title: "Par métier",
    links: [
      { href: "/creation-site-vitrine-plombier", label: "Site internet de plombier" },
      { href: "/creation-site-vitrine-electricien", label: "Site internet d'électricien" },
      { href: "/creation-site-vitrine-paysagiste", label: "Site internet de paysagiste" },
    ],
  },
];

export default function Ressources() {
  // === SEO par route ===
  useEffect(() => {
    document.title = "Ressources : conseils et astuces web | Fluxa";

    const ensureMeta = (name: string, content: string) => {
      let tag = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.name = name;
        document.head.appendChild(tag);
      }
      tag.content = content;
    };

    ensureMeta(
      "description",
      "Conseils et astuces pour artisans & indépendants : créez une présence en ligne professionnelle et attirez plus de clients grâce à un site vitrine optimisé."
    );

    // canonical
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = "https://fluxa.fr/ressources";
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground py-16 md:py-24">
      <section className="shell">
        {/* En-tête */}
        <header className="max-w-3xl mb-10">
          <h1 className="text-3xl md:text-4xl font-bold">Ressources</h1>
          <p className="text-muted-foreground mt-3">
            Conseils et astuces pour développer votre présence en ligne, sans jargon technique.
          </p>
        </header>

        {/* Teasers — bénéfices */}
        <div className="grid gap-6 md:grid-cols-3">
          {/* Carte 1 */}
          <div className="border rounded-2xl p-6">
            <h3 className="text-lg font-semibold">Un site visible sur Google</h3>
            <p className="text-sm text-muted-foreground mt-2">
              Chaque site Fluxa est optimisé SEO dès le départ : balises, structure, vitesse. Vos clients vous trouvent plus facilement.
            </p>
            <div className="mt-4">
              <a href="/#pricing" className="text-primary underline underline-offset-4">
                Voir les formules
              </a>
            </div>
          </div>

          {/* Carte 2 */}
          <div className="border rounded-2xl p-6">
            <h3 className="text-lg font-semibold">Design professionnel & responsive</h3>
            <p className="text-sm text-muted-foreground mt-2">
              Votre site s’affiche parfaitement sur mobile, tablette et ordinateur. Un design soigné qui inspire confiance dès le premier regard.
            </p>
            <div className="mt-4">
              <a href="/#methode" className="text-primary underline underline-offset-4">
                Comment ça marche
              </a>
            </div>
          </div>

          {/* Carte 3 */}
          <div className="border rounded-2xl p-6">
            <h3 className="text-lg font-semibold">Livré clé en main en 2-3 semaines</h3>
            <p className="text-sm text-muted-foreground mt-2">
              Maquette, développement, mise en ligne : on s’occupe de tout. Vous validez à chaque étape, sans stress technique.
            </p>
            <div className="mt-4">
              <a href="/#pricing" className="text-primary underline underline-offset-4">
                Obtenir un devis
              </a>
            </div>
          </div>
        </div>

        {/* CTA central */}
        <div className="mt-10">
          <a href="/#pricing" className="btn btn-solid">
            Demander un devis gratuit · Réponse sous 48h
          </a>
          <p className="text-xs text-muted-foreground mt-2">
            Votre site livré clé en main. Vous restez propriétaire à 100%.
          </p>
        </div>

        {/* Micro-FAQ rassurante */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <div className="border rounded-2xl p-6">
            <h4 className="font-medium">Faut-il des compétences techniques&nbsp;?</h4>
            <p className="text-sm text-muted-foreground mt-2">
              Non. On s’occupe de tout : maquette, développement, mise en ligne. Vous validez, c’est tout.
            </p>
          </div>
          <div className="border rounded-2xl p-6">
            <h4 className="font-medium">Je reste propriétaire de mon site&nbsp;?</h4>
            <p className="text-sm text-muted-foreground mt-2">
              Oui, à 100%. Le code, le domaine, l’hébergement : tout vous appartient dès la livraison.
            </p>
          </div>
          <div className="border rounded-2xl p-6">
            <h4 className="font-medium">Quand mon site est-il en ligne&nbsp;?</h4>
            <p className="text-sm text-muted-foreground mt-2">
              En général 2 à 3 semaines après validation de la maquette, selon les options choisies.
            </p>
          </div>
        </div>

        {/* Pages locales et métiers : seul point d'entrée depuis le pied de page, à garder pour le maillage */}
        <div className="mt-16 grid gap-10 md:grid-cols-2">
          {PAGES_LOCALES.map((g) => (
            <div key={g.title}>
              <h2>{g.title}</h2>
              <ul className="mt-5 border-t">
                {g.links.map((l) => (
                  <li key={l.href} className="border-b"><a href={l.href} className="block py-3 text-lg hover:text-primary">{l.label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <a href="/#methode" className="underline underline-offset-4">Comment ça marche</a>
          <a href="/#pricing" className="underline underline-offset-4">Découvrir les formules</a>
          <a href="/#faq" className="underline underline-offset-4">Questions fréquentes</a>
        </div>
      </section>
    </main>
  );
}