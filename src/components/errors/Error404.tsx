import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";

export default function Error404() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base-100 px-4 text-center">
      {/* Illustration */}
      <div className="relative mb-8">
        <h1 className="text-[120px] sm:text-[180px] font-black text-primary/10 leading-none">
          404
        </h1>
      </div>

      {/* Message */}
      <div className="max-w-lg">
        <h2 className="text-2xl sm:text-3xl font-bold text-base-content mb-3">
          Oups ! Page introuvable
        </h2>

        <p className="text-base-content/60 text-sm sm:text-base leading-relaxed mb-8">
          La page que vous recherchez n'existe pas ou a été déplacée. Vérifiez
          l'adresse ou retournez à notre boutique pour découvrir nos produits.
        </p>

        {/* Boutons */}
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="btn btn-outline btn-primary gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour
          </button>

          <Link to="/" className="btn btn-primary gap-2">
            <Home className="w-4 h-4" />
            Retour à l'accueil
          </Link>
        </div>
      </div>

      {/* Pied de page */}
      <p className="absolute bottom-6 text-xs text-base-content/40">
        © {new Date().getFullYear()} E-shop. Tous droits réservés développer par
        Tchoupo christian.
      </p>
    </div>
  );
}
