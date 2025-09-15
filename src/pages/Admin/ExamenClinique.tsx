import { useState, useEffect } from "react";
import { 
  Stethoscope, 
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
  Loader,
  Camera,
  List,
  X,
  Save,
  ArrowLeft
} from "lucide-react";
import AdminLayout from "../../components/AdminLayout";

interface ExamenCliniqueEtape {
  id?: number;
  titre: string;
  description?: string;
  items?: string[];
  input_vide?: string;
  note_libre?: number;
}

interface ExamenClinique {
  id: number;
  titre: string;
  photo?: string;
  position: "glisser" | "déposer";
  etapes: ExamenCliniqueEtape[];
  created_at: string;
  updated_at: string;
}

export default function AdminExamenClinique() {
  const [examens, setExamens] = useState<ExamenClinique[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [positionFilter, setPositionFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [showEtapesModal, setShowEtapesModal] = useState(false);
  const [selectedExamen, setSelectedExamen] = useState<ExamenClinique | null>(null);
  const [editingExamen, setEditingExamen] = useState<ExamenClinique | null>(null);
  const [editingEtape, setEditingEtape] = useState<ExamenCliniqueEtape | null>(null);
  const [editingEtapeIndex, setEditingEtapeIndex] = useState<number | null>(null);
  const [newItemForEditing, setNewItemForEditing] = useState("");
  const [formData, setFormData] = useState({
    titre: "",
    photo: "",
    position: "glisser" as "glisser" | "déposer",
    etapes: [] as ExamenCliniqueEtape[]
  });
  const [newEtape, setNewEtape] = useState({
    titre: "",
    description: "",
    items: [] as string[],
    input_vide: "",
    note_libre: 0,
    newItem: ""
  });

  const API_BASE_URL = "http://localhost:8000";

  // Récupérer les examens depuis l'API Laravel
  useEffect(() => {
    fetchExamens();
  }, [currentPage, searchTerm, positionFilter]);

  const fetchExamens = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams();

      if (searchTerm.trim() !== "") {
        queryParams.append('search', searchTerm);
      }

      if (positionFilter !== "all") {
        queryParams.append('position', positionFilter);
      }

      console.log("Requête API:", `${API_BASE_URL}/api/examens?${queryParams}`);
      
      const response = await fetch(`${API_BASE_URL}/api/examens?${queryParams}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log("Réponse API:", data);
      
      if (Array.isArray(data)) {
        setExamens(data);
        setTotalItems(data.length);
        setTotalPages(Math.ceil(data.length / itemsPerPage));
      } else {
        console.error("Format de réponse inattendu:", data);
      }
    } catch (error) {
      console.error("Erreur lors de la récupération des examens:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, positionFilter]);

  const handleEdit = (examen: ExamenClinique) => {
    setEditingExamen(examen);
    setFormData({
      titre: examen.titre,
      photo: examen.photo || "",
      position: examen.position,
      etapes: [...examen.etapes]
    });
    setShowModal(true);
  };

  const handleViewEtapes = (examen: ExamenClinique) => {
    setSelectedExamen(examen);
    setShowEtapesModal(true);
  };

  const handleEditEtape = (etape: ExamenCliniqueEtape, index: number) => {
    setEditingEtape({...etape});
    setEditingEtapeIndex(index);
  };

  const handleSaveEtape = async () => {
    if (!editingEtape || editingEtapeIndex === null || !selectedExamen) return;

    try {
      // Mettre à jour l'étape dans le selectedExamen
      const updatedEtapes = [...selectedExamen.etapes];
      updatedEtapes[editingEtapeIndex] = editingEtape;

      const response = await fetch(`${API_BASE_URL}/api/examens/${selectedExamen.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          titre: selectedExamen.titre,
          photo: selectedExamen.photo,
          position: selectedExamen.position,
          etapes: updatedEtapes
        })
      });

      if (response.ok) {
        const updatedExamen = { ...selectedExamen, etapes: updatedEtapes };
        setSelectedExamen(updatedExamen);
        
        // Mettre à jour la liste des examens
        setExamens(prev => prev.map(ex => ex.id === selectedExamen.id ? updatedExamen : ex));
        
        setEditingEtape(null);
        setEditingEtapeIndex(null);
        alert("Étape modifiée avec succès!");
      } else {
        const errorData = await response.json();
        console.error("Erreur lors de la modification:", errorData);
        alert("Erreur lors de la modification de l'étape");
      }
    } catch (error) {
      console.error("Erreur lors de la modification de l'étape:", error);
      alert("Erreur lors de la modification de l'étape");
    }
  };

  const handleDeleteEtape = async (index: number) => {
    if (!selectedExamen || !window.confirm("Êtes-vous sûr de vouloir supprimer cette étape ?")) return;

    try {
      const updatedEtapes = selectedExamen.etapes.filter((_, i) => i !== index);

      const response = await fetch(`${API_BASE_URL}/api/examens/${selectedExamen.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          titre: selectedExamen.titre,
          photo: selectedExamen.photo,
          position: selectedExamen.position,
          etapes: updatedEtapes
        })
      });

      if (response.ok) {
        const updatedExamen = { ...selectedExamen, etapes: updatedEtapes };
        setSelectedExamen(updatedExamen);
        
        // Mettre à jour la liste des examens
        setExamens(prev => prev.map(ex => ex.id === selectedExamen.id ? updatedExamen : ex));
        
        alert("Étape supprimée avec succès!");
      } else {
        console.error("Erreur lors de la suppression");
        alert("Erreur lors de la suppression de l'étape");
      }
    } catch (error) {
      console.error("Erreur lors de la suppression de l'étape:", error);
      alert("Erreur lors de la suppression de l'étape");
    }
  };

  const handleAddNewEtapeToExisting = async () => {
    if (!selectedExamen || !newEtape.titre.trim()) {
      alert("Le titre de l'étape est obligatoire");
      return;
    }

    try {
      const newEtapeData = {
        titre: newEtape.titre,
        description: newEtape.description || undefined,
        items: [...newEtape.items],
        input_vide: newEtape.input_vide || undefined,
        note_libre: newEtape.note_libre || undefined
      };

      const updatedEtapes = [...selectedExamen.etapes, newEtapeData];

      const response = await fetch(`${API_BASE_URL}/api/examens/${selectedExamen.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          titre: selectedExamen.titre,
          photo: selectedExamen.photo,
          position: selectedExamen.position,
          etapes: updatedEtapes
        })
      });

      if (response.ok) {
        const updatedExamen = { ...selectedExamen, etapes: updatedEtapes };
        setSelectedExamen(updatedExamen);
        
        // Mettre à jour la liste des examens
        setExamens(prev => prev.map(ex => ex.id === selectedExamen.id ? updatedExamen : ex));
        
        // Réinitialiser le formulaire
        setNewEtape({
          titre: "",
          description: "",
          items: [],
          input_vide: "",
          note_libre: 0,
          newItem: ""
        });
        
        alert("Étape ajoutée avec succès!");
      } else {
        const errorData = await response.json();
        console.error("Erreur lors de l'ajout:", errorData);
        alert("Erreur lors de l'ajout de l'étape");
      }
    } catch (error) {
      console.error("Erreur lors de l'ajout de l'étape:", error);
      alert("Erreur lors de l'ajout de l'étape");
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cet examen clinique ?")) {
      try {
        const response = await fetch(`${API_BASE_URL}/api/examens/${id}`, {
          method: 'DELETE'
        });
        
        if (response.ok) {
          fetchExamens();
        } else {
          console.error("Erreur lors de la suppression");
          alert("Erreur lors de la suppression de l'examen");
        }
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
        alert("Erreur lors de la suppression de l'examen");
      }
    }
  };

  const addItemToEtape = () => {
    if (newEtape.newItem.trim() && !newEtape.items.includes(newEtape.newItem.trim())) {
      setNewEtape({
        ...newEtape,
        items: [...newEtape.items, newEtape.newItem.trim()],
        newItem: ""
      });
    }
  };

  const removeItemFromEtape = (itemToRemove: string) => {
    setNewEtape({
      ...newEtape,
      items: newEtape.items.filter(item => item !== itemToRemove)
    });
  };

  const addItemToEditingEtape = () => {
    if (!editingEtape || !newItemForEditing.trim() || editingEtape.items?.includes(newItemForEditing.trim())) return;
    
    setEditingEtape({
      ...editingEtape,
      items: [...(editingEtape.items || []), newItemForEditing.trim()]
    });
    setNewItemForEditing("");
  };

  const removeItemFromEditingEtape = (itemToRemove: string) => {
    if (!editingEtape) return;
    
    setEditingEtape({
      ...editingEtape,
      items: editingEtape.items?.filter(item => item !== itemToRemove) || []
    });
  };

  const addEtapeToForm = () => {
    if (newEtape.titre.trim()) {
      setFormData({
        ...formData,
        etapes: [...formData.etapes, {
          titre: newEtape.titre,
          description: newEtape.description || undefined,
          items: [...newEtape.items],
          input_vide: newEtape.input_vide || undefined,
          note_libre: newEtape.note_libre || undefined
        }]
      });
      setNewEtape({
        titre: "",
        description: "",
        items: [],
        input_vide: "",
        note_libre: 0,
        newItem: ""
      });
    }
  };

  const removeEtapeFromForm = (index: number) => {
    setFormData({
      ...formData,
      etapes: formData.etapes.filter((_, i) => i !== index)
    });
  };

  const handleSubmit = async () => {
    if (!formData.titre.trim()) {
      alert("Le titre est obligatoire");
      return;
    }
    
    try {
      const url = editingExamen 
        ? `${API_BASE_URL}/api/examens/${editingExamen.id}`
        : `${API_BASE_URL}/api/examens`;
      
      const method = editingExamen ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          titre: formData.titre,
          photo: formData.photo || null,
          position: formData.position,
          etapes: formData.etapes
        })
      });
      
      if (response.ok) {
        setShowModal(false);
        setFormData({ 
          titre: "", 
          photo: "", 
          position: "glisser",
          etapes: []
        });
        setEditingExamen(null);
        fetchExamens();
      } else {
        const errorData = await response.json();
        console.error("Erreur lors de l'envoi des données:", errorData);
        alert("Erreur lors de l'enregistrement: " + (errorData.message || "Veuillez vérifier les données"));
      }
    } catch (error) {
      console.error("Erreur lors de l'envoi des données:", error);
      alert("Erreur lors de l'enregistrement de l'examen");
    }
  };

  const getPositionColor = (position: string) => {
    switch(position) {
      case "glisser": return "bg-blue-100 text-blue-800";
      case "déposer": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const filteredExamens = examens.filter(examen => {
    const matchesSearch = examen.titre.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPosition = positionFilter === "all" || examen.position === positionFilter;
    return matchesSearch && matchesPosition;
  });

  const paginatedExamens = filteredExamens.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const actualTotalPages = Math.ceil(filteredExamens.length / itemsPerPage);
  const actualTotalItems = filteredExamens.length;

  return (
    <AdminLayout>
      <div className="p-6">
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center">
            <Stethoscope className="mr-2" /> Examens Cliniques
          </h1>
          <button
            onClick={() => setShowModal(true)}
            className="bg-[#1f3c40] text-white px-4 py-2 rounded-lg flex items-center hover:bg-[#2a5257] transition-colors"
          >
            <Plus size={20} className="mr-2" /> Nouvel Examen
          </button>
        </div>

        {/* Filtres et recherche */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher un examen..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter size={20} className="text-gray-400" />
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                value={positionFilter}
                onChange={(e) => setPositionFilter(e.target.value)}
              >
                <option value="all">Toutes les positions</option>
                <option value="glisser">Glisser</option>
                <option value="déposer">Déposer</option>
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
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Photo</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Titre</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Position</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nb Étapes</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dernière modification</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {paginatedExamens.length > 0 ? (
                      paginatedExamens.map((examen) => (
                        <tr key={examen.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            {examen.photo ? (
                              <img src={examen.photo} alt="Photo" className="h-10 w-10 rounded-full object-cover" />
                            ) : (
                              <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                <Camera size={16} className="text-gray-400" />
                              </div>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{examen.titre}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getPositionColor(examen.position)}`}>
                              {examen.position}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <span className="flex items-center">
                              <List size={16} className="mr-1" />
                              {examen.etapes.length}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(examen.updated_at).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleViewEtapes(examen)}
                                className="text-green-600 hover:text-green-900"
                                title="Voir les étapes"
                              >
                                <Eye size={16} />
                              </button>
                              <button
                                onClick={() => handleEdit(examen)}
                                className="text-blue-600 hover:text-blue-900"
                                title="Modifier"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() => handleDelete(examen.id)}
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
                        <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">
                          {searchTerm || positionFilter !== "all" 
                            ? "Aucun examen ne correspond à vos critères de recherche" 
                            : "Aucun examen n'a été créé pour le moment"}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {paginatedExamens.length > 0 && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
                  <div className="text-sm text-gray-700">
                    Affichage de <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> à <span className="font-medium">
                      {Math.min(currentPage * itemsPerPage, actualTotalItems)}
                    </span> sur <span className="font-medium">{actualTotalItems}</span> résultats
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1 rounded-md border border-gray-300 bg-white text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    {Array.from({ length: actualTotalPages }, (_, i) => i + 1).map(page => (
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
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, actualTotalPages))}
                      disabled={currentPage === actualTotalPages}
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

        {/* Modal pour voir et modifier les étapes */}
        {showEtapesModal && selectedExamen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg w-full max-w-6xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                  <ArrowLeft 
                    className="mr-2 cursor-pointer hover:text-gray-600" 
                    onClick={() => setShowEtapesModal(false)}
                  />
                  Étapes de "{selectedExamen.titre}"
                </h2>
                <button
                  onClick={() => setShowEtapesModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Liste des étapes existantes */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-700">
                      Étapes existantes ({selectedExamen.etapes.length})
                    </h3>
                    
                    <div className="max-h-96 overflow-y-auto space-y-3">
                      {selectedExamen.etapes.map((etape, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          {editingEtapeIndex === index ? (
                            // Mode édition
                            <div className="space-y-3">
                              <input
                                type="text"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
                                value={editingEtape?.titre || ""}
                                onChange={(e) => setEditingEtape(prev => prev ? {...prev, titre: e.target.value} : null)}
                                placeholder="Titre de l'étape"
                              />
                              <textarea
                                rows={2}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
                                value={editingEtape?.description || ""}
                                onChange={(e) => setEditingEtape(prev => prev ? {...prev, description: e.target.value} : null)}
                                placeholder="Description (optionnel)"
                              />
                              <input
                                type="text"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
                                value={editingEtape?.input_vide || ""}
                                onChange={(e) => setEditingEtape(prev => prev ? {...prev, input_vide: e.target.value} : null)}
                                placeholder="Input vide (optionnel)"
                              />
                              <input
                                type="number"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
                                value={editingEtape?.note_libre || 0}
                                onChange={(e) => setEditingEtape(prev => prev ? {...prev, note_libre: parseInt(e.target.value) || 0} : null)}
                                placeholder="Note libre (optionnel)"
                              />
                              
                              {/* Gestion des items en mode édition */}
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Items</label>
                                <div className="flex flex-wrap gap-2 mb-2">
                                  {editingEtape?.items?.map((item, itemIndex) => (
                                    <span key={itemIndex} className="px-2 py-1 bg-green-100 text-green-800 text-sm rounded-full flex items-center">
                                      {item}
                                      <button
                                        type="button"
                                        onClick={() => removeItemFromEditingEtape(item)}
                                        className="ml-1 text-green-600 hover:text-green-800"
                                      >
                                        <X size={12} />
                                      </button>
                                    </span>
                                  ))}
                                </div>
                                <div className="flex">
                                  <input
                                    type="text"
                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
                                    value={newItemForEditing}
                                    onChange={(e) => setNewItemForEditing(e.target.value)}
                                    placeholder="Ajouter un item"
                                  />
                                  <button
                                    type="button"
                                    onClick={addItemToEditingEtape}
                                    className="px-4 py-2 bg-green-600 text-white rounded-r-lg hover:bg-green-700"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                              
                              <div className="flex space-x-2">
                                <button
                                  type="button"
                                  onClick={handleSaveEtape}
                                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center"
                                >
                                  <Save size={16} className="mr-1" />
                                  Sauvegarder
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingEtape(null);
                                    setEditingEtapeIndex(null);
                                    setNewItemForEditing("");
                                  }}
                                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                                >
                                  Annuler
                                </button>
                              </div>
                            </div>
                          ) : (
                            // Mode affichage
                            <div>
                              <div className="flex justify-between items-start mb-2">
                                <h4 className="font-medium text-gray-800">{etape.titre}</h4>
                                <div className="flex space-x-1">
                                  <button
                                    type="button"
                                    onClick={() => handleEditEtape(etape, index)}
                                    className="text-blue-600 hover:text-blue-800"
                                    title="Modifier"
                                  >
                                    <Edit size={16} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteEtape(index)}
                                    className="text-red-600 hover:text-red-800"
                                    title="Supprimer"
                                  >
                                    <Trash2 size={16} />
                                  </button>
                                </div>
                              </div>
                              
                              {etape.description && (
                                <p className="text-sm text-gray-600 mb-2">{etape.description}</p>
                              )}
                              
                              {etape.items && etape.items.length > 0 && (
                                <div className="mb-2">
                                  <span className="text-xs font-medium text-gray-500">Items:</span>
                                  <div className="flex flex-wrap gap-1 mt-1">
                                    {etape.items.map((item, itemIndex) => (
                                      <span key={itemIndex} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                                        {item}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                              
                              <div className="text-xs text-gray-500 space-x-4">
                                {etape.input_vide && <span>Input: {etape.input_vide}</span>}
                                {etape.note_libre && <span>Note: {etape.note_libre}</span>}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                      
                      {selectedExamen.etapes.length === 0 && (
                        <div className="text-center text-gray-500 py-8">
                          Aucune étape pour cet examen
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Ajouter une nouvelle étape */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-700">Ajouter une nouvelle étape</h3>
                    
                    <div className="space-y-3">
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
                        value={newEtape.titre}
                        onChange={(e) => setNewEtape({...newEtape, titre: e.target.value})}
                        placeholder="Titre de l'étape"
                      />
                      
                      <textarea
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
                        value={newEtape.description}
                        onChange={(e) => setNewEtape({...newEtape, description: e.target.value})}
                        placeholder="Description (optionnel)"
                      />
                      
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
                        value={newEtape.input_vide}
                        onChange={(e) => setNewEtape({...newEtape, input_vide: e.target.value})}
                        placeholder="Input vide (optionnel)"
                      />
                      
                      <input
                        type="number"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
                        value={newEtape.note_libre}
                        onChange={(e) => setNewEtape({...newEtape, note_libre: parseInt(e.target.value) || 0})}
                        placeholder="Note libre (optionnel)"
                      />
                      
                      {/* Gestion des items */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Items</label>
                        <div className="flex flex-wrap gap-2 mb-2">
                          {newEtape.items.map((item, index) => (
                            <span key={index} className="px-2 py-1 bg-green-100 text-green-800 text-sm rounded-full flex items-center">
                              {item}
                              <button
                                type="button"
                                onClick={() => removeItemFromEtape(item)}
                                className="ml-1 text-green-600 hover:text-green-800"
                              >
                                <X size={12} />
                              </button>
                            </span>
                          ))}
                        </div>
                        <div className="flex">
                          <input
                            type="text"
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
                            value={newEtape.newItem}
                            onChange={(e) => setNewEtape({...newEtape, newItem: e.target.value})}
                            placeholder="Ajouter un item"
                          />
                          <button
                            type="button"
                            onClick={addItemToEtape}
                            className="px-4 py-2 bg-green-600 text-white rounded-r-lg hover:bg-green-700"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      
                      <button
                        type="button"
                        onClick={handleAddNewEtapeToExisting}
                        className="w-full px-4 py-2 bg-[#1f3c40] text-white rounded-lg hover:bg-[#2a5257]"
                      >
                        Ajouter cette étape
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal pour ajouter/modifier un examen */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg w-full max-w-6xl max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800">
                  {editingExamen ? "Modifier l'examen clinique" : "Nouvel examen clinique"}
                </h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Informations générales */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-700">Informations générales</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Titre *</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                        value={formData.titre}
                        onChange={(e) => setFormData({...formData, titre: e.target.value})}
                        placeholder="Ex: Examen cardiovasculaire"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Photo (URL)</label>
                      <input
                        type="url"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                        value={formData.photo}
                        onChange={(e) => setFormData({...formData, photo: e.target.value})}
                        placeholder="https://exemple.com/photo.jpg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Position *</label>
                      <select
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                        value={formData.position}
                        onChange={(e) => setFormData({...formData, position: e.target.value as "glisser" | "déposer"})}
                      >
                        <option value="glisser">Glisser</option>
                        <option value="déposer">Déposer</option>
                      </select>
                    </div>

                    {/* Ajouter une nouvelle étape */}
                    <div className="border-t pt-4">
                      <h4 className="text-md font-semibold text-gray-700 mb-3">Ajouter une étape</h4>
                      <div className="space-y-3">
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                          value={newEtape.titre}
                          onChange={(e) => setNewEtape({...newEtape, titre: e.target.value})}
                          placeholder="Titre de l'étape"
                        />
                        <textarea
                          rows={2}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                          value={newEtape.description}
                          onChange={(e) => setNewEtape({...newEtape, description: e.target.value})}
                          placeholder="Description (optionnel)"
                        />
                        <input
                          type="text"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                          value={newEtape.input_vide}
                          onChange={(e) => setNewEtape({...newEtape, input_vide: e.target.value})}
                          placeholder="Input vide (optionnel)"
                        />
                        <input
                          type="number"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                          value={newEtape.note_libre}
                          onChange={(e) => setNewEtape({...newEtape, note_libre: parseInt(e.target.value) || 0})}
                          placeholder="Note libre (optionnel)"
                        />
                        
                        {/* Gestion des items */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Items</label>
                          <div className="flex flex-wrap gap-2 mb-2">
                            {newEtape.items.map((item, index) => (
                              <span key={index} className="px-2 py-1 bg-green-100 text-green-800 text-sm rounded-full flex items-center">
                                {item}
                                <button
                                  type="button"
                                  onClick={() => removeItemFromEtape(item)}
                                  className="ml-1 text-green-600 hover:text-green-800"
                                >
                                  <X size={12} />
                                </button>
                              </span>
                            ))}
                          </div>
                          <div className="flex">
                            <input
                              type="text"
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                              value={newEtape.newItem}
                              onChange={(e) => setNewEtape({...newEtape, newItem: e.target.value})}
                              placeholder="Ajouter un item"
                            />
                            <button
                              type="button"
                              onClick={addItemToEtape}
                              className="px-4 py-2 bg-green-600 text-white rounded-r-lg hover:bg-green-700"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        
                        <button
                          type="button"
                          onClick={addEtapeToForm}
                          className="w-full px-4 py-2 bg-[#1f3c40] text-white rounded-lg hover:bg-[#2a5257]"
                        >
                          Ajouter cette étape
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Liste des étapes ajoutées */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-700">Étapes ajoutées ({formData.etapes.length})</h3>
                    <div className="max-h-96 overflow-y-auto space-y-3">
                      {formData.etapes.map((etape, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-medium text-gray-800">{etape.titre}</h4>
                            <button
                              type="button"
                              onClick={() => removeEtapeFromForm(index)}
                              className="text-red-600 hover:text-red-800"
                            >
                              <X size={16} />
                            </button>
                          </div>
                          {etape.description && (
                            <p className="text-sm text-gray-600 mb-2">{etape.description}</p>
                          )}
                          {etape.items && etape.items.length > 0 && (
                            <div className="mb-2">
                              <span className="text-xs font-medium text-gray-500">Items:</span>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {etape.items.map((item, itemIndex) => (
                                  <span key={itemIndex} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                                    {item}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                          <div className="text-xs text-gray-500 space-x-4">
                            {etape.input_vide && <span>Input: {etape.input_vide}</span>}
                            {etape.note_libre && <span>Note: {etape.note_libre}</span>}
                          </div>
                        </div>
                      ))}
                      {formData.etapes.length === 0 && (
                        <div className="text-center text-gray-500 py-8">
                          Aucune étape ajoutée pour le moment
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 mt-6 pt-6 border-t">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      setEditingExamen(null);
                      setFormData({ titre: "", photo: "", position: "glisser", etapes: [] });
                      setNewEtape({ titre: "", description: "", items: [], input_vide: "", note_libre: 0, newItem: "" });
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="px-4 py-2 bg-[#1f3c40] text-white rounded-lg hover:bg-[#2a5257]"
                  >
                    {editingExamen ? "Modifier" : "Créer"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}