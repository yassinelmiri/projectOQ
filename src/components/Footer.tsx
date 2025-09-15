import { BookOpen, ClipboardList, Users, Eye, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();
  return (
    <footer className="text-[#1f3c40] p-6 bg-[#f4fafa]">
      {/* Navigation inférieure */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#AFD6DB] shadow-lg z-50 rounded-3xl mx-2 mb-4 overflow-hidden">
        <div className="relative flex justify-center items-center px-4 py-3">
          {/* Bouton Mes Patients */}
          <NavButton
            icon={<Users className="mx-2 w-6 h-6" />}
            onClick={() => navigate("/apres-semio")}
          />

          {/* Bouton Observation */}
          <NavButton icon={<Eye className="mx-2 w-6 h-6" />} />

          {/* Bouton central Ajouter Patient */}
          <div className="mx-8">
            <button
              onClick={() => navigate("/AjouterPatient")}
              className="bg-[#1f3c40] hover:bg-[#2a5257] text-white rounded-full p-4 shadow-lg transition-all duration-200 transform hover:scale-105"
            >
              <Plus className="w-8 h-8" />
            </button>
          </div>

          {/* Bouton Bibliothèque */}
          <NavButton icon={<BookOpen className="mx-2 w-6 h-6" />} />

          {/* Bouton Recommandations */}
          <NavButton icon={<ClipboardList className="mx-2 w-6 h-6" />} />
        </div>
      </div>

      {/* Contenu du footer principal */}
      <div className="container mx-auto flex flex-col items-center mb-20">
        <div className="flex justify-center">
          <img src="/img/logo-oq.png" alt="Logo OptiQuest" className="h-16 w-auto" />
        </div>
        <div className="text-center text-sm mt-4">
          <p>© 2025 OptiQuest</p>
          <p>Tous droits réservés.</p>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-4 sm:gap-6">
          <a href="/legal" className="text-[#1f3c40] text-sm hover:text-[#2a5257] transition">
            Mentions Légales
          </a>
          <a href="/" className="text-[#1f3c40] text-sm hover:text-[#2a5257] transition">
            Politique de confidentialité
          </a>
          <a href="/contact" className="text-[#1f3c40] text-sm hover:text-[#2a5257] transition">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

// Composant bouton de navigation
const NavButton = ({
  icon,
  onClick,
}: {
  icon: React.ReactNode;
  onClick?: () => void;
}) => (
  <button
    onClick={onClick}
    className="flex items-center justify-center p-2 sm:p-3 text-[#1f3c40] hover:text-white hover:bg-[#1f3c40] rounded-3xl transition-all duration-200 transform hover:scale-105 group"
  >
    <div className="group-hover:scale-110 transition-transform duration-200">{icon}</div>
  </button>
);
