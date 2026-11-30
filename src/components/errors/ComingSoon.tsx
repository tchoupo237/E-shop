import { Link } from "react-router";
import { Construction, Clock, Home, ArrowLeft } from "lucide-react";

type Props = {
  title?: string;
  description?: string;
};

export default function ComingSoon({
  title = "Fonctionnalité en développement",
  description = "Nous travaillons actuellement sur cette page afin de vous proposer une meilleure expérience. Elle sera disponible très prochainement.",
}: Props) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base-100 px-4 text-center">
      {/* Illustration */}
      <div className="relative mb-8">
        <div className="w-32 h-32 sm:w-50 sm:h-50 rounded-full bg-primary/10 flex items-center justify-center">
          <Construction className="w-16 h-16 sm:w-30 sm:h-30 text-primary" />
        </div>

        <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-base-200 flex items-center justify-center border-4 border-base-100">
          <Clock className="w-6 h-6 text-primary" />
        </div>
      </div>

      {/* Message */}
      <div className="max-w-lg">
        <span className="badge badge-primary badge-outline mb-4">
          En cours de développement
        </span>

        <h1 className="text-2xl sm:text-3xl font-bold text-base-content mb-3">
          {title}
        </h1>

        <p className="text-sm sm:text-base text-base-content/60 leading-relaxed mb-8">
          {description}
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
            Accueil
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
