import { useState, useEffect } from "react";
import {
  Activity,
  Edit,
  Trash2,
  Plus,
  Search,
  ChevronLeft,
  ChevronRight,
  Image,
  Loader
} from "lucide-react";
import Layout from "../../components/AdminLayout";

interface Symptome {
  id: number;
  title: string;
  description: string;
  icon: string;
  created_at: string;
  category: string;
}

interface PaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  from: number;
  to: number;
}

export default function AdminSymptomes() {
  const [symptomes, setSymptomes] = useState<Symptome[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [symptomesPerPage] = useState(10);
  const [showModal, setShowModal] = useState(false);
  const [editingSymptome, setEditingSymptome] = useState<Symptome | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    icon: "",
    category: "vision",
  });
  const [paginationMeta, setPaginationMeta] = useState<PaginationMeta | null>(
    null
  );
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  const API_BASE_URL = "http://127.0.0.1:8000";

  // Fonction pour récupérer les symptômes
  const fetchSymptomes = async (page = 1, search = "") => {
    setLoading(true);
    setError(null);
    try {
      let url = `${API_BASE_URL}/api/symptomes?page=${page}&per_page=${symptomesPerPage}`;

      if (search) {
        url += `&search=${encodeURIComponent(search)}`;
      }

      const response = await fetch(url, {
        credentials: "include",
      });

      if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);

      const data = await response.json();

      if (data && data.data) {
        setSymptomes(data.data);
        setPaginationMeta(data.meta || null);
      } else {
        setSymptomes(data || []);
      }
    } catch (error) {
      console.error("Erreur lors du chargement des symptômes:", error);
      setError(
        error instanceof Error ? error.message : "Erreur de connexion au serveur"
      );
    } finally {
      setLoading(false);
    }
  };

  // Utiliser useEffect pour déclencher le chargement quand searchTerm ou currentPage change
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchSymptomes(currentPage, searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [currentPage, searchTerm]);

  // Gestionnaire d'erreur pour les images
  const handleImageError = (id: number) => {
    setImageErrors(prev => new Set(prev).add(id));
  };

  // Réinitialiser les erreurs d'image quand les données changent
  useEffect(() => {
    setImageErrors(new Set());
  }, [symptomes]);

  // Fonction pour gérer le changement de recherche
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  // --- Couleurs et Labels ---
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "vision":
        return "bg-blue-100 text-blue-800";
      case "douleur":
        return "bg-red-100 text-red-800";
      case "apparence":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "vision":
        return "Vision";
      case "douleur":
        return "Douleur";
      case "apparence":
        return "Apparence";
      default:
        return "Autre";
    }
  };

  // --- Editer ---
  const handleEdit = (symptome: Symptome) => {
    setEditingSymptome(symptome);
    setFormData({
      title: symptome.title,
      description: symptome.description,
      icon: symptome.icon,
      category: symptome.category,
    });
    setShowModal(true);
  };

  // --- Supprimer ---
  const handleDelete = async (id: number) => {
    if (!confirm("Voulez-vous vraiment supprimer ce symptôme ?")) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/symptomes/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!response.ok) throw new Error("Échec de la suppression");

      await fetchSymptomes(currentPage, searchTerm);
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la suppression");
    }
  };

  // --- Création / Modification ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const method = editingSymptome ? "PUT" : "POST";
      const url = editingSymptome
        ? `${API_BASE_URL}/api/symptomes/${editingSymptome.id}`
        : `${API_BASE_URL}/api/symptomes`;

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        credentials: "include",
      });

      if (!response.ok) throw new Error("Échec de l'enregistrement");

      await fetchSymptomes(currentPage, searchTerm);

      setShowModal(false);
      setEditingSymptome(null);
      setFormData({ title: "", description: "", icon: "", category: "vision" });
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l'enregistrement");
    }
  };

  return (
    <Layout>
      <div className="container mx-auto p-6">
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center">
            <Activity className="mr-2" /> Gestion des Symptômes
          </h1>
          <button
            onClick={() => setShowModal(true)}
            className="bg-[#1f3c40] text-white px-4 py-2 rounded-lg flex items-center hover:bg-[#2a5257] transition-colors"
          >
            <Plus size={20} className="mr-2" /> Nouveau Symptôme
          </button>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Rechercher un symptôme..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
          </div>

          {loading ? (
            <div className="p-8 text-center flex justify-center items-center">
              <Loader className="animate-spin mr-2" size={20} /> Chargement...
            </div>
          ) : error ? (
            <div className="p-8 text-center text-red-600">{error}</div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Icône
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Titre
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Catégorie
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date de création
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {symptomes.length > 0 ? (
                      symptomes.map((symptome) => (
                        <tr key={symptome.id}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center relative">
                              {symptome.icon && !imageErrors.has(symptome.id) ? (
                                <img
                                  src={symptome.icon}
                                  alt={symptome.title}
                                  className="w-5 h-5 object-contain"
                                  onError={() => handleImageError(symptome.id)}
                                />
                              ) : (
                                <Image size={16} className="text-gray-400" />
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">
                              {symptome.title}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-900">
                              {symptome.description}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getCategoryColor(
                                symptome.category
                              )}`}
                            >
                              {getCategoryLabel(symptome.category)}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(symptome.created_at).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleEdit(symptome)}
                                className="text-blue-600 hover:text-blue-900"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() => handleDelete(symptome.id)}
                                className="text-red-600 hover:text-red-900"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="px-6 py-24 text-center">
                          <div className="flex flex-col items-center justify-center text-gray-500">
                            <Activity size={48} className="mb-4 opacity-50" />
                            <p className="text-lg font-medium">Aucun symptôme trouvé</p>
                            <p className="mt-1">
                              {searchTerm ? "Essayez de modifier votre recherche" : "Commencez par ajouter un symptôme"}
                            </p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {paginationMeta && paginationMeta.last_page > 1 && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
                  <div className="text-sm text-gray-700">
                    Affichage de{" "}
                    <span className="font-medium">{paginationMeta.from}</span> à{" "}
                    <span className="font-medium">{paginationMeta.to}</span> sur{" "}
                    <span className="font-medium">{paginationMeta.total}</span>{" "}
                    résultats
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(prev - 1, 1))
                      }
                      disabled={currentPage === 1}
                      className="px-3 py-1 rounded-md border border-gray-300 bg-white text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    {Array.from(
                      { length: paginationMeta.last_page },
                      (_, i) => i + 1
                    ).map((page) => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-1 rounded-md text-sm ${
                          currentPage === page
                            ? "bg-[#1f3c40] text-white"
                            : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                    <button
                      onClick={() =>
                        setCurrentPage((prev) =>
                          Math.min(prev + 1, paginationMeta.last_page)
                        )
                      }
                      disabled={currentPage === paginationMeta.last_page}
                      className="px-3 py-1 rounded-md border border-gray-300 bg-white text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg w-full max-w-md">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800">
                  {editingSymptome ? "Modifier le symptôme" : "Nouveau symptôme"}
                </h2>
              </div>
              <form onSubmit={handleSubmit} className="p-6">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Titre *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description *
                  </label>
                  <textarea
                    required
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Lien de l'icône
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.icon}
                    onChange={(e) =>
                      setFormData({ ...formData, icon: e.target.value })
                    }
                    placeholder="URL de l'image (ex: /icons/douleur.svg)"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Entrez le chemin relatif vers l'icône (ex: /icons/nom-icon.svg)
                  </p>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Catégorie *
                  </label>
                  <select
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                  >
                    <option value="vision">Vision</option>
                    <option value="douleur">Douleur</option>
                    <option value="apparence">Apparence</option>
                  </select>
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      setEditingSymptome(null);
                      setFormData({
                        title: "",
                        description: "",
                        icon: "",
                        category: "vision",
                      });
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#1f3c40] text-white rounded-lg hover:bg-[#2a5257]"
                  >
                    {editingSymptome ? "Modifier" : "Créer"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}