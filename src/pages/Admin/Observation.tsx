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
  GripVertical,
  Eye
} from "lucide-react";
import AdminLayout from "../../components/AdminLayout";

interface Chapter {
  id: number;
  title: string;
  content: string;
  status: "brouillon" | "publié" | "archivé";
  order: number;
  isVisible: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export default function AdminObservation() {
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [showModal, setShowModal] = useState(false);
  const [editingChapter, setEditingChapter] = useState<Chapter | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    status: "brouillon" as "brouillon" | "publié" | "archivé",
    isVisible: true,
    tags: [] as string[],
    newTag: ""
  });

  // Données simulées
  useEffect(() => {
    const mockChapters: Chapter[] = [
      { 
        id: 1, 
        title: "Motif de consultation", 
        content: "Décrire le motif principal de consultation du patient", 
        status: "publié", 
        order: 1,
        isVisible: true,
        tags: ["interrogatoire", "motif"],
        createdAt: "2023-10-15",
        updatedAt: "2023-10-20"
      },
      { 
        id: 2, 
        title: "Antécédents", 
        content: "Renseigner les antécédents médicaux, chirurgicaux et familiaux", 
        status: "brouillon", 
        order: 2,
        isVisible: true,
        tags: ["historique", "ATCD"],
        createdAt: "2023-10-18",
        updatedAt: "2023-10-22"
      },
      { 
        id: 3, 
        title: "Traitements en cours", 
        content: "Liste des médicaments et traitements actuels", 
        status: "publié", 
        order: 3,
        isVisible: true,
        tags: ["médicaments", "traitement"],
        createdAt: "2023-10-10",
        updatedAt: "2023-10-25"
      },
    ];
    setChapters(mockChapters);
    setLoading(false);
  }, []);

  const filteredChapters = chapters.filter(chapter => 
    (chapter.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
     chapter.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
     chapter.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))) &&
    (statusFilter === "all" || chapter.status === statusFilter)
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredChapters.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredChapters.length / itemsPerPage);

  const handleEdit = (chapter: Chapter) => {
    setEditingChapter(chapter);
    setFormData({
      title: chapter.title,
      content: chapter.content,
      status: chapter.status,
      isVisible: chapter.isVisible,
      tags: [...chapter.tags],
      newTag: ""
    });
    setShowModal(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce chapitre ?")) {
      setChapters(chapters.filter(chapter => chapter.id !== id));
    }
  };

  const handleArchive = (id: number) => {
    setChapters(chapters.map(chapter => 
      chapter.id === id ? { ...chapter, status: "archivé" } : chapter
    ));
  };

  const toggleVisibility = (id: number) => {
    setChapters(chapters.map(chapter => 
      chapter.id === id ? { ...chapter, isVisible: !chapter.isVisible } : chapter
    ));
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingChapter) {
      // Mise à jour du chapitre existant
      setChapters(chapters.map(chapter => 
        chapter.id === editingChapter.id ? { 
          ...chapter, 
          title: formData.title,
          content: formData.content,
          status: formData.status,
          isVisible: formData.isVisible,
          tags: formData.tags,
          updatedAt: new Date().toISOString().split('T')[0]
        } : chapter
      ));
    } else {
      // Ajout d'un nouveau chapitre
      const newChapter: Chapter = {
        id: Math.max(...chapters.map(c => c.id)) + 1,
        title: formData.title,
        content: formData.content,
        status: formData.status,
        order: chapters.length + 1,
        isVisible: formData.isVisible,
        tags: formData.tags,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      };
      setChapters([...chapters, newChapter]);
    }
    setShowModal(false);
    setFormData({ title: "", content: "", status: "brouillon", isVisible: true, tags: [], newTag: "" });
    setEditingChapter(null);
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
                onChange={(e) => setSearchTerm(e.target.value)}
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
            <div className="p-8 text-center">Chargement...</div>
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
                    {currentItems.map((chapter) => (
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
                            chapter.isVisible ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {chapter.isVisible ? "Oui" : "Non"}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(chapter.updatedAt).toLocaleDateString()}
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
                              title={chapter.isVisible ? "Masquer" : "Afficher"}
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
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Affichage de <span className="font-medium">{indexOfFirstItem + 1}</span> à <span className="font-medium">
                    {Math.min(indexOfLastItem, filteredChapters.length)}
                  </span> sur <span className="font-medium">{filteredChapters.length}</span> résultats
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
                      value={formData.isVisible ? "visible" : "hidden"}
                      onChange={(e) => setFormData({...formData, isVisible: e.target.value === "visible"})}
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
                      setFormData({ title: "", content: "", status: "brouillon", isVisible: true, tags: [], newTag: "" });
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