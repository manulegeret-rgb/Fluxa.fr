import { Link } from "react-router-dom";

const ZONES = [
  { href: "/creation-site-vitrine-artisan-chambery", label: "Création site internet Chambéry" },
  { href: "/creation-site-internet-aix-les-bains", label: "Création site internet Aix-les-Bains" },
  { href: "/creation-site-internet-la-motte-servolex", label: "Création site internet La Motte-Servolex" },
  { href: "/creation-site-internet-le-bourget-du-lac", label: "Création site internet Le Bourget-du-Lac" },
];

const METIERS = [
  { href: "/creation-site-vitrine-plombier", label: "Site internet plombier" },
  { href: "/creation-site-vitrine-electricien", label: "Site internet électricien" },
  { href: "/creation-site-vitrine-paysagiste", label: "Site internet paysagiste" },
];

const linkCls = "text-sm text-muted-foreground hover:text-primary transition-colors";

/**
 * Footer partagé des pages SEO (villes + métiers).
 * Blocs « Zones d'intervention » et « Métiers » pour le maillage interne.
 */
export default function SeoFooter() {
  return (
    <footer className="border-t border-border/60 bg-[hsl(217_40%_6%)]">
      <div className="container mx-auto px-6 max-w-5xl py-14">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-3">
              <img src="/logo.png" alt="Fluxa" className="h-7 w-auto" width="28" height="28" loading="lazy" />
              <span className="text-lg font-semibold text-foreground">FLUXA</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Agence web à Cognin (Savoie). Création de sites internet pour artisans, commerçants et TPE, dès 890€.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Zones d'intervention</h3>
            <ul className="flex flex-col gap-2">
              {ZONES.map((l) => (
                <li key={l.href}>
                  <Link to={l.href} className={linkCls}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Métiers</h3>
            <ul className="flex flex-col gap-2">
              {METIERS.map((l) => (
                <li key={l.href}>
                  <Link to={l.href} className={linkCls}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">© 2026 Fluxa. Tous droits réservés.</p>
          <div className="flex gap-5">
            <Link to="/mentions-legales" className="text-xs text-muted-foreground hover:text-primary transition-colors">Mentions légales</Link>
            <Link to="/politique-confidentialite" className="text-xs text-muted-foreground hover:text-primary transition-colors">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
