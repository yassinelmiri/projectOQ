import { useState } from "react";
import { Search, Eye, AlertTriangle, Activity, Heart, Brain, BookOpen } from "lucide-react";
import Layout from '../components/Layout';

export default function Symptoms() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSymptom, setSelectedSymptom] = useState<string | null>(null);

  const symptoms = [
    {
      id: 1,
      name: "Diplopie",
      icon: Eye,
      description: "Vision double - perception de deux images d'un seul objet",
      categories: ["Neurologique", "Oculaire", "Musculaire"]
    },
    {
      id: 2,
      name: "Douleur oculaire",
      icon: AlertTriangle,
      description: "Douleur localisée au niveau de l'œil ou de la région péri-oculaire",
      categories: ["Inflammatoire", "Traumatique", "Infectieux"]
    },
    {
      id: 3,
      name: "Œil rouge",
      icon: Heart,
      description: "Rougeur anormale de la conjonctive ou de la sclère",
      categories: ["Inflammatoire", "Infectieux", "Allergique"]
    },
    {
      id: 4,
      name: "Baisse d'acuité visuelle",
      icon: Activity,
      description: "Diminution de la capacité à percevoir les détails",
      categories: ["Rétinien", "Cornéen", "Cristallin"]
    },
    {
      id: 5,
      name: "Photophobie",
      icon: Eye,
      description: "Sensibilité anormale à la lumière",
      categories: ["Inflammatoire", "Neurologique", "Médicamenteux"]
    },
    {
      id: 6,
      name: "Céphalées",
      icon: Brain,
      description: "Douleurs localisées au niveau de la tête",
      categories: ["Neurologique", "Vasculaire", "Tension"]
    }
  ];

  const filteredSymptoms = symptoms.filter(symptom =>
    symptom.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    symptom.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    symptom.categories.some(cat => cat.toLowerCase().includes(searchQuery.toLowerCase()))
  );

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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Liste des symptômes */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-[#1f3c40] mb-6">Symptômes Fréquents</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredSymptoms.map((symptom) => (
                <div
                  key={symptom.id}
                  className={`bg-white p-6 rounded-2xl shadow-sm border border-[#b6d9de] hover:shadow-md transition cursor-pointer ${
                    selectedSymptom === symptom.name ? 'ring-2 ring-[#1f3c40]' : ''
                  }`}
                  onClick={() => setSelectedSymptom(symptom.name)}
                >
                  <div className="flex items-start mb-4">
                    <div className="bg-[#b6d9de] p-3 rounded-lg mr-4">
                      <symptom.icon className="text-[#1f3c40] w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#1f3c40]">{symptom.name}</h3>
                      <p className="text-sm text-gray-600 mt-1">{symptom.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {symptom.categories.map((category, index) => (
                      <span
                        key={index}
                        className="bg-[#f4fafa] text-[#1f3c40] text-xs px-3 py-1 rounded-full"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {filteredSymptoms.length === 0 && (
              <div className="text-center py-12">
                <BookOpen className="w-12 h-12 text-[#b6d9de] mx-auto mb-4" />
                <p className="text-[#1f3c40]">Aucun symptôme trouvé pour "{searchQuery}"</p>
              </div>
            )}
          </div>

          {/* Détails du symptôme sélectionné */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-[#1f3c40] mb-6">Détails du Symptôme</h2>
            
            {selectedSymptom ? (
              <div className="bg-[#f4fafa] p-6 rounded-2xl shadow-sm">
                <h3 className="text-xl font-semibold text-[#1f3c40] mb-4">{selectedSymptom}</h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-[#1f3c40] mb-2">Description</h4>
                    <p className="text-sm text-[#1f3c40]">
                      {symptoms.find(s => s.name === selectedSymptom)?.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#1f3c40] mb-2">Causes Possibles</h4>
                    <ul className="text-sm text-[#1f3c40] space-y-1">
                      <li>• Troubles neurologiques</li>
                      <li>• Pathologies musculaires</li>
                      <li>• Affections oculaires</li>
                      <li>• Effets secondaires médicamenteux</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#1f3c40] mb-2">Examens Recommandés</h4>
                    <ul className="text-sm text-[#1f3c40] space-y-1">
                      <li>• Examen ophtalmologique complet</li>
                      <li>• Test de motilité oculaire</li>
                      <li>• Imagerie cérébrale</li>
                      <li>• Bilan sanguin</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#1f3c40] mb-2">Urgence</h4>
                    <span className="inline-block bg-red-100 text-red-800 text-xs px-3 py-1 rounded-full">
                      Consultation rapide recommandée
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