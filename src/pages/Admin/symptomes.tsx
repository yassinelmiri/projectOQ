// src/pages/Admin/symptomes.tsx
import { useState, useEffect } from "react";
import { 
  Activity, 
  Edit, 
  Trash2, 
  Plus, 
  Search,
  ChevronLeft,
  ChevronRight,
  Image
} from "lucide-react";
import Layout from "../../components/AdminLayout";

interface Symptome {
  id: number;
  title: string;
  description: string;
  icon: string;
  createdAt: string;
  category: string;
}

export default function AdminSymptomes() {
  const [symptomes, setSymptomes] = useState<Symptome[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [symptomesPerPage] = useState(10);
  const [showModal, setShowModal] = useState(false);
  const [editingSymptome, setEditingSymptome] = useState<Symptome | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    icon: "",
    category: "vision"
  });

  // Données simulées
  useEffect(() => {
    const mockSymptomes: Symptome[] = [
      { id: 1, title: "Diplopie", description: "Vision double", icon: "/icons/diplopie.svg", createdAt: "2023-01-15", category: "vision" },
      { id: 2, title: "Douleur oculaire", description: "Douleur dans ou autour de l'œil", icon: "/icons/douleur.svg", createdAt: "2023-02-20", category: "douleur" },
      { id: 3, title: "Œil rouge", description: "Rougeur de l'œil", icon: "/icons/oeil-rouge.svg", createdAt: "2023-03-10", category: "apparence" },
      { id: 4, title: "Baisse de vision", description: "Perte partielle ou totale de la vision", icon: "/icons/baisse-vision.svg", createdAt: "2023-04-05", category: "vision" },
      { id: 5, title: "Photophobie", description: "Sensibilité à la lumière", icon: "/icons/photophobie.svg", createdAt: "2023-05-12", category: "vision" },
    ];
    setSymptomes(mockSymptomes);
    setLoading(false);
  }, []);

  const filteredSymptomes = symptomes.filter(symptome => 
    symptome.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    symptome.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastSymptome = currentPage * symptomesPerPage;
  const indexOfFirstSymptome = indexOfLastSymptome - symptomesPerPage;
  const currentSymptomes = filteredSymptomes.slice(indexOfFirstSymptome, indexOfLastSymptome);
  const totalPages = Math.ceil(filteredSymptomes.length / symptomesPerPage);

  const handleEdit = (symptome: Symptome) => {
    setEditingSymptome(symptome);
    setFormData({
      title: symptome.title,
      description: symptome.description,
      icon: symptome.icon,
      category: symptome.category
    });
    setShowModal(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce symptôme ?")) {
      setSymptomes(symptomes.filter(symptome => symptome.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSymptome) {
      // Mise à jour du symptôme existant
      setSymptomes(symptomes.map(symptome => 
        symptome.id === editingSymptome.id ? { ...symptome, ...formData } : symptome
      ));
    } else {
      // Ajout d'un nouveau symptôme
      const newSymptome: Symptome = {
        id: Math.max(...symptomes.map(s => s.id)) + 1,
        ...formData,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setSymptomes([...symptomes, newSymptome]);
    }
    setShowModal(false);
    setFormData({ title: "", description: "", icon: "", category: "vision" });
    setEditingSymptome(null);
  };

  const getCategoryLabel = (category: string) => {
    switch(category) {
      case "vision": return "Vision";
      case "douleur": return "Douleur";
      case "apparence": return "Apparence";
      default: return category;
    }
  };

  const getCategoryColor = (category: string) => {
    switch(category) {
      case "vision": return "bg-blue-100 text-blue-800";
      case "douleur": return "bg-red-100 text-red-800";
      case "apparence": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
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
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher un symptôme..."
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
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Icône</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Titre</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Catégorie</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date de création</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentSymptomes.map((symptome) => (
                      <tr key={symptome.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                            {symptome.icon ? (
                              <img src={symptome.icon} alt={symptome.title} className="w-5 h-5" />
                            ) : (
                              <Image size={16} className="text-gray-400" />
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{symptome.title}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{symptome.description}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getCategoryColor(symptome.category)}`}>
                            {getCategoryLabel(symptome.category)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(symptome.createdAt).toLocaleDateString()}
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
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Affichage de <span className="font-medium">{indexOfFirstSymptome + 1}</span> à <span className="font-medium">
                    {Math.min(indexOfLastSymptome, filteredSymptomes.length)}
                  </span> sur <span className="font-medium">{filteredSymptomes.length}</span> résultats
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

        {/* Modal pour ajouter/modifier un symptôme */}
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Titre</label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    required
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Lien de l'icône</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.icon}
                    onChange={(e) => setFormData({...formData, icon: e.target.value})}
                    placeholder="URL de l'image"
                  />
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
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
                      setFormData({ title: "", description: "", icon: "", category: "vision" });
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