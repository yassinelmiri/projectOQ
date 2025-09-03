import { useState } from "react";
import { Search, Book, BookOpen, Download, ExternalLink, FileText, Calendar } from "lucide-react";
import Layout from '../components/Layout';

export default function References() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("tous");

  const references = [
    {
      id: 1,
      title: "Guide de prise en charge de la diplopie",
      author: "Dr. Ahmed El Fassi",
      category: "guides",
      date: "2024-03-15",
      type: "PDF",
      pages: 45,
      description: "Protocole complet pour le diagnostic et traitement des diplopies",
      downloadUrl: "#"
    },
    {
      id: 2,
      title: "Atlas d'ophtalmologie clinique",
      author: "Pr. Marie Dupont",
      category: "atlas",
      date: "2023-11-20",
      type: "Livre",
      pages: 320,
      description: "Atlas illustré des pathologies oculaires courantes",
      downloadUrl: "#"
    },
    {
      id: 3,
      title: "Recommandations SFORL 2024",
      author: "Société Française d'ORL",
      category: "recommandations",
      date: "2024-01-10",
      type: "PDF",
      pages: 28,
      description: "Recommandations officielles pour la pratique ophtalmologique",
      downloadUrl: "#"
    },
    {
      id: 4,
      title: "Journal of Ophthalmology",
      author: "Multiple auteurs",
      category: "articles",
      date: "2024-02-28",
      type: "Article",
      pages: 12,
      description: "Étude sur les nouvelles techniques de chirurgie réfractive",
      downloadUrl: "#"
    },
    {
      id: 5,
      title: "Pharmacopée ophtalmologique",
      author: "Dr. Jean Martin",
      category: "guides",
      date: "2023-09-05",
      type: "PDF",
      pages: 89,
      description: "Guide complet des médicaments en ophtalmologie",
      downloadUrl: "#"
    },
    {
      id: 6,
      title: "Cas cliniques - Neuro-ophtalmologie",
      author: "Dr. Sophie Leroy",
      category: "cas-cliniques",
      date: "2024-03-01",
      type: "PDF",
      pages: 67,
      description: "Collection de cas complexes en neuro-ophtalmologie",
      downloadUrl: "#"
    }
  ];

  const categories = [
    { id: "tous", name: "Toutes les catégories", count: references.length },
    { id: "guides", name: "Guides pratiques", count: references.filter(r => r.category === "guides").length },
    { id: "articles", name: "Articles scientifiques", count: references.filter(r => r.category === "articles").length },
    { id: "recommandations", name: "Recommandations", count: references.filter(r => r.category === "recommandations").length },
    { id: "atlas", name: "Atlas", count: references.filter(r => r.category === "atlas").length },
    { id: "cas-cliniques", name: "Cas cliniques", count: references.filter(r => r.category === "cas-cliniques").length }
  ];

  const filteredReferences = references.filter(ref => {
    const matchesSearch = ref.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ref.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         ref.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "tous" || ref.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryColor = (category: string) => {
    const colors = {
      guides: "bg-blue-100 text-blue-800",
      articles: "bg-green-100 text-green-800",
      recommandations: "bg-purple-100 text-purple-800",
      atlas: "bg-orange-100 text-orange-800",
      "cas-cliniques": "bg-pink-100 text-pink-800"
    };
    return colors[category as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  return (
    <Layout>
      <div className="container mx-auto p-4 max-w-6xl">
        {/* En-tête */}
        <div className="text-center mb-8">
          <div className="bg-[#b6d9de] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Book className="text-[#1f3c40] w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-[#1f3c40] mb-2">Bibliothèque de Références</h1>
          <p className="text-lg text-[#1f3c40] max-w-2xl mx-auto">
            Ressources documentaires et guides pratiques pour les professionnels de santé oculaire
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filtres */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#b6d9de] sticky top-4">
              <h2 className="text-xl font-semibold text-[#1f3c40] mb-4">Catégories</h2>
              
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left p-3 rounded-lg transition ${
                      selectedCategory === category.id
                        ? 'bg-[#1f3c40] text-white'
                        : 'bg-[#f4fafa] text-[#1f3c40] hover:bg-[#b6d9de]'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-sm">{category.name}</span>
                      <span className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded-full">
                        {category.count}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-[#b6d9de]">
                <h3 className="font-semibold text-[#1f3c40] mb-3">Derniers ajouts</h3>
                <div className="space-y-2">
                  {references.slice(0, 3).map((ref) => (
                    <div key={ref.id} className="text-sm text-[#1f3c40] p-2 bg-[#f4fafa] rounded">
                      {ref.title}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Liste des références */}
          <div className="lg:col-span-3">
            {/* Barre de recherche */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#1f3c40] w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher une référence..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
              />
            </div>

            {/* Résultats */}
            <div className="grid grid-cols-1 gap-6">
              {filteredReferences.map((ref) => (
                <div key={ref.id} className="bg-white p-6 rounded-2xl shadow-sm border border-[#b6d9de]">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-[#1f3c40] mb-2">{ref.title}</h3>
                      <p className="text-[#1f3c40] mb-1">Par {ref.author}</p>
                      <p className="text-sm text-gray-600 mb-3">{ref.description}</p>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full ${getCategoryColor(ref.category)}`}>
                      {ref.category}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-[#1f3c40]">
                      <div className="flex items-center">
                        <FileText className="w-4 h-4 mr-1" />
                        {ref.type} • {ref.pages} pages
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(ref.date).toLocaleDateString('fr-FR')}
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button className="flex items-center bg-[#1f3c40] text-white px-4 py-2 rounded-lg hover:bg-[#2a5257] transition">
                        <Download className="w-4 h-4 mr-2" />
                        Télécharger
                      </button>
                      <button className="flex items-center border border-[#1f3c40] text-[#1f3c40] px-4 py-2 rounded-lg hover:bg-[#f4fafa] transition">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Voir
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredReferences.length === 0 && (
              <div className="text-center py-12">
                <BookOpen className="w-12 h-12 text-[#b6d9de] mx-auto mb-4" />
                <p className="text-[#1f3c40]">Aucune référence trouvée</p>
                <p className="text-sm text-gray-600 mt-2">
                  Essayez de modifier vos critères de recherche ou de sélectionner une autre catégorie
                </p>
              </div>
            )}

            {/* Statistiques */}
            <div className="mt-8 bg-[#f4fafa] p-6 rounded-2xl">
              <h2 className="text-xl font-semibold text-[#1f3c40] mb-4">📊 Statistiques de la bibliothèque</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#1f3c40]">{references.length}</div>
                  <div className="text-sm text-[#1f3c40]">Références</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#1f3c40]">6</div>
                  <div className="text-sm text-[#1f3c40]">Catégories</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#1f3c40]">15+</div>
                  <div className="text-sm text-[#1f3c40]">Auteurs</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#1f3c40]">2024</div>
                  <div className="text-sm text-[#1f3c40]">Dernière mise à jour</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}