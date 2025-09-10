import { useState, useEffect } from "react";
import { 
  FileText, 
  Edit, 
  Trash2, 
  Plus, 
  Search,
  ChevronLeft,
  ChevronRight,
  Filter,
  Download,
  Archive,
  Eye,
  Loader
} from "lucide-react";
import AdminLayout from "../../components/AdminLayout";

interface Chapter {
  id: number;
  title: string;
  content: string;
  status: "brouillon" | "publié" | "archivé";
  order: number;
  is_visible: boolean;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export default function AdminObservation() {
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [editingChapter, setEditingChapter] = useState<Chapter | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    status: "brouillon" as "brouillon" | "publié" | "archivé",
    is_visible: true,
    tags: [] as string[],
    newTag: ""
  });

  const API_BASE_URL = "http://localhost:8000";

  // Récupérer les chapitres depuis l'API Laravel
  useEffect(() => {
    fetchChapters();
  }, [currentPage, searchTerm, statusFilter]);

  const fetchChapters = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        page: currentPage.toString(),
        perPage: itemsPerPage.toString(),
      });

      // Ajouter le paramètre de recherche seulement si searchTerm n'est pas vide
      if (searchTerm.trim() !== "") {
        queryParams.append('search', searchTerm);
      }

      // Ne pas envoyer le paramètre status quand c'est "all"
      if (statusFilter !== "all") {
        queryParams.append('status', statusFilter);
      }

      console.log("Requête API:", `${API_BASE_URL}/api/chapters?${queryParams}`);
      
      const response = await fetch(`${API_BASE_URL}/api/chapters?${queryParams}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log("Réponse API:", data);
      
      if (data.success) {
        setChapters(data.chapters);
        setTotalPages(data.lastPage);
        setTotalItems(data.total);
      } else {
        console.error("Erreur API:", data.message);
      }
    } catch (error) {
      console.error("Erreur lors de la récupération des chapitres:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fonction pour gérer le changement de recherche avec un délai
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
  };

  // Réinitialiser la page à 1 lors de la recherche ou du filtrage
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  const handleEdit = (chapter: Chapter) => {
    setEditingChapter(chapter);
    setFormData({
      title: chapter.title,
      content: chapter.content,
      status: chapter.status,
      is_visible: chapter.is_visible,
      tags: [...chapter.tags],
      newTag: ""
    });
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce chapitre ?")) {
      try {
        const response = await fetch(`${API_BASE_URL}/api/chapters/${id}`, {
          method: 'DELETE'
        });
        const data = await response.json();
        
        if (data.success) {
          fetchChapters(); // Rafraîchir la liste
        } else {
          console.error("Erreur lors de la suppression:", data.message);
          alert("Erreur lors de la suppression du chapitre");
        }
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Erreur lors de la suppression du chapitre");
      }
    }
  };

  const handleArchive = async (id: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/chapters/${id}/archive`, {
        method: 'PUT'
      });
      const data = await response.json();
      
      if (data.success) {
        fetchChapters(); // Rafraîchir la liste
      } else {
        console.error("Erreur lors de l'archivage:", data.message);
        alert("Erreur lors de l'archivage du chapitre");
      }
    } catch (error) {
      console.error("Erreur lors de l'archivage:", error);
      alert("Erreur lors de l'archivage du chapitre");
    }
  };

  const toggleVisibility = async (id: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/chapters/${id}/toggle-visibility`, {
        method: 'PUT'
      });
      const data = await response.json();
      
      if (data.success) {
        fetchChapters(); // Rafraîchir la liste
      } else {
        console.error("Erreur lors du changement de visibilité:", data.message);
        alert("Erreur lors du changement de visibilité");
      }
    } catch (error) {
      console.error("Erreur lors du changement de visibilité:", error);
      alert("Erreur lors du changement de visibilité");
    }
  };

  const addTag = () => {
    if (formData.newTag.trim() && !formData.tags.includes(formData.newTag.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, formData.newTag.trim()],
        newTag: ""
      });
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const url = editingChapter 
        ? `${API_BASE_URL}/api/chapters/${editingChapter.id}`
        : `${API_BASE_URL}/api/chapters`;
      
      const method = editingChapter ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          title: formData.title,
          content: formData.content,
          status: formData.status,
          is_visible: formData.is_visible,
          tags: formData.tags
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        setShowModal(false);
        setFormData({ 
          title: "", 
          content: "", 
          status: "brouillon", 
          is_visible: true, 
          tags: [], 
          newTag: "" 
        });
        setEditingChapter(null);
        fetchChapters(); // Rafraîchir la liste
      } else {
        console.error("Erreur lors de l'envoi des données:", data.message);
        alert("Erreur lors de l'enregistrement: " + (data.message || "Veuillez vérifier les données"));
      }
    } catch (error) {
      console.error("Erreur lors de l'envoi des données:", error);
      alert("Erreur lors de l'enregistrement du chapitre");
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

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center">
            <FileText className="mr-2" /> Observation - Chapitres
          </h1>
          <button
            onClick={() => setShowModal(true)}
            className="bg-[#1f3c40] text-white px-4 py-2 rounded-lg flex items-center hover:bg-[#2a5257] transition-colors"
          >
            <Plus size={20} className="mr-2" /> Nouveau Chapitre
          </button>
        </div>

        {/* Filtres et recherche */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher un chapitre..."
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
                onChange={(e) => setStatusFilter(e.target.value)}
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
           <div className="p-8 text-center flex flex-col items-center justify-center">
           <Loader className="animate-spin mb-2" size={24} />
           <span>Chargement...</span>
         </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ordre</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Titre</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contenu</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tags</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Visible</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dernière modification</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {chapters.length > 0 ? (
                      chapters.map((chapter) => (
                        <tr key={chapter.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {chapter.order}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{chapter.title}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-900 line-clamp-2">{chapter.content}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-wrap gap-1">
                              {chapter.tags.map((tag, index) => (
                                <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(chapter.status)}`}>
                              {chapter.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              chapter.is_visible ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {chapter.is_visible ? "Oui" : "Non"}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(chapter.updated_at).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleEdit(chapter)}
                                className="text-blue-600 hover:text-blue-900"
                                title="Modifier"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() => toggleVisibility(chapter.id)}
                                className="text-gray-600 hover:text-gray-900"
                                title={chapter.is_visible ? "Masquer" : "Afficher"}
                              >
                                <Eye size={16} />
                              </button>
                              <button
                                onClick={() => handleArchive(chapter.id)}
                                className="text-gray-600 hover:text-gray-900"
                                title="Archiver"
                              >
                                <Archive size={16} />
                              </button>
                              <button
                                onClick={() => handleDelete(chapter.id)}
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
                        <td colSpan={8} className="px-6 py-4 text-center text-sm text-gray-500">
                          {searchTerm || statusFilter !== "all" 
                            ? "Aucun chapitre ne correspond à vos critères de recherche" 
                            : "Aucun chapitre n'a été créé pour le moment"}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination - seulement s'il y a des résultats */}
              {chapters.length > 0 && (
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

        {/* Modal pour ajouter/modifier un chapitre */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800">
                  {editingChapter ? "Modifier le chapitre" : "Nouveau chapitre"}
                </h2>
              </div>
              <form onSubmit={handleSubmit} className="p-6">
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
                    rows={6}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.content}
                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                    placeholder="Saisissez le contenu du chapitre..."
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {formData.tags.map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full flex items-center">
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="ml-1 text-blue-600 hover:text-blue-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex">
                    <input
                      type="text"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                      value={formData.newTag}
                      onChange={(e) => setFormData({...formData, newTag: e.target.value})}
                      placeholder="Ajouter un tag"
                    />
                    <button
                      type="button"
                      onClick={addTag}
                      className="px-4 py-2 bg-[#1f3c40] text-white rounded-r-lg hover:bg-[#2a5257]"
                    >
                      Ajouter
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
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
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Visibilité</label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                      value={formData.is_visible ? "visible" : "hidden"}
                      onChange={(e) => setFormData({...formData, is_visible: e.target.value === "visible"})}
                    >
                      <option value="visible">Visible</option>
                      <option value="hidden">Masqué</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      setEditingChapter(null);
                      setFormData({ title: "", content: "", status: "brouillon", is_visible: true, tags: [], newTag: "" });
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#1f3c40] text-white rounded-lg hover:bg-[#2a5257]"
                  >
                    {editingChapter ? "Modifier" : "Créer"}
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