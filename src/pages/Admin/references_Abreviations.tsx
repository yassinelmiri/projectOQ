import { useState, useEffect } from "react";
import { 
  Bookmark, 
  Edit, 
  Trash2, 
  Plus, 
  Search,
  ChevronLeft,
  ChevronRight,
  Filter,
  Download,
  Archive,
  BookOpen,
  List,
  Loader
} from "lucide-react";
import AdminLayout from "../../components/AdminLayout";

interface Reference {
  id: number;
  type: "livre" | "article" | "recommandation";
  title: string;
  content: string;
  status: "brouillon" | "publié" | "archivé";
  category: string;
  created_at: string;
  updated_at: string;
}

interface Abbreviation {
  id: number;
  abbreviation: string;
  definition: string;
  status: "brouillon" | "publié" | "archivé";
  created_at: string;
  updated_at: string;
}

interface ApiResponse {
  data: (Reference | Abbreviation)[];
  current_page: number;
  per_page: number;
  total: number;
  last_page: number;
}

export default function AdminReferencesAbreviations() {
  const [activeTab, setActiveTab] = useState<"references" | "abreviations">("references");
  const [references, setReferences] = useState<Reference[]>([]);
  const [abbreviations, setAbbreviations] = useState<Abbreviation[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<Reference | Abbreviation | null>(null);
  const [formData, setFormData] = useState({
    type: "livre" as "livre" | "article" | "recommandation",
    title: "",
    content: "",
    abbreviation: "",
    definition: "",
    status: "brouillon" as "brouillon" | "publié" | "archivé",
    category: ""
  });
  const [error, setError] = useState<string | null>(null);

  const API_BASE_URL = "http://localhost:8000/api";

  // Charger les données depuis l'API Laravel
  useEffect(() => {
    fetchData();
  }, [activeTab, currentPage, searchTerm, statusFilter]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const endpoint = activeTab === "references" ? "references" : "abbreviations";
      const url = `${API_BASE_URL}/${endpoint}?page=${currentPage}&per_page=${itemsPerPage}&search=${encodeURIComponent(searchTerm)}&status=${statusFilter}`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }
      
      const data: ApiResponse = await response.json();
      
      if (activeTab === "references") {
        setReferences(data.data as Reference[]);
      } else {
        setAbbreviations(data.data as Abbreviation[]);
      }
      
      setTotalPages(data.last_page);
      setTotalItems(data.total);
      setError(null);
    } catch (err) {
      console.error("Erreur lors du chargement des données:", err);
      setError("Impossible de charger les données. Vérifiez que le serveur Laravel est démarré.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item: Reference | Abbreviation) => {
    setEditingItem(item);
    if ('title' in item) {
      // C'est une référence
      setFormData({
        type: item.type,
        title: item.title,
        content: item.content,
        abbreviation: "",
        definition: "",
        status: item.status,
        category: item.category || ""
      });
    } else {
      // C'est une abréviation
      setFormData({
        type: "livre",
        title: "",
        content: "",
        abbreviation: item.abbreviation,
        definition: item.definition,
        status: item.status,
        category: ""
      });
    }
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer cet ${activeTab === "references" ? "référence" : "abréviation"} ?`)) {
      try {
        const endpoint = activeTab === "references" ? "references" : "abbreviations";
        const response = await fetch(`${API_BASE_URL}/${endpoint}/${id}`, {
          method: 'DELETE'
        });

        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        }

        // Recharger les données après suppression
        await fetchData();
      } catch (err) {
        console.error("Erreur lors de la suppression:", err);
        setError(`Erreur lors de la suppression de ${activeTab === "references" ? "la référence" : "l'abréviation"}`);
      }
    }
  };

  const handleArchive = async (id: number) => {
    try {
      const endpoint = activeTab === "references" ? "references" : "abbreviations";
      const response = await fetch(`${API_BASE_URL}/${endpoint}/${id}/archive`, {
        method: 'POST'
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      // Recharger les données après archivage
      await fetchData();
    } catch (err) {
      console.error("Erreur lors de l'archivage:", err);
      setError(`Erreur lors de l'archivage de ${activeTab === "references" ? "la référence" : "l'abréviation"}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const endpoint = activeTab === "references" ? "references" : "abbreviations";
      let url = `${API_BASE_URL}/${endpoint}`;
      let method = 'POST';
      
      if (editingItem) {
        url += `/${editingItem.id}`;
        method = 'PUT';
      }
      
      let requestBody: any = {};
      
      if (activeTab === "references") {
        requestBody = {
          type: formData.type,
          title: formData.title,
          content: formData.content,
          status: formData.status,
          category: formData.category
        };
      } else {
        requestBody = {
          abbreviation: formData.abbreviation,
          definition: formData.definition,
          status: formData.status
        };
      }
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      // Recharger les données après modification/ajout
      await fetchData();
      
      setShowModal(false);
      setFormData({ 
        type: "livre", 
        title: "", 
        content: "", 
        abbreviation: "", 
        definition: "", 
        status: "brouillon", 
        category: "" 
      });
      setEditingItem(null);
    } catch (err) {
      console.error("Erreur lors de l'envoi des données:", err);
      setError(`Erreur lors de la sauvegarde de ${activeTab === "references" ? "la référence" : "l'abréviation"}`);
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case "publié": return "bg-green-100 text-green-800";
      case "brouillon": return "bg-yellow-100 text-yellow-800";
      case "archivé": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeLabel = (type: string) => {
    switch(type) {
      case "livre": return "Livre";
      case "article": return "Article";
      case "recommandation": return "Recommandation";
      default: return type;
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset à la première page lors d'une nouvelle recherche
  };

  const handleStatusFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setStatusFilter(e.target.value);
    setCurrentPage(1); // Reset à la première page lors d'un changement de filtre
  };

  const handleTabChange = (tab: "references" | "abreviations") => {
    setActiveTab(tab);
    setCurrentPage(1); // Reset à la première page lors du changement d'onglet
  };

  const currentItems = activeTab === "references" ? references : abbreviations;

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center">
            <Bookmark className="mr-2" /> Références & Abréviations
          </h1>
          <button
            onClick={() => setShowModal(true)}
            className="bg-[#1f3c40] text-white px-4 py-2 rounded-lg flex items-center hover:bg-[#2a5257] transition-colors"
          >
            <Plus size={20} className="mr-2" /> 
            {activeTab === "references" ? "Nouvelle Référence" : "Nouvelle Abréviation"}
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Navigation par onglets */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex border-b border-gray-200">
            <button
              className={`py-2 px-4 font-medium flex items-center ${activeTab === "references" ? "text-[#1f3c40] border-b-2 border-[#1f3c40]" : "text-gray-500"}`}
              onClick={() => handleTabChange("references")}
            >
              <BookOpen size={18} className="mr-2" />
              Références
            </button>
            <button
              className={`py-2 px-4 font-medium flex items-center ${activeTab === "abreviations" ? "text-[#1f3c40] border-b-2 border-[#1f3c40]" : "text-gray-500"}`}
              onClick={() => handleTabChange("abreviations")}
            >
              <List size={18} className="mr-2" />
              Abréviations
            </button>
          </div>
        </div>

        {/* Filtres et recherche */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder={`Rechercher ${activeTab === "references" ? "une référence" : "une abréviation"}...`}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter size={20} className="text-gray-400" />
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                value={statusFilter}
                onChange={handleStatusFilterChange}
              >
                <option value="all">Tous les statuts</option>
                <option value="brouillon">Brouillons</option>
                <option value="publié">Publiés</option>
                <option value="archivé">Archivés</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          {loading ? (
            <div className="p-8 text-center flex justify-center items-center">
              <Loader className="animate-spin mr-2" size={20} /> Chargement...
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      {activeTab === "references" ? (
                        <>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Titre</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contenu</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Catégorie</th>
                        </>
                      ) : (
                        <>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Abréviation</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Définition</th>
                        </>
                      )}
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dernière modification</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentItems.length > 0 ? (
                      currentItems.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50">
                          {activeTab === "references" && 'title' in item ? (
                            <>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                  {getTypeLabel(item.type)}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm font-medium text-gray-900">{item.title}</div>
                              </td>
                              <td className="px-6 py-4">
                                <div className="text-sm text-gray-900 line-clamp-2">{item.content}</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-gray-900">{item.category}</div>
                              </td>
                            </>
                          ) : activeTab === "abreviations" && 'abbreviation' in item ? (
                            <>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm font-medium text-gray-900">{item.abbreviation}</div>
                              </td>
                              <td className="px-6 py-4">
                                <div className="text-sm text-gray-900">{item.definition}</div>
                              </td>
                            </>
                          ) : null}
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(item.status)}`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(item.updated_at).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleEdit(item)}
                                className="text-blue-600 hover:text-blue-900"
                                title="Modifier"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() => handleArchive(item.id)}
                                className="text-gray-600 hover:text-gray-900"
                                title="Archiver"
                              >
                                <Archive size={16} />
                              </button>
                              <button
                                onClick={() => handleDelete(item.id)}
                                className="text-red-600 hover:text-red-900"
                                title="Supprimer"
                              >
                                <Trash2 size={16} />
                              </button>
                              <button 
                                className="text-purple-600 hover:text-purple-900"
                                title="Exporter"
                              >
                                <Download size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={activeTab === "references" ? 7 : 6} className="px-6 py-24 text-center">
                          <div className="flex flex-col items-center justify-center text-gray-500">
                            <Bookmark size={48} className="mb-4 opacity-50" />
                            <p className="text-lg font-medium">
                              Aucun{activeTab === "references" ? "e référence" : "e abréviation"} trouvé{activeTab === "references" ? "e" : ""}
                            </p>
                            <p className="mt-1">Essayez de modifier votre recherche ou vos filtres</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination - seulement s'il y a des résultats */}
              {currentItems.length > 0 && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
                  <div className="text-sm text-gray-700">
                    Affichage de <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> à <span className="font-medium">
                      {Math.min(currentPage * itemsPerPage, totalItems)}
                    </span> sur <span className="font-medium">{totalItems}</span> résultats
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1 rounded-md border border-gray-300 bg-white text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`px-3 py-1 rounded-md text-sm ${
                          currentPage === page
                            ? 'bg-[#1f3c40] text-white'
                            : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                    <button
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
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

        {/* Modal pour ajouter/modifier */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800">
                  {editingItem 
                    ? `Modifier ${activeTab === "references" ? "la référence" : "l'abréviation"}` 
                    : activeTab === "references" ? "Nouvelle référence" : "Nouvelle abréviation"}
                </h2>
              </div>
              <form onSubmit={handleSubmit} className="p-6">
                {activeTab === "references" ? (
                  <>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                      <select
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                        value={formData.type}
                        onChange={(e) => setFormData({...formData, type: e.target.value as "livre" | "article" | "recommandation"})}
                      >
                        <option value="livre">Livre</option>
                        <option value="article">Article</option>
                        <option value="recommandation">Recommandation</option>
                      </select>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Titre *</label>
                      <input
                        type="text"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Contenu *</label>
                      <textarea
                        rows={4}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                        value={formData.content}
                        onChange={(e) => setFormData({...formData, content: e.target.value})}
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Abréviation *</label>
                      <input
                        type="text"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                        value={formData.abbreviation}
                        onChange={(e) => setFormData({...formData, abbreviation: e.target.value})}
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Définition *</label>
                      <textarea
                        rows={3}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                        value={formData.definition}
                        onChange={(e) => setFormData({...formData, definition: e.target.value})}
                      />
                    </div>
                  </>
                )}
                
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Statut *</label>
                  <select
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value as "brouillon" | "publié" | "archivé"})}
                  >
                    <option value="brouillon">Brouillon</option>
                    <option value="publié">Publié</option>
                    <option value="archivé">Archivé</option>
                  </select>
                </div>
                
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      setEditingItem(null);
                      setFormData({ 
                        type: "livre", 
                        title: "", 
                        content: "", 
                        abbreviation: "", 
                        definition: "", 
                        status: "brouillon", 
                        category: "" 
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
                    {editingItem ? "Modifier" : "Créer"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}