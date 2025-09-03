import { useState } from "react";
import Layout from '../components/Layout';

export default function SemiologieDiplopie() {
  const [age, setAge] = useState("");
  const [importanceAge, setImportanceAge] = useState("");
  
  const [antecedentsOculaires, setAntecedentsOculaires] = useState({
    chirurgie: false,
    pathologiesRetiniennes: false,
    strabisme: false
  });
  const [importanceOculaires, setImportanceOculaires] = useState("");
  
  const [antecedentsNeurologiques, setAntecedentsNeurologiques] = useState({
    avc: false,
    sep: false,
    tumeur: false
  });
  const [importanceNeurologiques, setImportanceNeurologiques] = useState("");
  
  const [antecedentsNerfs, setAntecedentsNerfs] = useState({
    myasthenie: false,
    neuropathieDiabetique: false
  });
  const [importanceNerfs, setImportanceNerfs] = useState("");
  
  const [antecedentsMedicaux, setAntecedentsMedicaux] = useState({
    diabete: false,
    hypertension: false,
    thyroide: false
  });
  const [importanceMedicaux, setImportanceMedicaux] = useState("");

  return (
    <Layout>
      <div className="container mx-auto p-4 max-w-4xl">
        <h1 className="text-2xl font-bold text-[#1f3c40] mb-6">1. Contexte Général</h1>

        {/* Âge du Patient */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-[#1f3c40] mb-3">Âge du Patient</h2>
          <input
            type="text"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Indiquer l'âge"
            className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
          />
          
          <div className="mt-4 flex items-center">
            <input
              type="checkbox"
              className="h-5 w-5 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
            />
            <span className="ml-2 text-[#1f3c40]">Importance</span>
            <input
              type="text"
              value={importanceAge}
              onChange={(e) => setImportanceAge(e.target.value)}
              className="ml-4 flex-1 p-2 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1f3c40]"
            />
          </div>
        </div>

        <div className="border-t border-[#1f3c40] border-opacity-30 my-6"></div>

        {/* Antécédents oculaires */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-[#1f3c40] mb-3">Antécédents oculaires :</h2>
          
          <div className="space-y-2">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={antecedentsOculaires.chirurgie}
                onChange={(e) => setAntecedentsOculaires({...antecedentsOculaires, chirurgie: e.target.checked})}
                className="h-5 w-5 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
              />
              <span className="ml-2 text-[#1f3c40]">Chirurgie oculaire antérieure ?</span>
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={antecedentsOculaires.pathologiesRetiniennes}
                onChange={(e) => setAntecedentsOculaires({...antecedentsOculaires, pathologiesRetiniennes: e.target.checked})}
                className="h-5 w-5 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
              />
              <span className="ml-2 text-[#1f3c40]">Pathologies rétiniennes ?</span>
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={antecedentsOculaires.strabisme}
                onChange={(e) => setAntecedentsOculaires({...antecedentsOculaires, strabisme: e.target.checked})}
                className="h-5 w-5 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
              />
              <span className="ml-2 text-[#1f3c40]">Antécédents de strabisme ?</span>
            </div>
          </div>
          
          <div className="mt-4 flex items-center">
            <input
              type="checkbox"
              className="h-5 w-5 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
            />
            <span className="ml-2 text-[#1f3c40]">Importance</span>
            <input
              type="text"
              value={importanceOculaires}
              onChange={(e) => setImportanceOculaires(e.target.value)}
              className="ml-4 flex-1 p-2 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1f3c40]"
            />
          </div>
        </div>

        <div className="border-t border-[#1f3c40] border-opacity-30 my-6"></div>

        {/* Antécédents neurologiques */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-[#1f3c40] mb-3">Antécédents neurologiques :</h2>
          
          <div className="space-y-2">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={antecedentsNeurologiques.avc}
                onChange={(e) => setAntecedentsNeurologiques({...antecedentsNeurologiques, avc: e.target.checked})}
                className="h-5 w-5 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
              />
              <span className="ml-2 text-[#1f3c40]">AVC ?</span>
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={antecedentsNeurologiques.sep}
                onChange={(e) => setAntecedentsNeurologiques({...antecedentsNeurologiques, sep: e.target.checked})}
                className="h-5 w-5 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
              />
              <span className="ml-2 text-[#1f3c40]">Sclérose en plaques ?</span>
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={antecedentsNeurologiques.tumeur}
                onChange={(e) => setAntecedentsNeurologiques({...antecedentsNeurologiques, tumeur: e.target.checked})}
                className="h-5 w-5 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
              />
              <span className="ml-2 text-[#1f3c40]">Tumeur cérébrale ?</span>
            </div>
          </div>
          
          <div className="mt-4 flex items-center">
            <input
              type="checkbox"
              className="h-5 w-5 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
            />
            <span className="ml-2 text-[#1f3c40]">Importance</span>
            <input
              type="text"
              value={importanceNeurologiques}
              onChange={(e) => setImportanceNeurologiques(e.target.value)}
              className="ml-4 flex-1 p-2 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1f3c40]"
            />
          </div>
        </div>

        <div className="border-t border-[#1f3c40] border-opacity-30 my-6"></div>

        {/* Antécédents d'atteinte des nerfs crâniens ou musculaire */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-[#1f3c40] mb-3">Antécédents d'atteinte des nerfs crâniens ou musculaire ?</h2>
          
          <div className="space-y-2">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={antecedentsNerfs.myasthenie}
                onChange={(e) => setAntecedentsNerfs({...antecedentsNerfs, myasthenie: e.target.checked})}
                className="h-5 w-5 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
              />
              <span className="ml-2 text-[#1f3c40]">Myasthénie ?</span>
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={antecedentsNerfs.neuropathieDiabetique}
                onChange={(e) => setAntecedentsNerfs({...antecedentsNerfs, neuropathieDiabetique: e.target.checked})}
                className="h-5 w-5 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
              />
              <span className="ml-2 text-[#1f3c40]">Neuropathie diabétique ?</span>
            </div>
          </div>
          
          <div className="mt-4 flex items-center">
            <input
              type="checkbox"
              className="h-5 w-5 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
            />
            <span className="ml-2 text-[#1f3c40]">Importance</span>
            <input
              type="text"
              value={importanceNerfs}
              onChange={(e) => setImportanceNerfs(e.target.value)}
              className="ml-4 flex-1 p-2 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1f3c40]"
            />
          </div>
        </div>

        <div className="border-t border-[#1f3c40] border-opacity-30 my-6"></div>

        {/* Antécédents médicaux généraux */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-[#1f3c40] mb-3">Antécédents médicaux généraux :</h2>
          
          <div className="space-y-2">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={antecedentsMedicaux.diabete}
                onChange={(e) => setAntecedentsMedicaux({...antecedentsMedicaux, diabete: e.target.checked})}
                className="h-5 w-5 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
              />
              <span className="ml-2 text-[#1f3c40]">Diabète ?</span>
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={antecedentsMedicaux.hypertension}
                onChange={(e) => setAntecedentsMedicaux({...antecedentsMedicaux, hypertension: e.target.checked})}
                className="h-5 w-5 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
              />
              <span className="ml-2 text-[#1f3c40]">Hypertension ?</span>
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={antecedentsMedicaux.thyroide}
                onChange={(e) => setAntecedentsMedicaux({...antecedentsMedicaux, thyroide: e.target.checked})}
                className="h-5 w-5 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
              />
              <span className="ml-2 text-[#1f3c40]">Maladies thyroïdiennes ?</span>
            </div>
          </div>
          
          <div className="mt-4 flex items-center">
            <input
              type="checkbox"
              className="h-5 w-5 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
            />
            <span className="ml-2 text-[#1f3c40]">Importance</span>
            <input
              type="text"
              value={importanceMedicaux}
              onChange={(e) => setImportanceMedicaux(e.target.value)}
              className="ml-4 flex-1 p-2 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#1f3c40]"
            />
          </div>
        </div>

        {/* Bouton Enregistrer */}
        <div className="mt-10 text-right">
          <button className="bg-[#1f3c40] text-white px-6 py-3 rounded-lg hover:bg-[#2a5257] transition duration-150 ease-in-out shadow-md font-medium">
            Enregistrer &gt;
          </button>
        </div>
      </div>
    </Layout>
  );
}