import { Facebook, Instagram, Linkedin } from "lucide-react";
import { NAV, useAnchorBase } from "./nav";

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

export function SiteFooter() {
  const base = useAnchorBase();
  return (
    <footer className="relative border-t border-[var(--line)] bg-[var(--paper)]">
      <div className="shell pb-8 pt-14">
        <div className="grid grid-cols-2 gap-10 text-sm lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-5">
            <p className="display text-6xl">Fluxa</p>
            <p className="mt-5 max-w-xs leading-relaxed text-[var(--soft)]">Agence web spécialisée dans la création de sites professionnels pour artisans, TPE et indépendants.</p>
          </div>
          <nav aria-label="Pied de page" className="lg:col-span-2">
            <h3 className="mb-4 font-semibold">Navigation</h3>
            {[...NAV.filter((n) => n.href !== "#blog"), { href: "#contact", label: "Contact" }].map((l) => <a key={l.href} href={base + l.href} className="block py-1.5 text-[var(--soft)] hover:text-[var(--ink)]">{l.label}</a>)}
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
          <p className="flex gap-5"><a href="/cgv">CGV</a><a href="/mentions-legales">Mentions légales</a><a href="/politique-confidentialite">Confidentialité</a></p>
        </div>
      </div>
    </footer>
  );
}
