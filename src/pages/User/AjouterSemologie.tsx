import { useState, useEffect } from "react";
import { Eye, EyeOff, Stethoscope, Loader, AlertCircle, ChevronRight } from "lucide-react";
import Layout from '../../components/Layout';
import { useNavigate } from "react-router-dom";

interface SemiologyOption {
  id: number;
  titre: string;
  description: string;
  technique: string[]; // Pourcentages stockés en string
}

interface Semiology {
  id: number;
  titre: string;
  description: string;
  options: SemiologyOption[];
}

interface SemiologySelections {
  [semiologyId: string]: {
    [optionId: string]: string; // pourcentage sélectionné
  };
}

export default function SemiologyPage() {
  const navigate = useNavigate();
  const [semiologies, setSemiologies] = useState<Semiology[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [visibleSemiologies, setVisibleSemiologies] = useState<Set<string>>(new Set());
  const [visibleOptions, setVisibleOptions] = useState<Set<string>>(new Set());
  const [selections, setSelections] = useState<SemiologySelections>({});

  const API_BASE_URL = "http://127.0.0.1:8000/api/semilogies";

  useEffect(() => {
    const fetchSemiologies = async () => {
      try {
        const response = await fetch(API_BASE_URL);
        if (!response.ok) throw new Error(`Erreur ${response.status} lors de la récupération`);
        const data = await response.json();

        const transformed: Semiology[] = data.map((s: any) => ({
          id: s.id,
          titre: s.titre,
          description: s.description,
          options: s.items.map((item: any) => ({
            id: item.id,
            titre: item.titre_item,
            description: item.description_item || "Pas de description disponible",
            technique: Array.isArray(item.technique)
              ? item.technique
              : typeof item.technique === "string"
              ? JSON.parse(item.technique)
              : [],
          })),
        }));

        setSemiologies(transformed);
        setLoading(false);
      } catch (err: any) {
        console.error(err);
        setError(err.message || "Erreur lors du chargement des sémiologies");
        setLoading(false);
      }
    };

    fetchSemiologies();
  }, []);

  const toggleSemiologyVisibility = (semiologyId: string) => {
    const newVisible = new Set(visibleSemiologies);
    newVisible.has(semiologyId) ? newVisible.delete(semiologyId) : newVisible.add(semiologyId);
    setVisibleSemiologies(newVisible);
  };

  const toggleOptionVisibility = (optionKey: string) => {
    const newVisible = new Set(visibleOptions);
    newVisible.has(optionKey) ? newVisible.delete(optionKey) : newVisible.add(optionKey);
    setVisibleOptions(newVisible);
  };

  const handlePercentageSelect = (semiologyId: number, optionId: number, percentage: string) => {
    setSelections(prev => ({
      ...prev,
      [semiologyId]: {
        ...prev[semiologyId],
        [optionId]: percentage
      }
    }));
  };

  const isPercentageSelected = (semiologyId: number, optionId: number, percentage: string): boolean => {
    return selections[semiologyId]?.[optionId] === percentage;
  };

  if (loading) return (
    <Layout>
      <div className="container mx-auto p-4 max-w-6xl flex justify-center py-20">
        <Loader className="animate-spin mr-4 text-[#1f3c40]" size={32} />
        <span className="text-[#1f3c40] text-lg">Chargement de la sémiologie...</span>
      </div>
    </Layout>
  );

  if (error) return (
    <Layout>
      <div className="container mx-auto p-4 max-w-6xl">
        <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg flex items-center">
          <AlertCircle className="mr-3" size={24} />
          <div>
            <h3 className="font-medium">Erreur de chargement</h3>
            <p className="text-sm mt-1">{error}</p>
          </div>
        </div>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="container mx-auto p-4 max-w-6xl">
        {/* En-tête */}
        <div className="text-center mb-8">
          <div className="bg-[#b6d9de] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
            <Stethoscope className="text-[#1f3c40] w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-[#1f3c40] mb-2">SÉMIOLOGIE MÉDICALE</h1>
          <p className="text-[#1f3c40]">Explorer les signes cliniques et leurs probabilités diagnostiques</p>
          <div className="mt-2 text-sm text-gray-600">
            {semiologies.length} catégorie{semiologies.length > 1 ? 's' : ''} disponible{semiologies.length > 1 ? 's' : ''}
          </div>
        </div>

        {/* Contenu */}
        <div className="bg-white rounded-2xl shadow-lg border border-[#b6d9de] overflow-hidden">
          <div className="p-6 space-y-4">
            {semiologies.map(semiology => (
              <div key={semiology.id} className="border border-[#b6d9de] rounded-xl overflow-hidden">
                <div 
                  className="bg-[#1f3c40] text-white p-4 flex items-center justify-between cursor-pointer hover:bg-[#2a5257] transition-colors"
                  onClick={() => toggleSemiologyVisibility(semiology.id.toString())}
                >
                  <div className="flex items-center">
                    <ChevronRight 
                      className={`w-5 h-5 mr-3 transition-transform duration-200 ${visibleSemiologies.has(semiology.id.toString()) ? 'rotate-90' : ''}`} 
                    />
                    <h2 className="text-xl font-semibold">+ {semiology.titre}</h2>
                  </div>
                  <button className="p-2 hover:bg-[#2a5257] rounded-lg transition-colors">
                    {visibleSemiologies.has(semiology.id.toString()) ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                {visibleSemiologies.has(semiology.id.toString()) && (
                  <div className="bg-gray-50 p-4 border-b border-[#b6d9de]">
                    <div className="flex items-start">
                      <Eye className="w-4 h-4 text-[#1f3c40] mr-2 mt-1 flex-shrink-0" />
                      <p className="text-[#1f3c40] text-sm leading-relaxed italic">{semiology.description}</p>
                    </div>
                  </div>
                )}

                {visibleSemiologies.has(semiology.id.toString()) && (
                  <div className="p-4 space-y-4">
                    {semiology.options.map(option => (
                      <div key={option.id} className="bg-gray-50 rounded-lg border border-gray-200">
                        <div className="p-3 flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-2 h-2 bg-[#1f3c40] rounded-full mr-3"></div>
                            <span className="font-medium text-[#1f3c40]">{option.titre}</span>
                          </div>
                          <button
                            className="p-1 hover:bg-gray-200 rounded transition-colors"
                            onClick={() => toggleOptionVisibility(option.id.toString())}
                          >
                            {visibleOptions.has(option.id.toString()) 
                              ? <EyeOff className="w-4 h-4 text-gray-600" /> 
                              : <Eye className="w-4 h-4 text-gray-600" />}
                          </button>
                        </div>

                        <div className="px-6 pb-4 space-y-3">
                          {/* Description contrôlée par Eye */}
                          {visibleOptions.has(option.id.toString()) && (
                            <div className="bg-white p-3 rounded border-l-4 border-[#1f3c40]">
                              <div className="flex items-start">
                                <Eye className="w-4 h-4 text-[#1f3c40] mr-2 mt-0.5 flex-shrink-0" />
                                <p className="text-sm text-gray-700 italic">{option.description}</p>
                              </div>
                            </div>
                          )}

                          {/* Pourcentages toujours visibles */}
                          <div className="ml-6 space-y-2">
                            {option.technique.length > 0 ? option.technique.map((perc, idx) => (
                              <div key={idx} className="flex items-center">
                                <button
                                  onClick={() => handlePercentageSelect(semiology.id, option.id, perc)}
                                  className={`flex items-center p-2 rounded-lg border transition-all duration-150 hover:shadow-sm ${
                                    isPercentageSelected(semiology.id, option.id, perc)
                                      ? 'bg-[#1f3c40] text-white border-[#1f3c40] shadow-md'
                                      : 'bg-white text-gray-700 border-gray-300 hover:border-[#1f3c40]'
                                  }`}
                                >
                                  <div className="w-2 h-2 rounded-full border-2 border-current mr-3 flex items-center justify-center">
                                    {isPercentageSelected(semiology.id, option.id, perc) && <div className="w-1 h-1 bg-current rounded-full"></div>}
                                  </div>
                                  <span className="font-medium text-sm">{perc}</span>
                                </button>
                              </div>
                            )) : <p className="text-gray-400 italic">Aucun pourcentage disponible</p>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
