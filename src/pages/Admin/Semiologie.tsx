import { useState, useEffect } from "react";
import { 
  Stethoscope, 
  Edit, 
  Trash2, 
  Plus, 
  Search,
  ChevronLeft,
  ChevronRight,
  Loader,
  Eye,
  EyeOff,
  X
} from "lucide-react";
import Layout from "../../components/AdminLayout";

interface SemiologyOption {
  id?: number;
  titre_item: string;
  description_item: string;
  technique: string[];
}

interface Semiology {
  id: number;
  titre: string;
  description: string;
  items: SemiologyOption[];
  created_at: string;
}

export default function AdminSemiology() {
  const [semiologies, setSemiologies] = useState<Semiology[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [semiologiesPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [editingSemiology, setEditingSemiology] = useState<Semiology | null>(null);
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

  const [formData, setFormData] = useState({
    titre: "",
    description: "",
    items: [{ titre_item: "", description_item: "", technique: [""] }]
  });

  const [error, setError] = useState<string | null>(null);
  const API_BASE_URL = "http://localhost:8000/api/semilogies";

  // 🔄 Charger les sémiologies depuis l'API
  useEffect(() => {
    fetchSemiologies();
  }, [currentPage, searchTerm]);

  const fetchSemiologies = async () => {
    try {
      setLoading(true);
      const url = `${API_BASE_URL}?page=${currentPage}&per_page=${semiologiesPerPage}&search=${encodeURIComponent(searchTerm)}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);

      const data = await response.json();

      // 🔹 Transformation avec parsing des techniques
      const semiologiesData = (data.data || data).map((s: any) => ({
        ...s,
        items: (s.items || []).map((item: any) => ({
          ...item,
          technique: Array.isArray(item.technique)
            ? item.technique
            : typeof item.technique === "string"
            ? JSON.parse(item.technique)
            : [],
        })),
      }));

      setSemiologies(semiologiesData);

      if (data.last_page) {
        setTotalPages(data.last_page);
        setTotalItems(data.total);
      } else {
        setTotalPages(1);
        setTotalItems(semiologiesData.length || 0);
      }
      setError(null);
    } catch (err) {
      console.error("Erreur lors du chargement des sémiologies:", err);
      setError("Impossible de charger les données. Vérifiez que le serveur Laravel est démarré.");
    } finally {
      setLoading(false);
    }
  };

  const toggleRowExpansion = (semiologyId: number) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(semiologyId)) newExpanded.delete(semiologyId);
    else newExpanded.add(semiologyId);
    setExpandedRows(newExpanded);
  };

  const handleEdit = (semiology: Semiology) => {
    setEditingSemiology(semiology);
    setFormData({
      titre: semiology.titre,
      description: semiology.description,
      items: semiology.items.length > 0 ? semiology.items.map(item => ({
        titre_item: item.titre_item,
        description_item: item.description_item,
        technique: Array.isArray(item.technique) ? item.technique : JSON.parse(item.technique)
      })) : [{ titre_item: "", description_item: "", technique: [""] }]
    });
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cette sémiologie ?")) return;

    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);
      await fetchSemiologies();
    } catch (err) {
      console.error("Erreur lors de la suppression:", err);
      setError("Erreur lors de la suppression de la sémiologie");
    }
  };

  const handleSubmit = async () => {
    const itemsValides = formData.items.filter(item => 
      item.titre_item.trim() !== "" && item.description_item.trim() !== ""
    ).map(item => ({
      ...item,
      technique: JSON.stringify(item.technique.filter(tech => tech.trim() !== ""))
    }));

    if (itemsValides.length === 0) {
      setError("Veuillez ajouter au moins un item avec titre et description");
      return;
    }

    try {
      const url = editingSemiology ? `${API_BASE_URL}/${editingSemiology.id}` : API_BASE_URL;
      const method = editingSemiology ? 'PUT' : 'POST';
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          titre: formData.titre,
          description: formData.description,
          items: itemsValides 
        })
      });
      if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);
      
      await fetchSemiologies();
      setShowModal(false);
      resetForm();
      setError(null);
    } catch (err) {
      console.error("Erreur lors de l'envoi des données:", err);
      setError("Erreur lors de la sauvegarde de la sémiologie");
    }
  };

  const resetForm = () => {
    setFormData({ 
      titre: "", 
      description: "", 
      items: [{ titre_item: "", description_item: "", technique: [""] }] 
    });
    setEditingSemiology(null);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  // Gestion des items et techniques
  const addItem = () => setFormData({...formData, items: [...formData.items, { titre_item: "", description_item: "", technique: [""] }]});
  const removeItem = (index: number) => formData.items.length > 1 && setFormData({...formData, items: formData.items.filter((_, i) => i !== index)});
  const updateItem = (index: number, field: keyof SemiologyOption, value: any) => {
    const newItems = [...formData.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setFormData({ ...formData, items: newItems });
  };
  const addTechnique = (itemIndex: number) => { const newItems = [...formData.items]; newItems[itemIndex].technique.push(""); setFormData({...formData, items: newItems}); };
  const removeTechnique = (itemIndex: number, techniqueIndex: number) => { const newItems = [...formData.items]; if(newItems[itemIndex].technique.length>1){ newItems[itemIndex].technique = newItems[itemIndex].technique.filter((_,i)=>i!==techniqueIndex); setFormData({...formData, items:newItems}); } };
  const updateTechnique = (itemIndex:number,techIndex:number,value:string)=>{ const newItems=[...formData.items]; newItems[itemIndex].technique[techIndex]=value; setFormData({...formData, items:newItems}); };
  return (
    <Layout>
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center">
            <Stethoscope className="mr-2" /> Gestion des Sémiologies
          </h1>
          <button
            onClick={() => { resetForm(); setShowModal(true); }}
            className="bg-[#1f3c40] text-white px-4 py-2 rounded-lg flex items-center hover:bg-[#2a5257] transition-colors"
          >
            <Plus size={20} className="mr-2" /> Nouvelle Sémiologie
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {/* Search */}
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher une sémiologie..."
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
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Titre</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {semiologies.length > 0 ? semiologies.map(semiology => (
                      <>
                        <tr key={semiology.id}>
                          <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                            {semiology.titre}
                          </td>
                          <td className="px-6 py-4 text-gray-600 max-w-xs">
                            <div className="truncate">{semiology.description}</div>
                          </td>
                          <td className="px-6 py-4 flex items-center">
                            <span className="text-sm text-gray-600 mr-2">
                              {semiology.items?.length || 0} item{(semiology.items?.length || 0) > 1 ? 's' : ''}
                            </span>
                            <button 
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                toggleRowExpansion(semiology.id);
                              }}
                              className="p-1 hover:bg-gray-200 rounded"
                              title={expandedRows.has(semiology.id) ? "Masquer les détails" : "Afficher les détails"}
                            >
                              {expandedRows.has(semiology.id) ? 
                                <EyeOff size={16} className="text-gray-500" /> : 
                                <Eye size={16} className="text-gray-500" />
                              }
                            </button>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                            <button 
                              onClick={() => handleEdit(semiology)} 
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <Edit size={16} />
                            </button>
                            <button 
                              onClick={() => handleDelete(semiology.id)} 
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                        {expandedRows.has(semiology.id) && (
                          <tr>
                            <td colSpan={4} className="px-6 py-4 bg-gray-50">
                              <div className="text-sm text-gray-600 mb-2 font-medium">Items disponibles:</div>
                              <div className="space-y-3">
                                {semiology.items?.map((item, index) => (
                                  <div key={index} className="bg-white p-3 rounded border">
                                    <div className="font-medium text-gray-900 mb-1">{item.titre_item}</div>
                                    <div className="text-gray-600 text-sm mb-2">{item.description_item}</div>
                                    {item.technique?.length > 0 && (
                                      <div className="flex flex-wrap gap-1">
                                        {item.technique.map((tech, techIndex) => (
                                          <span key={techIndex} className="bg-[#1f3c40] text-white px-2 py-1 rounded text-xs">
                                            {tech}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                )) || <p className="text-gray-500 italic">Aucun item disponible</p>}
                              </div>
                            </td>
                          </tr>
                        )}
                      </>
                    )) : (
                      <tr>
                        <td colSpan={4} className="px-6 py-24 text-center">
                          <div className="flex flex-col items-center justify-center text-gray-500">
                            <Stethoscope size={48} className="mb-4 opacity-50" />
                            <p className="text-lg font-medium">Aucune sémiologie trouvée</p>
                            <p className="mt-1">Essayez de modifier votre recherche</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {semiologies.length > 0 && totalPages > 1 && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
                  <div className="text-sm text-gray-700">
                    Affichage de <span className="font-medium">{(currentPage - 1) * semiologiesPerPage + 1}</span> à{' '}
                    <span className="font-medium">{Math.min(currentPage * semiologiesPerPage, totalItems)}</span> sur{' '}
                    <span className="font-medium">{totalItems}</span> résultats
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

        {/* Modal création/modification */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800">
                  {editingSemiology ? "Modifier la sémiologie" : "Nouvelle sémiologie"}
                </h2>
              </div>
              <div className="p-6">
                {/* Informations générales */}
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Informations générales</h3>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Titre</label>
                      <input 
                        type="text" 
                        required 
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent" 
                        value={formData.titre} 
                        onChange={(e) => setFormData({...formData, titre: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                      <textarea 
                        required 
                        rows={3} 
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent" 
                        value={formData.description} 
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                {/* Items */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-medium text-gray-900">Items de sémiologie</h3>
                    <button 
                      type="button" 
                      onClick={addItem} 
                      className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                    >
                      + Ajouter un item
                    </button>
                  </div>
                  <div className="space-y-4">
                    {formData.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="border border-gray-300 rounded-lg p-4">
                        <div className="flex justify-between items-center mb-3">
                          <h4 className="font-medium text-gray-900">Item {itemIndex + 1}</h4>
                          {formData.items.length > 1 && (
                            <button 
                              type="button" 
                              onClick={() => removeItem(itemIndex)} 
                              className="text-red-600 hover:text-red-800"
                            >
                              <X size={16} />
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-1 gap-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Titre de l'item</label>
                            <input 
                              type="text" 
                              placeholder={`Titre de l'item ${itemIndex + 1}`}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent" 
                              value={item.titre_item} 
                              onChange={(e) => updateItem(itemIndex, 'titre_item', e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description de l'item</label>
                            <textarea 
                              rows={2}
                              placeholder={`Description de l'item ${itemIndex + 1}`}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent" 
                              value={item.description_item} 
                              onChange={(e) => updateItem(itemIndex, 'description_item', e.target.value)}
                            />
                          </div>
                          <div>
                            <div className="flex justify-between items-center mb-2">
                              <label className="block text-sm font-medium text-gray-700">Techniques/Pourcentages</label>
                              <button 
                                type="button" 
                                onClick={() => addTechnique(itemIndex)} 
                                className="bg-blue-600 text-white px-2 py-1 rounded text-xs hover:bg-blue-700"
                              >
                                + Ajouter
                              </button>
                            </div>
                            <div className="space-y-2">
                              {item.technique.map((tech, techIndex) => (
                                <div key={techIndex} className="flex gap-2 items-center">
                                  <input 
                                    type="text" 
                                    placeholder="ex: 75%, Sensibilité élevée, etc."
                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent" 
                                    value={tech} 
                                    onChange={(e) => updateTechnique(itemIndex, techIndex, e.target.value)}
                                  />
                                  {item.technique.length > 1 && (
                                    <button 
                                      type="button" 
                                      onClick={() => removeTechnique(itemIndex, techIndex)} 
                                      className="text-red-600 hover:text-red-800 px-2 py-1"
                                    >
                                      <Trash2 size={16}/>
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end space-x-3">
                  <button 
                    type="button" 
                    onClick={() => { setShowModal(false); resetForm(); }} 
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Annuler
                  </button>
                  <button 
                    type="button" 
                    onClick={handleSubmit} 
                    className="px-4 py-2 bg-[#1f3c40] text-white rounded-lg hover:bg-[#2a5257]"
                  >
                    {editingSemiology ? "Modifier" : "Créer"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}