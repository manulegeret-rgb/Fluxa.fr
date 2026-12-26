import { Link } from "react-router-dom";
import PageSEO from "@/components/PageSEO";

const Merci = () => {
  // Ne pas envoyer de page_view ici : la mesure améliorée de GA4 le fait déjà au
  // changement de route. Un envoi manuel compte chaque demande deux fois.
  return (
    <div className="min-h-[70vh] bg-background text-foreground flex flex-col items-center justify-center px-6 text-center">
      <PageSEO
        title="Merci, votre demande est bien envoyée · Fluxa"
        description="Votre demande a bien été reçue. Je vous réponds sous 48 h à l'adresse indiquée."
        canonicalPath="/merci"
        noindex
      />
      <div className="max-w-md space-y-6">
        <p className="eyebrow">Demande reçue</p>
        <h1 className="text-3xl font-bold">Merci, votre demande est bien envoyée</h1>
        <p className="text-muted-foreground text-lg">
          Je vous réponds sous 48 h à l'adresse indiquée.
        </p>
        <Link
          to="/"
          className="btn btn-solid"
        >
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
};

export default Merci;
