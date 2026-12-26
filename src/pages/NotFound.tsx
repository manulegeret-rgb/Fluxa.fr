import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
    document.title = "404 - Page introuvable | Fluxa";
  }, [location.pathname]);

  return (
    <div className="shell py-20 md:py-28">
      <p className="eyebrow">Erreur 404</p>
      <h1 className="mt-5">Page introuvable</h1>
      <p className="mt-6 text-lg text-muted-foreground">Désolé, la page que vous recherchez n'existe pas ou a été déplacée.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/" className="btn btn-solid">Retour à l'accueil</Link>
        <Link to="/articles" className="btn btn-line">Articles &amp; guides</Link>
      </div>
    </div>
  );
};

export default NotFound;
