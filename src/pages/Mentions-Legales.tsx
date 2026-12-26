import PageSEO from "@/components/PageSEO";

export default function MentionsLegales() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      {/* SEO optimisé */}
      <PageSEO
        title="Mentions légales · Fluxa"
        description="Mentions légales du site Fluxa, agence web spécialisée dans la création de sites vitrines professionnels pour TPE, artisans et indépendants. Éditeur : Emmanuel Légeret, Cognin (73160)."
        canonicalPath="/mentions-legales"
        noindex={false}
      />

      {/* === Contenu principal === */}
      <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground ">
          Mentions légales
        </h1>

        <section className="mt-10 space-y-8">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">1. Présentation du site internet</h2>
            <p className="mt-4">
              En vertu de l&apos;article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance
              dans l&apos;économie numérique, il est précisé aux utilisateurs du site{" "}
              <a className="text-primary underline" href="https://fluxa.fr">
                https://fluxa.fr
              </a>{" "}
              l&apos;identité des différents intervenants :
            </p>
            <p className="mt-4">
              <strong>Propriétaire et éditeur du site :</strong><br />
              Emmanuel Légeret, Entrepreneur individuel<br />
              SIREN : 830144960<br />
              SIRET : 83014496000044<br />
              Adresse : 36 rue des Criquets, 73160 Cognin, France<br />
              TVA : Non assujetti à la TVA (franchise en base selon l&apos;art. 293B du CGI)<br />
              Adresse e-mail :{" "}
              <a className="text-primary underline" href="mailto:fluxa.contact@gmail.com">
                fluxa.contact@gmail.com
              </a>
            </p>
            <p className="mt-4">
              <strong>Responsable de la publication :</strong><br />
              Emmanuel Légeret,{" "}
              <a className="text-primary underline" href="mailto:fluxa.contact@gmail.com">
                fluxa.contact@gmail.com
              </a>
            </p>
            <p className="mt-4">
              <strong>Webmaster :</strong><br />
              Emmanuel Légeret,{" "}
              <a className="text-primary underline" href="mailto:fluxa.contact@gmail.com">
                fluxa.contact@gmail.com
              </a>
            </p>
            <p className="mt-4">
              <strong>Hébergeur :</strong><br />
              Vercel Inc.<br />
              440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis<br />
              <a className="text-primary underline" href="https://vercel.com">
                https://vercel.com
              </a>
            </p>
            <p className="mt-4">
              <strong>Tribunal compétent :</strong><br />
              Chambéry (France)
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">2. Conditions d'utilisation</h2>
            <p className="mt-4">
              L'utilisation du site{" "}
              <a className="text-primary underline" href="https://fluxa.fr">
                https://fluxa.fr
              </a>{" "}
              implique l'acceptation pleine et entière des présentes conditions. Le site est
              normalement accessible à tout moment aux utilisateurs, sauf interruption pour maintenance.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">3. Description des services</h2>
            <p className="mt-4">
              Le site{" "}
              <a className="text-primary underline" href="https://fluxa.fr">
                https://fluxa.fr
              </a>{" "}
              présente le projet Fluxa, une application web en développement, et permet aux visiteurs
              d'entrer en contact avec son créateur pour obtenir des informations ou une démonstration.
              Le site est édité par Emmanuel Légeret, entrepreneur individuel, dans le cadre de son activité de création de sites vitrines professionnels pour artisans, TPE et indépendants.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">4. Données personnelles</h2>
            <p className="mt-4">
              Les données transmises via le formulaire de contact (nom, email, activité, besoin, message, etc.)
              sont utilisées uniquement pour répondre aux messages reçus. Elles sont conservées dans la boîte
              mail de contact pendant un maximum de <strong>12 mois</strong> après le dernier échange.
            </p>
            <p className="mt-2">
              Pour exercer vos droits (accès, rectification, suppression), contactez :
              {" "}
              <a className="text-primary underline" href="mailto:fluxa.contact@gmail.com">
                fluxa.contact@gmail.com
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">5. Cookies</h2>
            <p className="mt-4">
              Le site{" "}
              <a className="text-primary underline" href="https://fluxa.fr">
                https://fluxa.fr
              </a>{" "}
              utilise des cookies de mesure d'audience (Google Analytics) et de suivi des conversions
              publicitaires (Google Ads). Ils ne sont déposés qu'avec votre accord, donné dans le bandeau
              cookies. Le détail figure dans la{" "}
              <a className="text-primary underline" href="/politique-confidentialite#cookies">
                politique de confidentialité
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">6. Droit applicable</h2>
            <p className="mt-4">
              Tout litige relatif à l'utilisation du site est soumis au droit français.
              Tribunal compétent : Chambéry (France).
            </p>
          </div>
        </section>

        {/* Petit footer local minimal */}
        <p className="mt-10 pt-6 border-t border-white/10 text-sm text-muted-foreground text-center">
          © {new Date().getFullYear()} Fluxa · Emmanuel Légeret. Tous droits réservés.
        </p>
      </div>
    </main>
  );
}