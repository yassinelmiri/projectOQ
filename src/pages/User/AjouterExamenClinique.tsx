import { useState, useEffect } from "react";
import { Save, Eye, EyeOff, Stethoscope, Check, Loader, AlertCircle, Move, MousePointer } from "lucide-react";
import Layout from '../../components/Layout';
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

interface ExamFormData {
  [etapeId: string]: {
    selectedItems: string[];
    inputVide: string;
    noteLibre: string;
    position: "glisser" | "déposer";
  };
}

export default function DoctorExamForm() {
  const [examens, setExamens] = useState<ExamenClinique[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [examFormData, setExamFormData] = useState<ExamFormData>({});
  const [visibleDescriptions, setVisibleDescriptions] = useState<Set<string>>(new Set());
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");
  const [responseOk, setResponseOk] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [selectedExamen, setSelectedExamen] = useState<ExamenClinique | null>(null);

  const API_BASE_URL = "http://localhost:8000/api/examens";

  // Données simulées pour la démonstration
  const mockExamens: ExamenClinique[] = [
    {
      id: 1,
      titre: "Examen Ophtalmologique",
      position: "glisser",
      etapes: [
        {
          id: 1,
          titre: "Étape 1 : Inspection générale",
          description: "Observation générale de l'œil et des structures périoculaires",
          items: [
            "Bord régulier avec ligne grise, orifices méibomiens punctiformes alignés, sans télangiectasie ni croûtes",
            "test 1",
            "test 2"
          ],
          input_vide: "Description de maladie",
          note_libre: 0
        },
        {
          id: 2,
          titre: "Étape 2 : Examen détaillé",
          description: "Examen approfondi avec instruments spécialisés",
          items: [
            "Rougeur conjonctivale",
            "Sécrétions anormales",
            "Œdème palpébral",
            "Anomalie pupillaire"
          ],
          input_vide: "Observations cliniques",
          note_libre: 0
        }
      ],
      created_at: "2024-01-01",
      updated_at: "2024-01-01"
    },
    {
      id: 2,
      titre: "Examen Dermatologique",
      position: "déposer",
      etapes: [
        {
          id: 3,
          titre: "Inspection cutanée",
          description: "Examen visuel et tactile de la peau",
          items: [
            "Lésion érythémateuse",
            "Desquamation",
            "Nodule palpable"
          ],
          input_vide: "Type de lésion",
          note_libre: 0
        }
      ],
      created_at: "2024-01-01",
      updated_at: "2024-01-01"
    }
  ];

  // Charger les examens depuis l'API
  useEffect(() => {
    fetchExamens();
  }, []);

  const fetchExamens = async () => {
    try {
      setLoading(true);
      setError("");
      
      // Simuler un appel API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Utiliser les données simulées
      setExamens(mockExamens);
      setError("");
    } catch (err) {
      console.error("Erreur lors du chargement des examens:", err);
      setError("Impossible de charger les données. Vérifiez que le serveur Laravel est démarré.");
    } finally {
      setLoading(false);
    }
  };

  const toggleDescription = (etapeId: string) => {
    const newVisible = new Set(visibleDescriptions);
    if (newVisible.has(etapeId)) {
      newVisible.delete(etapeId);
    } else {
      newVisible.add(etapeId);
    }
    setVisibleDescriptions(newVisible);
  };

  const handleItemChange = (etapeId: string, item: string) => {
    const currentData = examFormData[etapeId] || {
      selectedItems: [],
      inputVide: "",
      noteLibre: "",
      position: "glisser"
    };

    const selectedItems = currentData.selectedItems.includes(item)
      ? currentData.selectedItems.filter(i => i !== item)
      : [...currentData.selectedItems, item];

    setExamFormData({
      ...examFormData,
      [etapeId]: {
        ...currentData,
        selectedItems
      }
    });
  };

  const handleInputChange = (etapeId: string, field: 'inputVide' | 'noteLibre', value: string) => {
    const currentData = examFormData[etapeId] || {
      selectedItems: [],
      inputVide: "",
      noteLibre: "",
      position: "glisser"
    };

    setExamFormData({
      ...examFormData,
      [etapeId]: {
        ...currentData,
        [field]: value
      }
    });
  };

  const handlePositionChange = (etapeId: string, position: "glisser" | "déposer") => {
    const currentData = examFormData[etapeId] || {
      selectedItems: [],
      inputVide: "",
      noteLibre: "",
      position: "glisser"
    };

    setExamFormData({
      ...examFormData,
      [etapeId]: {
        ...currentData,
        position
      }
    });
  };

  const isItemSelected = (etapeId: string, item: string): boolean => {
    return examFormData[etapeId]?.selectedItems.includes(item) || false;
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");
      
      const response = await fetch("http://127.0.0.1:8000/api/exam-responses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          exam_id: selectedExamen?.id,
          responses: examFormData,
          submitted_at: new Date().toISOString()
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setResponseOk(true);
        setMessage("Examen clinique enregistré avec succès !");
        
        // Reset form
        setExamFormData({});
        setVisibleDescriptions(new Set());
      } else {
        setResponseOk(false);
        setMessage(data.message || "Une erreur est survenue lors de l'enregistrement.");
      }
      
    } catch (error) {
      console.error("Erreur:", error);
      setResponseOk(false);
      setMessage("Impossible de se connecter au serveur.");
    } finally {
      setSubmitting(false);
    }
  };

  // État de chargement initial
    if (loading) {
        
        return (
            <Layout>
      <div className="container mx-auto p-4 max-w-4xl">
        <div className="flex items-center justify-center py-20">
          <Loader className="animate-spin mr-4 text-[#1f3c40]" size={32} />
          <span className="text-[#1f3c40] text-lg">Chargement des examens...</span>
        </div>
      </div></Layout>
    );
  }

  // État d'erreur
  if (error) {
      return (
        <Layout>
      <div className="container mx-auto p-4 max-w-4xl">
        <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg flex items-center">
          <AlertCircle className="mr-3" size={24} />
          <div>
            <h3 className="font-medium">Erreur de chargement</h3>
            <p className="text-sm mt-1">{error}</p>
            <button
              onClick={fetchExamens}
              className="mt-3 bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700 transition-colors"
            >
              Réessayer
            </button>
          </div>
        </div>
      </div></Layout>
    );
  }

  // Sélection de l'examen
  if (!selectedExamen) {
      return (
        <Layout>

      <div className="container mx-auto p-4 max-w-4xl">
        {/* En-tête */}
        <div className="text-center mb-8">
          <div className="bg-[#b6d9de] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
            <Stethoscope className="text-[#1f3c40] w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-[#1f3c40] mb-2">EXAMEN CLINIQUE</h1>
          <p className="text-[#1f3c40]">Sélectionnez un examen à remplir</p>
        </div>

        {/* Liste des examens disponibles */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-[#b6d9de]">
          <h3 className="text-xl font-semibold text-[#1f3c40] mb-6">Examens disponibles</h3>
          
          {examens.length === 0 ? (
            <div className="text-center py-12">
              <Stethoscope className="mx-auto text-gray-400 mb-4" size={64} />
              <h2 className="text-2xl font-bold text-gray-600 mb-2">Aucun examen disponible</h2>
              <p className="text-gray-500">Il n'y a actuellement aucun examen configuré.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {examens.map((examen) => (
                <div
                  key={examen.id}
                  onClick={() => setSelectedExamen(examen)}
                  className="p-6 border border-[#b6d9de] rounded-xl hover:bg-[#f8fbfc] cursor-pointer transition-all duration-150 hover:shadow-md"
                >
                  <div className="flex items-center mb-3">
                    {examen.photo ? (
                      <img src={examen.photo} alt={examen.titre} className="w-12 h-12 rounded-full object-cover mr-3" />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-[#b6d9de] flex items-center justify-center mr-3">
                        <Stethoscope className="text-[#1f3c40] w-6 h-6" />
                      </div>
                    )}
                    <div>
                      <h4 className="font-semibold text-[#1f3c40]">{examen.titre}</h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        examen.position === "glisser" ? "bg-blue-100 text-blue-800" : "bg-purple-100 text-purple-800"
                      }`}>
                        {examen.position}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">
                    {examen.etapes.length} étape{examen.etapes.length > 1 ? 's' : ''}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div></Layout>
    );
  }

    return (
        <Layout>

    <div className="container mx-auto p-4 max-w-4xl">
      {/* En-tête */}
      <div className="text-center mb-8">
        <div className="bg-[#b6d9de] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
          <Stethoscope className="text-[#1f3c40] w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold text-[#1f3c40] mb-2">EXAMEN CLINIQUE</h1>
        <p className="text-[#1f3c40] mb-2">{selectedExamen.titre}</p>
        <button
          onClick={() => {
            setSelectedExamen(null);
            setExamFormData({});
            setVisibleDescriptions(new Set());
          }}
          className="text-sm text-[#1f3c40] hover:text-[#2a5257] underline"
        >
          ← Changer d'examen
        </button>
      </div>

      {/* Message */}
      {message && (
        <div
          className={`flex items-center justify-between p-4 mb-6 text-sm rounded-lg shadow-md
            ${responseOk ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
          role="alert"
        >
          <span>{message}</span>
          <button
            onClick={() => setMessage("")}
            className="ml-4 text-lg font-bold hover:text-gray-600"
          >
            ×
          </button>
        </div>
      )}

      {/* Formulaire */}
      <div className="bg-white p-8 rounded-2xl shadow-lg border border-[#b6d9de] space-y-8">
        
        {selectedExamen.etapes.map((etape, index) => {
          const etapeId = `${selectedExamen.id}-${index}`;
          const currentData = examFormData[etapeId] || {
            selectedItems: [],
            inputVide: "",
            noteLibre: "",
            position: selectedExamen.position
          };

          return (
            <div key={etapeId} className="border border-[#b6d9de] rounded-xl p-6 bg-gray-50">
              
              {/* Titre avec bouton œil */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-[#1f3c40] flex items-center">
                  <Check className="w-5 h-5 mr-2 text-[#1f3c40]" />
                  {etape.titre}
                </h3>
                
                {etape.description && (
                  <button
                    type="button"
                    onClick={() => toggleDescription(etapeId)}
                    className="flex items-center text-[#1f3c40] hover:text-[#2a5257] transition-colors duration-150 p-2 hover:bg-[#b6d9de] rounded-lg"
                    title="Voir/Masquer la description"
                  >
                    {visibleDescriptions.has(etapeId) ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                )}
              </div>

              {/* Description (conditionnelle) */}
              {etape.description && visibleDescriptions.has(etapeId) && (
                <div className="mb-6 p-4 bg-white border-l-4 border-[#1f3c40] rounded-r-lg shadow-sm">
                  <p className="text-[#1f3c40] text-sm leading-relaxed">
                    {etape.description}
                  </p>
                </div>
              )}

              {/* Sélection Position */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-[#1f3c40] mb-3">
                  Action à effectuer
                </label>
                <div className="flex space-x-4">
                  <label className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all duration-150 hover:shadow-md
                    ${currentData.position === "glisser"
                      ? "bg-[#1f3c40] text-white border-[#1f3c40] shadow-md"
                      : "bg-white text-[#1f3c40] border-[#b6d9de] hover:border-[#1f3c40]"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`position-${etapeId}`}
                      value="glisser"
                      checked={currentData.position === "glisser"}
                      onChange={() => handlePositionChange(etapeId, "glisser")}
                      className="sr-only"
                    />
                    <Move className="w-5 h-5 mr-2" />
                    <span className="font-medium">Glisser</span>
                  </label>
                  
                  <label className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all duration-150 hover:shadow-md
                    ${currentData.position === "déposer"
                      ? "bg-[#1f3c40] text-white border-[#1f3c40] shadow-md"
                      : "bg-white text-[#1f3c40] border-[#b6d9de] hover:border-[#1f3c40]"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`position-${etapeId}`}
                      value="déposer"
                      checked={currentData.position === "déposer"}
                      onChange={() => handlePositionChange(etapeId, "déposer")}
                      className="sr-only"
                    />
                    <MousePointer className="w-5 h-5 mr-2" />
                    <span className="font-medium">Déposer</span>
                  </label>
                </div>
              </div>

              {/* Items à sélectionner - MODIFIÉ POUR AFFICHAGE VERTICAL */}
              {etape.items && etape.items.length > 0 && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-[#1f3c40] mb-3">
                    Éléments observés (sélection multiple)
                  </label>
                  <div className="space-y-2">
                    {etape.items.map((item, itemIndex) => (
                      <label
                        key={`${etapeId}-${itemIndex}`}
                        className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                      >
                        <input
                          type="checkbox"
                          value={item}
                          checked={isItemSelected(etapeId, item)}
                          onChange={() => handleItemChange(etapeId, item)}
                          className="w-4 h-4 text-[#1f3c40] border-gray-300 rounded focus:ring-[#1f3c40] mr-3"
                        />
                        <span className="text-gray-700">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Champ de saisie */}
            
                  <div className="mb-4">  
                  <label className="block text-sm font-medium text-[#1f3c40] mb-2">
                  Description
                </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={currentData.inputVide}
                    onChange={(e) => handleInputChange(etapeId, 'inputVide', e.target.value)}
                    placeholder="Saisissez la Description de maladie..."
                  />
                </div>
         

              {/* Note libre */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-[#1f3c40] mb-2">
                  Note libre (optionnel)
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                  value={currentData.noteLibre}
                  onChange={(e) => handleInputChange(etapeId, 'noteLibre', e.target.value)}
                  placeholder="Ajouter une Note..."
                />
              </div>
            </div>
          );
        })}

        {/* Bouton Enregistrer */}
        <div className="text-center pt-6">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting || Object.keys(examFormData).length === 0}
            className="bg-[#1f3c40] text-white px-12 py-4 rounded-lg hover:bg-[#2a5257] transition duration-150 ease-in-out shadow-md font-medium flex items-center justify-center mx-auto disabled:opacity-50 disabled:cursor-not-allowed text-lg"
          >
            {submitting ? (
              <>
                <Loader className="animate-spin w-6 h-6 mr-3" />
                Enregistrement...
              </>
            ) : (
              <>
                <Save className="w-6 h-6 mr-3" />
                Enregistrer l'Examen
              </>
            )}
          </button>
          
          {Object.keys(examFormData).length === 0 && !submitting && (
            <p className="text-sm text-gray-500 mt-2">
              Veuillez remplir au moins une étape pour pouvoir enregistrer
            </p>
          )}
        </div>
      </div>
    </div></Layout>
  );
}