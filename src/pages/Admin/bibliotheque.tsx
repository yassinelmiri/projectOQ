// src/pages/Admin/bibliotheque.tsx
import { useState, useEffect } from "react";
import { 
  BookOpen, 
  Edit, 
  Trash2, 
  Plus, 
  Search,
  ChevronLeft,
  ChevronRight,
  Eye,
  Link as LinkIcon,
  FileText,
  Video,
  File
} from "lucide-react";
import AdminLayout from "../../components/AdminLayout";

interface BibliothequeItem {
  id: number;
  title: string;
  description: string;
  lien: string;
  type: "video" | "document" | "lien";
  createdAt: string;
  category: string;
}

export default function AdminBibliotheque() {
  const [items, setItems] = useState<BibliothequeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<BibliothequeItem | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    lien: "",
    type: "document" as "video" | "document" | "lien",
    category: "ophtalmologie"
  });

  // Données simulées
  useEffect(() => {
    const mockItems: BibliothequeItem[] = [
      { 
        id: 1, 
        title: "Introduction à l'ophtalmologie", 
        description: "Document complet sur les bases de l'ophtalmologie moderne", 
        lien: "https://example.com/document1.pdf", 
        type: "document", 
        createdAt: "2023-01-15", 
        category: "ophtalmologie" 
      },
      { 
        id: 2, 
        title: "Traitement de la diplopie", 
        description: "Vidéo explicative sur les méthodes de traitement de la diplopie", 
        lien: "https://youtube.com/watch?v=abc123", 
        type: "video", 
        createdAt: "2023-02-20", 
        category: "diplopie" 
      },
      { 
        id: 3, 
        title: "Guide des maladies oculaires", 
        description: "Lien vers le guide officiel des maladies oculaires", 
        lien: "https://who.int/eye-diseases", 
        type: "lien", 
        createdAt: "2023-03-10", 
        category: "reference" 
      },
      { 
        id: 4, 
        title: "Procédures chirurgicales", 
        description: "Document détaillant les procédures chirurgicales courantes", 
        lien: "https://example.com/surgery-guide.pdf", 
        type: "document", 
        createdAt: "2023-04-05", 
        category: "chirurgie" 
      },
      { 
        id: 5, 
        title: "Webinaire sur le glaucome", 
        description: "Enregistrement du webinaire sur les nouvelles approches du glaucome", 
        lien: "https://youtube.com/watch?v=def456", 
        type: "video", 
        createdAt: "2023-05-12", 
        category: "glaucome" 
      },
    ];
    setItems(mockItems);
    setLoading(false);
  }, []);

  const filteredItems = items.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

  const handleEdit = (item: BibliothequeItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      description: item.description,
      lien: item.lien,
      type: item.type,
      category: item.category
    });
    setShowModal(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cet élément ?")) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      // Mise à jour de l'élément existant
      setItems(items.map(item => 
        item.id === editingItem.id ? { ...item, ...formData } : item
      ));
    } else {
      // Ajout d'un nouvel élément
      const newItem: BibliothequeItem = {
        id: Math.max(...items.map(i => i.id)) + 1,
        ...formData,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setItems([...items, newItem]);
    }
    setShowModal(false);
    setFormData({ title: "", description: "", lien: "", type: "document", category: "ophtalmologie" });
    setEditingItem(null);
  };

  const getTypeIcon = (type: string) => {
    switch(type) {
      case "video": return <Video size={16} className="text-red-500" />;
      case "document": return <File size={16} className="text-blue-500" />;
      case "lien": return <LinkIcon size={16} className="text-green-500" />;
      default: return <FileText size={16} className="text-gray-500" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch(type) {
      case "video": return "Vidéo";
      case "document": return "Document";
      case "lien": return "Lien";
      default: return type;
    }
  };

  const getCategoryColor = (category: string) => {
    switch(category) {
      case "ophtalmologie": return "bg-blue-100 text-blue-800";
      case "diplopie": return "bg-purple-100 text-purple-800";
      case "chirurgie": return "bg-red-100 text-red-800";
      case "glaucome": return "bg-green-100 text-green-800";
      case "reference": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const openLink = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center">
            <BookOpen className="mr-2" /> Bibliothèque de Ressources
          </h1>
          <button
            onClick={() => setShowModal(true)}
            className="bg-[#1f3c40] text-white px-4 py-2 rounded-lg flex items-center hover:bg-[#2a5257] transition-colors"
          >
            <Plus size={20} className="mr-2" /> Nouvel élément
          </button>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher dans la bibliothèque..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <div className="p-8 text-center">Chargement...</div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Titre</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Catégorie</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lien</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date d'ajout</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentItems.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{item.title}</div>
                        </td>
                        <td className="px-6 py-4 max-w-xs">
                          <div className="text-sm text-gray-900 line-clamp-2">{item.description}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            {getTypeIcon(item.type)}
                            <span className="ml-2 text-sm text-gray-900">{getTypeLabel(item.type)}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getCategoryColor(item.category)}`}>
                            {item.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => openLink(item.lien)}
                            className="text-blue-600 hover:text-blue-900 text-sm flex items-center"
                            title="Ouvrir le lien"
                          >
                            <LinkIcon size={14} className="mr-1" />
                            Ouvrir
                          </button>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(item.createdAt).toLocaleDateString()}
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
                              onClick={() => handleDelete(item.id)}
                              className="text-red-600 hover:text-red-900"
                              title="Supprimer"
                            >
                              <Trash2 size={16} />
                            </button>
                            <button 
                              onClick={() => openLink(item.lien)}
                              className="text-gray-600 hover:text-gray-900"
                              title="Voir"
                            >
                              <Eye size={16} />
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
                    {Math.min(indexOfLastItem, filteredItems.length)}
                  </span> sur <span className="font-medium">{filteredItems.length}</span> résultats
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

        {/* Modal pour ajouter/modifier un élément */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800">
                  {editingItem ? "Modifier l'élément" : "Nouvel élément"}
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                  <textarea
                    required
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Lien/URL *</label>
                  <input
                    type="url"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.lien}
                    onChange={(e) => setFormData({...formData, lien: e.target.value})}
                    placeholder="https://example.com"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                  <select
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value as "video" | "document" | "lien"})}
                  >
                    <option value="document">Document</option>
                    <option value="video">Vidéo</option>
                    <option value="lien">Lien web</option>
                  </select>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie *</label>
                  <select
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                  >
                    <option value="ophtalmologie">Ophtalmologie générale</option>
                    <option value="diplopie">Diplopie</option>
                    <option value="chirurgie">Chirurgie</option>
                    <option value="glaucome">Glaucome</option>
                    <option value="reference">Référence</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      setEditingItem(null);
                      setFormData({ title: "", description: "", lien: "", type: "document", category: "ophtalmologie" });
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