import { useState } from "react";
import {
  Search,
  Menu,
  X,
  Home as HomeIcon,
  User,
  Book,
  Info,
  Shield,
  LogOut,
  AlertTriangle,
  Users
} from "lucide-react";

interface HeaderProps {
  onSearch?: (query: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-[#AFD6DB] text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <img
            src="/img/logo-oq.png"
            alt="Logo OptiQuest"
            className="h-16 w-auto"
          />
        </div>

        {/* Menu desktop */}
        <nav className="hidden md:flex space-x-6">
          <a href="/" className="text-[#1f3c40] font-medium hover:text-[#2a5257] transition">Accueil</a>
          <a href="/symptoms" className="text-[#1f3c40] font-medium hover:text-[#2a5257] transition">Symptômes</a>
          <a href="/apres-semio" className="text-[#1f3c40] font-medium hover:text-[#2a5257] transition">Mes Patients</a>
          <a href="/references" className="text-[#1f3c40] font-medium hover:text-[#2a5257] transition">Références</a>
          <a href="/about" className="text-[#1f3c40] font-medium hover:text-[#2a5257] transition">À Propos</a>
        </nav>

        {/* Bouton menu burger */}
        <button 
          className="md:hidden text-[#1f3c40]"
          onClick={toggleMenu}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Menu mobile */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 bg-[#AFD6DB] rounded-lg shadow-lg">
          <div className="container mx-auto py-4 flex flex-col space-y-3">
            <a href="/" className="flex items-center text-[#1f3c40] font-medium p-2 hover:bg-[#b6d9de] rounded">
              <HomeIcon size={20} className="mr-2" /> Accueil
            </a>
            <a href="/symptoms" className="flex items-center text-[#1f3c40] font-medium p-2 hover:bg-[#b6d9de] rounded">
              <AlertTriangle size={20} className="mr-2" /> Symptômes
            </a>
            <a href="/apres-semio" className="flex items-center text-[#1f3c40] font-medium p-2 hover:bg-[#b6d9de] rounded">
              <Users size={20} className="mr-2" /> Mes Patients
            </a>
            <a href="/references" className="flex items-center text-[#1f3c40] font-medium p-2 hover:bg-[#b6d9de] rounded">
              <Book size={20} className="mr-2" /> Références
            </a>
            <a href="/about" className="flex items-center text-[#1f3c40] font-medium p-2 hover:bg-[#b6d9de] rounded">
              <Info size={20} className="mr-2" /> À Propos
            </a>
            <a href="/legal" className="flex items-center text-[#1f3c40] font-medium p-2 hover:bg-[#b6d9de] rounded">
              <Shield size={20} className="mr-2" /> Mentions Légales
            </a>
            <a href="/profile" className="flex items-center text-[#1f3c40] font-medium p-2 hover:bg-[#b6d9de] rounded">
              <User size={20} className="mr-2" /> Mon Profil
            </a>
            <a href="/login" className="flex items-center text-[#1f3c40] font-medium p-2 hover:bg-[#b6d9de] rounded">
              <LogOut size={20} className="mr-2" /> Déconnexion
            </a>
          </div>
        </div>
      )}

      {/* Barre de recherche */}
      <div className="container mx-auto mt-4">
        <div className="relative w-full md:w-2/3 lg:w-1/2 mx-auto">
          <input
            type="text"
            placeholder="Je recherche ..."
            className="w-full pl-10 pr-4 py-2 rounded-3xl text-[#1f3c40] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#b6d9de]"
            onChange={(e) => onSearch && onSearch(e.target.value)}
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#1f3c40] w-5 h-5" />
        </div>
      </div>
    </header>
  );
}