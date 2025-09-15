import { useState, useEffect } from "react";
import { Save, Eye, EyeOff, List, Check, Loader, AlertCircle } from "lucide-react";
import Layout from '../../components/Layout';
import { useNavigate } from "react-router-dom";

interface ChecklistOption {
  id: string;
  label: string;
  value: string;
}

interface ChecklistCategory {
  id: number;
  titre: string;
  description: string;
  choix: string[];
  multiple?: boolean; // Sera déterminé côté client
}

interface ChecklistData {
  [categoryId: string]: string[] | string;
}

export default function ChecklistForm() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<ChecklistCategory[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [checklistData, setChecklistData] = useState<ChecklistData>({});
  const [visibleDescriptions, setVisibleDescriptions] = useState<Set<string>>(new Set());
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");
  const [responseOk, setResponseOk] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const API_BASE_URL = "http://localhost:8000/api/checklists";

  // Charger les checklists depuis l'API
  useEffect(() => {
    fetchChecklists();
  }, []);

  const fetchChecklists = async () => {
    try {
      setLoading(true);
      setError("");
      
      const response = await fetch(`${API_BASE_URL}?per_page=100`); // Récupérer toutes les checklists
      
      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      const data = await response.json();
      
      // Transformer les données API en format utilisable
      const transformedCategories: ChecklistCategory[] = data.data.map((checklist: any) => ({
        id: checklist.id,
        titre: checklist.titre,
        description: checklist.description,
        choix: checklist.choix || [],
        // Déterminer si la sélection multiple est autorisée (vous pouvez ajuster cette logique)
        multiple: checklist.choix && checklist.choix.length > 3 // Par exemple, plus de 3 choix = sélection multiple
      }));

      setCategories(transformedCategories);
      setError("");
    } catch (err) {
      console.error("Erreur lors du chargement des checklists:", err);
      setError("Impossible de charger les données. Vérifiez que le serveur Laravel est démarré.");
    } finally {
      setLoading(false);
    }
  };

  const toggleDescription = (categoryId: string) => {
    const newVisible = new Set(visibleDescriptions);
    if (newVisible.has(categoryId)) {
      newVisible.delete(categoryId);
    } else {
      newVisible.add(categoryId);
    }
    setVisibleDescriptions(newVisible);
  };

  const handleOptionChange = (categoryId: string, optionValue: string, category: ChecklistCategory) => {
    if (category.multiple) {
      // Sélection multiple
      const currentValues = (checklistData[categoryId] as string[]) || [];
      const newValues = currentValues.includes(optionValue)
        ? currentValues.filter(v => v !== optionValue)
        : [...currentValues, optionValue];
      
      setChecklistData({
        ...checklistData,
        [categoryId]: newValues
      });
    } else {
      // Sélection unique
      setChecklistData({
        ...checklistData,
        [categoryId]: optionValue
      });
    }
  };

  const isOptionSelected = (categoryId: string, optionValue: string, category: ChecklistCategory): boolean => {
    if (category.multiple) {
      const values = (checklistData[categoryId] as string[]) || [];
      return values.includes(optionValue);
    } else {
      return checklistData[categoryId] === optionValue;
    }
  };

  const handleSubmit = async () => {navigate("/AjouterExamenClinique");
    setSubmitting(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");
      
      const response = await fetch("http://127.0.0.1:8000/api/checklist-responses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          responses: checklistData,
          submitted_at: new Date().toISOString()
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setResponseOk(true);
        setMessage("Check-list enregistrée avec succès !");
        
         navigate("/AjouterChecklist");
        // Reset form
        setChecklistData({});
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
            <span className="text-[#1f3c40] text-lg">Chargement des checklists...</span>
          </div>
        </div>
      </Layout>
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
                onClick={fetchChecklists}
                className="mt-3 bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700 transition-colors"
              >
                Réessayer
              </button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // Aucune checklist trouvée
  if (categories.length === 0) {
    return (
      <Layout>
        <div className="container mx-auto p-4 max-w-4xl">
          <div className="text-center py-20">
            <List className="mx-auto text-gray-400 mb-4" size={64} />
            <h2 className="text-2xl font-bold text-gray-600 mb-2">Aucune checklist disponible</h2>
            <p className="text-gray-500 mb-6">Il n'y a actuellement aucune checklist configurée dans le système.</p>
            <button
              onClick={fetchChecklists}
              className="bg-[#1f3c40] text-white px-6 py-3 rounded-lg hover:bg-[#2a5257] transition-colors"
            >
              Actualiser
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto p-4 max-w-4xl">
        {/* En-tête */}
        <div className="text-center mb-8">
          <div className="bg-[#b6d9de] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
            <List className="text-[#1f3c40] w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-[#1f3c40] mb-2">CHECK-LIST MÉDICALE</h1>
          <p className="text-[#1f3c40]">Sélectionnez les éléments appropriés pour chaque catégorie</p>
          <div className="mt-2 text-sm text-gray-600">
            {categories.length} checklist{categories.length > 1 ? 's' : ''} disponible{categories.length > 1 ? 's' : ''}
          </div>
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
          
          {categories.map((category) => (
            <div key={category.id} className="border border-[#b6d9de] rounded-xl p-6 bg-gray-50">
              
              {/* Titre avec bouton œil */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-[#1f3c40] flex items-center">
                  <Check className="w-5 h-5 mr-2 text-[#1f3c40]" />
                  {category.titre}
                  {category.multiple && (
                    <span className="ml-2 text-sm bg-[#b6d9de] text-[#1f3c40] px-2 py-1 rounded-full">
                      Multiple
                    </span>
                  )}
                </h3>
                
                <button
                  type="button"
                  onClick={() => toggleDescription(category.id.toString())}
                  className="flex items-center text-[#1f3c40] hover:text-[#2a5257] transition-colors duration-150 p-2 hover:bg-[#b6d9de] rounded-lg"
                  title="Voir/Masquer la description"
                >
                  {visibleDescriptions.has(category.id.toString()) ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>

              {/* Description (conditionnelle) */}
              {visibleDescriptions.has(category.id.toString()) && (
                <div className="mb-6 p-4 bg-white border-l-4 border-[#1f3c40] rounded-r-lg shadow-sm">
                  <p className="text-[#1f3c40] text-sm leading-relaxed">
                    {category.description}
                  </p>
                </div>
              )}

              {/* Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {category.choix.map((choix, index) => (
                  <label
                    key={`${category.id}-${index}`}
                    className={`flex items-center p-3 rounded-lg border cursor-pointer transition-all duration-150 hover:shadow-md
                      ${isOptionSelected(category.id.toString(), choix, category)
                        ? "bg-[#1f3c40] text-white border-[#1f3c40] shadow-md"
                        : "bg-white text-[#1f3c40] border-[#b6d9de] hover:border-[#1f3c40]"
                      }`}
                  >
                    <input
                      type={category.multiple ? "checkbox" : "radio"}
                      name={category.id.toString()}
                      value={choix}
                      checked={isOptionSelected(category.id.toString(), choix, category)}
                      onChange={() => handleOptionChange(category.id.toString(), choix, category)}
                      className="sr-only"
                    />
                    <div className={`w-4 h-4 rounded ${category.multiple ? 'rounded-sm' : 'rounded-full'} border-2 mr-3 flex items-center justify-center
                      ${isOptionSelected(category.id.toString(), choix, category)
                        ? "bg-white border-white"
                        : "bg-transparent border-current"
                      }`}
                    >
                      {isOptionSelected(category.id.toString(), choix, category) && (
                        <Check className="w-3 h-3 text-[#1f3c40]" />
                      )}
                    </div>
                    <span className="font-medium">{choix}</span>
                  </label>
                ))}
              </div>

              {/* Message si aucun choix */}
              {(!category.choix || category.choix.length === 0) && (
                <div className="text-center py-8 text-gray-500">
                  <List className="mx-auto mb-2 opacity-50" size={32} />
                  <p>Aucun choix disponible pour cette catégorie</p>
                </div>
              )}
            </div>
          ))}

          {/* Bouton Enregistrer */}
          <div className="text-center pt-6">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={submitting || Object.keys(checklistData).length === 0}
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
                  Enregistrer la Check-list
                </>
              )}
            </button>
            
            {Object.keys(checklistData).length === 0 && !submitting && (
              <p className="text-sm text-gray-500 mt-2">
                Veuillez sélectionner au moins un élément pour pouvoir enregistrer
              </p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}