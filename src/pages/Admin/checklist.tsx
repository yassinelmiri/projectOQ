import { useState, useEffect } from "react";
import { 
  List, 
  Edit, 
  Trash2, 
  Plus, 
  Search,
  ChevronLeft,
  ChevronRight,
  Loader,
  Eye,
  EyeOff
} from "lucide-react";
import Layout from "../../components/AdminLayout";

interface Checklist {
  id: number;
  titre: string;
  description: string;
  choix: string[];
  created_at: string;
}

export default function AdminChecklist() {
  const [checklists, setChecklists] = useState<Checklist[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [checklistsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [editingChecklist, setEditingChecklist] = useState<Checklist | null>(null);
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

  const [formData, setFormData] = useState({
    titre: "",
    description: "",
    choix: [""]
  });

  const [error, setError] = useState<string | null>(null);
  const API_BASE_URL = "http://localhost:8000/api/checklists";

  // 🔄 Charger les checklists depuis l'API
  useEffect(() => {
    fetchChecklists();
  }, [currentPage, searchTerm]);

  const fetchChecklists = async () => {
    try {
      setLoading(true);
      const url = `${API_BASE_URL}?page=${currentPage}&per_page=${checklistsPerPage}&search=${encodeURIComponent(searchTerm)}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);

      const data = await response.json();
      setChecklists(data.data);
      setTotalPages(data.last_page);
      setTotalItems(data.total);
      setError(null);
    } catch (err) {
      console.error("Erreur lors du chargement des checklists:", err);
      setError("Impossible de charger les données. Vérifiez que le serveur Laravel est démarré.");
    } finally {
      setLoading(false);
    }
  };

  const toggleRowExpansion = (checklistId: number) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(checklistId)) newExpanded.delete(checklistId);
    else newExpanded.add(checklistId);
    setExpandedRows(newExpanded);
  };

  const handleEdit = (checklist: Checklist) => {
    setEditingChecklist(checklist);
    setFormData({
      titre: checklist.titre,
      description: checklist.description,
      choix: checklist.choix.length > 0 ? checklist.choix : [""]
    });
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cette checklist ?")) return;

    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);
      await fetchChecklists();
    } catch (err) {
      console.error("Erreur lors de la suppression:", err);
      setError("Erreur lors de la suppression de la checklist");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const choixValides = formData.choix.filter(choix => choix.trim() !== "");
    if (choixValides.length === 0) {
      setError("Veuillez ajouter au moins un choix");
      return;
    }

    try {
      const url = editingChecklist ? `${API_BASE_URL}/${editingChecklist.id}` : API_BASE_URL;
      const method = editingChecklist ? 'PUT' : 'POST';
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, choix: choixValides })
      });
      if (!response.ok) throw new Error(`Erreur HTTP: ${response.status}`);
      await fetchChecklists();
      setShowModal(false);
      setFormData({ titre: "", description: "", choix: [""] });
      setEditingChecklist(null);
      setError(null);
    } catch (err) {
      console.error("Erreur lors de l'envoi des données:", err);
      setError("Erreur lors de la sauvegarde de la checklist");
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const addChoix = () => setFormData({ ...formData, choix: [...formData.choix, ""] });
  const removeChoix = (index: number) => {
    if (formData.choix.length <= 1) return;
    const newChoix = formData.choix.filter((_, i) => i !== index);
    setFormData({ ...formData, choix: newChoix });
  };
  const updateChoix = (index: number, value: string) => {
    const newChoix = [...formData.choix];
    newChoix[index] = value;
    setFormData({ ...formData, choix: newChoix });
  };

  return (
    <Layout>
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center">
            <List className="mr-2" /> Gestion des Check-lists
          </h1>
          <button
            onClick={() => { setFormData({ titre: "", description: "", choix: [""] }); setEditingChecklist(null); setShowModal(true); }}
            className="bg-[#1f3c40] text-white px-4 py-2 rounded-lg flex items-center hover:bg-[#2a5257] transition-colors"
          >
            <Plus size={20} className="mr-2" /> Nouvelle Check-list
          </button>
        </div>

        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{error}</div>}

        {/* Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {/* Search */}
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher une check-list..."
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
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Liste des choix</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {checklists.length > 0 ? checklists.map(checklist => (
                      <>
                        <tr key={checklist.id}>
                          <td className="px-6 py-4 whitespace-nowrap">{checklist.titre}</td>
                          <td className="px-6 py-4">{checklist.description}</td>
                          <td className="px-6 py-4 flex items-center">
                            <span className="text-sm text-gray-600 mr-2">{checklist.choix.length} choix</span>
                            <button onClick={() => toggleRowExpansion(checklist.id)} className="p-1 hover:bg-gray-200 rounded">
                              {expandedRows.has(checklist.id) ? <EyeOff size={16} className="text-gray-500" /> : <Eye size={16} className="text-gray-500" />}
                            </button>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium  space-x-2">
                            <button onClick={() => handleEdit(checklist)} className="text-blue-600 hover:text-blue-900"><Edit size={16} /></button>
                            <button onClick={() => handleDelete(checklist.id)} className="text-red-600 hover:text-red-900"><Trash2 size={16} /></button>
                          </td>
                        </tr>
                        {expandedRows.has(checklist.id) && (
                          <tr>
                            <td colSpan={4} className="px-6 py-4 bg-gray-50">
                              <div className="text-sm text-gray-600 mb-2 font-medium">Choix disponibles:</div>
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
                                {checklist.choix.map((choix, index) => (
                                  <div key={index} className="bg-white p-2 rounded border text-sm">{choix}</div>
                                ))}
                              </div>
                            </td>
                          </tr>
                        )}
                      </>
                    )) : (
                      <tr>
                        <td colSpan={4} className="px-6 py-24 text-center">
                          <div className="flex flex-col items-center justify-center text-gray-500">
                            <List size={48} className="mb-4 opacity-50" />
                            <p className="text-lg font-medium">Aucune check-list trouvée</p>
                            <p className="mt-1">Essayez de modifier votre recherche</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {checklists.length > 0 && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
                  <div className="text-sm text-gray-700">
                    Affichage de <span className="font-medium">{(currentPage - 1) * checklistsPerPage + 1}</span> à <span className="font-medium">{Math.min(currentPage * checklistsPerPage, totalItems)}</span> sur <span className="font-medium">{totalItems}</span> résultats
                  </div>
                  <div className="flex space-x-2">
                    <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="px-3 py-1 rounded-md border border-gray-300 bg-white text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"><ChevronLeft size={16} /></button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                      <button key={page} onClick={() => setCurrentPage(page)} className={`px-3 py-1 rounded-md text-sm ${currentPage === page ? 'bg-[#1f3c40] text-white' : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50'}`}>{page}</button>
                    ))}
                    <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages} className="px-3 py-1 rounded-md border border-gray-300 bg-white text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"><ChevronRight size={16} /></button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal création/modification */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg w-full max-w-md">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800">{editingChecklist ? "Modifier la check-list" : "Nouvelle check-list"}</h2>
              </div>
              <form onSubmit={handleSubmit} className="p-6">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Titre</label>
                  <input type="text" required className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent" value={formData.titre} onChange={(e) => setFormData({...formData, titre: e.target.value})}/>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea required rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}/>
                </div>
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-gray-700">Liste des choix</label>
                    <button type="button" onClick={addChoix} className="bg-green-600 text-white px-2 py-1 rounded text-xs hover:bg-green-700">+ Ajouter</button>
                  </div>
                  <div className="space-y-2">
                    {formData.choix.map((choix, index) => (
                      <div key={index} className="flex gap-2 items-center">
                        <input type="text" placeholder={`Choix ${index + 1}`} className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent" value={choix} onChange={(e) => updateChoix(index, e.target.value)}/>
                        {formData.choix.length > 1 && <button type="button" onClick={() => removeChoix(index)} className="text-red-600 hover:text-red-800 px-2 py-1"><Trash2 size={16}/></button>}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-end space-x-3">
                  <button type="button" onClick={() => { setShowModal(false); setEditingChecklist(null); setFormData({ titre: "", description: "", choix: [""] }); }} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">Annuler</button>
                  <button type="submit" className="px-4 py-2 bg-[#1f3c40] text-white rounded-lg hover:bg-[#2a5257]">{editingChecklist ? "Modifier" : "Créer"}</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
