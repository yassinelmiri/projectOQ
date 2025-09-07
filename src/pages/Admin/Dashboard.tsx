// src/pages/Admin/Dashboard.tsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ClipboardList,
  Eye,
  FileText,
  Library,
  Bookmark,
  Plus,
  AlertTriangle,
  Clock,
  TrendingUp,
  Search
} from "lucide-react";
import AdminLayout from "../../components/AdminLayout";

interface DraftItem {
  id: number;
  title: string;
  type: string;
  lastModified: string;
}

interface RecentItem {
  id: number;
  title: string;
  type: string;
  publishedDate: string;
}

export default function AdminDashboard() {
  const [drafts, setDrafts] = useState<DraftItem[]>([]);
  const [recentItems, setRecentItems] = useState<RecentItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Données simulées
  useEffect(() => {
    const mockDrafts: DraftItem[] = [
      { id: 1, title: "Check-list Œil rouge", type: "Sémiologie", lastModified: "2023-10-25" },
      { id: 2, title: "Protocole Examen Urgence", type: "Examen Clinique", lastModified: "2023-10-24" },
      { id: 3, title: "Chapitre ATCD", type: "Observation", lastModified: "2023-10-23" },
    ];

    const mockRecentItems: RecentItem[] = [
      { id: 1, title: "Check-list Diplopie", type: "Sémiologie", publishedDate: "2023-10-22" },
      { id: 2, title: "Vidéo FO", type: "Bibliothèque", publishedDate: "2023-10-21" },
      { id: 3, title: "Abréviation BAV", type: "Références", publishedDate: "2023-10-20" },
    ];

    setDrafts(mockDrafts);
    setRecentItems(mockRecentItems);
  }, []);

  const quickActions = [
    { icon: ClipboardList, label: "Nouvelle check-list", link: "/admin/semiologie?new=true", color: "bg-blue-500" },
    { icon: Eye, label: "Nouveau chapitre", link: "/admin/examen-clinique?new=true", color: "bg-green-500" },
    { icon: FileText, label: "Nouveau média", link: "/admin/bibliotheque?new=true", color: "bg-purple-500" },
    { icon: Bookmark, label: "Nouvelle référence", link: "/admin/references-abreviations?new=true", color: "bg-orange-500" },
  ];

  const alerts = [
    { type: "warning", message: "Check-list 'Douleur oculaire' sans items" },
    { type: "error", message: "Lien vidéo 'Examen FO' invalide" },
    { type: "warning", message: "Image 'Papille OD' trop lourde (4.2MB)" },
  ];

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Tableau de Bord Administratif</h1>
          <p className="text-gray-600">Gérez l'ensemble de votre application depuis ce tableau de bord</p>
        </div>

        {/* Recherche globale */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Recherche globale</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Rechercher n'importe quel élément par titre, mot-clé ou tag..."
              className="pl-10 pr-4 py-3 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Boutons rapides */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickActions.map((action, index) => {
            const IconComponent = action.icon;
            return (
              <Link
                key={index}
                to={action.link}
                className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow duration-200 text-center"
              >
                <div className={`inline-flex p-3 rounded-full ${action.color} bg-opacity-10 mb-4`}>
                  <IconComponent size={24} className={`${action.color.replace('bg-', 'text-')}`} />
                </div>
                <h3 className="font-semibold text-gray-800">{action.label}</h3>
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Brouillons en cours */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Brouillons en cours</h2>
              <Clock size={20} className="text-gray-400" />
            </div>
            <div className="space-y-4">
              {drafts.map((draft) => (
                <div key={draft.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-800">{draft.title}</h4>
                    <p className="text-sm text-gray-600">{draft.type} • Modifié le {new Date(draft.lastModified).toLocaleDateString()}</p>
                  </div>
                  <Link
                    to={`/admin/${draft.type.toLowerCase().replace(' ', '-')}?edit=${draft.id}`}
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    Continuer
                  </Link>
                </div>
              ))}
              {drafts.length === 0 && (
                <p className="text-gray-500 text-center py-4">Aucun brouillon en cours</p>
              )}
            </div>
          </div>

          {/* Éléments récemment publiés */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Éléments récemment publiés</h2>
              <TrendingUp size={20} className="text-gray-400" />
            </div>
            <div className="space-y-4">
              {recentItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-800">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.type} • Publié le {new Date(item.publishedDate).toLocaleDateString()}</p>
                  </div>
                  <Link
                    to={`/admin/${item.type.toLowerCase().replace(' ', '-')}?id=${item.id}`}
                    className="text-green-600 hover:text-green-800 text-sm font-medium"
                  >
                    Voir
                  </Link>
                </div>
              ))}
              {recentItems.length === 0 && (
                <p className="text-gray-500 text-center py-4">Aucun élément publié récemment</p>
              )}
            </div>
          </div>
        </div>

        {/* Alertes qualité */}
        <div className="bg-white rounded-lg shadow p-6 mt-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Alertes qualité</h2>
            <AlertTriangle size={20} className="text-yellow-500" />
          </div>
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <div key={index} className={`flex items-center p-3 rounded-lg ${
                alert.type === 'error' ? 'bg-red-50 text-red-800' : 'bg-yellow-50 text-yellow-800'
              }`}>
                <AlertTriangle size={16} className="mr-2" />
                <span className="text-sm">{alert.message}</span>
              </div>
            ))}
            {alerts.length === 0 && (
              <p className="text-gray-500 text-center py-4">Aucune alerte qualité</p>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}