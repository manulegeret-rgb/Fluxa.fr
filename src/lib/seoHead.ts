/**
 * Helper SEO pour les pages locales/métiers (pages qui posent leur <head> à la
 * main dans un useEffect, cf. src/pages/seo/*).
 *
 * Corrige le bug Open Graph : sans ça, les pages pré-rendues héritaient des
 * og:url / og:title / og:description / twitter:* de la home (baked dans
 * index.html). On force donc ici og:url = canonical et og/twitter = title/desc
 * de la page. On supprime aussi la balise <meta name="keywords"> globale
 * (pointait sur Chambéry partout, sans valeur SEO).
 *
 * Retourne une fonction de cleanup à renvoyer depuis le useEffect.
 */

type Breadcrumb = { name: string; url: string }; // url = chemin relatif, ex "/x"

interface SeoHeadOptions {
  title: string;
  description: string;
  canonicalPath: string; // chemin relatif, ex "/creation-site-internet-aix-les-bains"
  breadcrumb?: Breadcrumb[];
}

function ensureMeta(name: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.name = name;
    document.head.appendChild(el);
  }
  el.content = content;
}

function ensureOG(property: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  el.content = content;
}

export function applySeoHead({ title, description, canonicalPath, breadcrumb }: SeoHeadOptions) {
  const url = `https://fluxa.fr${canonicalPath}`;

  document.title = title;
  ensureMeta("description", description);

  // Supprime la balise keywords globale (inutile + pointait sur Chambéry partout).
  document.querySelector('meta[name="keywords"]')?.remove();

  // Canonical
  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = url;

  // Open Graph — og:url = canonical, og:title/description = ceux de la page.
  ensureOG("og:title", title);
  ensureOG("og:description", description);
  ensureOG("og:url", url);
  ensureOG("og:type", "website");

  // Twitter — repris du title/description de la page.
  ensureMeta("twitter:title", title);
  ensureMeta("twitter:description", description);

  // BreadcrumbList (données structurées).
  document.querySelector('script[data-breadcrumb="true"]')?.remove();
  if (breadcrumb && breadcrumb.length > 0) {
    const ld = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumb.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        item: `https://fluxa.fr${item.url}`,
      })),
    };
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.setAttribute("data-breadcrumb", "true");
    s.text = JSON.stringify(ld);
    document.head.appendChild(s);
  }

  return () => {
    document.querySelector('script[data-breadcrumb="true"]')?.remove();
  };
}
