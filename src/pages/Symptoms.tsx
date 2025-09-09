import { useState, useEffect } from "react";
import { 
  Search, 
  Eye, 
  AlertTriangle, 
  Activity, 
  Heart, 
  Brain, 
  BookOpen, 
  Loader,
  ImageIcon // Icône de fallback
} from "lucide-react";
import Layout from '../components/Layout';

interface Symptom {
  id: number;
  title: string;
  description: string;
  icon: string; // URL de l'icône
  category: string;
  created_at: string;
}

interface SymptomDetail {
  name: string;
  iconUrl: string;
  description: string;
  categories: string[];
  causes?: string[];
  exams?: string[];
  urgency?: string;
}

export default function Symptoms() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSymptom, setSelectedSymptom] = useState<SymptomDetail | null>(null);
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  const API_BASE_URL = "http://127.0.0.1:8000";

  // Charger les symptômes depuis l'API
  useEffect(() => {
    const fetchSymptoms = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/api/symptomes`);
        
        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data = await response.json();
        setSymptoms(data.data || data); // S'adapte aux deux formats de réponse
        setError(null);
      } catch (error) {
        console.error("Erreur lors du chargement des symptômes:", error);
        setError("Impossible de charger les symptômes. Vérifiez la connexion au serveur.");
      } finally {
        setLoading(false);
      }
    };

    fetchSymptoms();
  }, []);

  // Gestionnaire d'erreur pour les images
  const handleImageError = (id: number) => {
    setImageErrors(prev => new Set(prev).add(id));
  };

  // Réinitialiser les erreurs d'image quand les données changent
  useEffect(() => {
    setImageErrors(new Set());
  }, [symptoms]);

  // Transformer les données API en format d'affichage
  const getSymptomDetails = (symptom: Symptom): SymptomDetail => {
    return {
      name: symptom.title,
      iconUrl: symptom.icon,
      description: symptom.description,
      categories: [symptom.category],
      causes: [
        "Troubles neurologiques",
        "Pathologies musculaires", 
        "Affections oculaires",
        "Effets secondaires médicamenteux"
      ],
      exams: [
        "Examen ophtalmologique complet",
        "Test de motilité oculaire",
        "Imagerie cérébrale", 
        "Bilan sanguin"
      ],
      urgency: "Consultation rapide recommandée"
    };
  };

  const filteredSymptoms = symptoms.filter(symptom =>
    symptom.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    symptom.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    symptom.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSymptomClick = (symptom: Symptom) => {
    setSelectedSymptom(getSymptomDetails(symptom));
  };

  return (
    <Layout>
      <div className="container mx-auto p-4 max-w-6xl">
        {/* En-tête */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#1f3c40] mb-4">Symptômes Oculaires</h1>
          <p className="text-lg text-[#1f3c40] max-w-2xl mx-auto">
            Explorez la base de données complète des symptômes oculaires et leurs caractéristiques
          </p>
        </div>

        {/* Barre de recherche */}
        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#1f3c40] w-5 h-5" />
          <input
            type="text"
            placeholder="Rechercher un symptôme..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
          />
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Liste des symptômes */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-[#1f3c40] mb-6">Symptômes Fréquents</h2>
            
            {loading ? (
              <div className="text-center py-12">
                <Loader className="animate-spin w-12 h-12 text-[#b6d9de] mx-auto mb-4" />
                <p className="text-[#1f3c40]">Chargement des symptômes...</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredSymptoms.map((symptom) => {
                    const symptomDetail = getSymptomDetails(symptom);
                    return (
                      <div
                        key={symptom.id}
                        className={`bg-white p-6 rounded-2xl shadow-sm border border-[#b6d9de] hover:shadow-md transition cursor-pointer ${
                          selectedSymptom?.name === symptom.title ? 'ring-2 ring-[#1f3c40]' : ''
                        }`}
                        onClick={() => handleSymptomClick(symptom)}
                      >
                        <div className="flex items-start mb-4">
                          <div className="bg-[#b6d9de] p-3 rounded-lg mr-4 flex items-center justify-center w-12 h-12">
                            {symptom.icon && !imageErrors.has(symptom.id) ? (
                              <img
                                src={symptom.icon}
                                alt={symptom.title}
                                className="w-6 h-6 object-contain"
                                onError={() => handleImageError(symptom.id)}
                              />
                            ) : (
                              <ImageIcon className="text-[#1f3c40] w-6 h-6" />
                            )}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-[#1f3c40]">{symptom.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">{symptom.description}</p>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-2">
                          {symptomDetail.categories.map((category, index) => (
                            <span
                              key={index}
                              className="bg-[#f4fafa] text-[#1f3c40] text-xs px-3 py-1 rounded-full"
                            >
                              {category}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {filteredSymptoms.length === 0 && !loading && (
                  <div className="text-center py-12">
                    <BookOpen className="w-12 h-12 text-[#b6d9de] mx-auto mb-4" />
                    <p className="text-[#1f3c40]">Aucun symptôme trouvé pour "{searchQuery}"</p>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Détails du symptôme sélectionné */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-[#1f3c40] mb-6">Détails du Symptôme</h2>
            
            {selectedSymptom ? (
              <div className="bg-[#f4fafa] p-6 rounded-2xl shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="bg-[#b6d9de] p-2 rounded-lg mr-3 flex items-center justify-center w-10 h-10">
                    {selectedSymptom.iconUrl ? (
                      <img
                        src={selectedSymptom.iconUrl}
                        alt={selectedSymptom.name}
                        className="w-5 h-5 object-contain"
                      />
                    ) : (
                      <ImageIcon className="text-[#1f3c40] w-5 h-5" />
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-[#1f3c40]">{selectedSymptom.name}</h3>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-[#1f3c40] mb-2">Description</h4>
                    <p className="text-sm text-[#1f3c40]">
                      {selectedSymptom.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#1f3c40] mb-2">Causes Possibles</h4>
                    <ul className="text-sm text-[#1f3c40] space-y-1">
                      {selectedSymptom.causes?.map((cause, index) => (
                        <li key={index}>• {cause}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#1f3c40] mb-2">Examens Recommandés</h4>
                    <ul className="text-sm text-[#1f3c40] space-y-1">
                      {selectedSymptom.exams?.map((exam, index) => (
                        <li key={index}>• {exam}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#1f3c40] mb-2">Urgence</h4>
                    <span className="inline-block bg-red-100 text-red-800 text-xs px-3 py-1 rounded-full">
                      {selectedSymptom.urgency}
                    </span>
                  </div>
                </div>

                <button className="w-full mt-6 bg-[#1f3c40] text-white py-2 px-4 rounded-lg hover:bg-[#2a5257] transition">
                  Voir la fiche complète
                </button>
              </div>
            ) : (
              <div className="bg-[#f4fafa] p-6 rounded-2xl shadow-sm text-center">
                <Eye className="w-12 h-12 text-[#b6d9de] mx-auto mb-4" />
                <p className="text-[#1f3c40]">Sélectionnez un symptôme pour voir les détails</p>
              </div>
            )}
          </div>
        </div>

        {/* Guide des urgences */}
        <div className="mt-12 bg-red-50 p-6 rounded-2xl border border-red-200">
          <h2 className="text-xl font-bold text-red-800 mb-4">⚠️ Urgences Ophtalmologiques</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-red-800 mb-2">Symptômes nécessitant une consultation immédiate :</h3>
              <ul className="text-sm text-red-700 space-y-1">
                <li>• Perte brutale de la vision</li>
                <li>• Douleur oculaire intense</li>
                <li>• Trauma oculaire récent</li>
                <li>• Apparition de corps flottants</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-red-800 mb-2">Contact d'urgence :</h3>
              <p className="text-sm text-red-700">
                Service d'ophtalmologie - Hôpital Universitaire<br />
                📞 <strong>15</strong> (SAMU) ou <strong>112</strong> (urgence européenne)
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}