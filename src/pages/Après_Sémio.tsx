import { Eye, Plus, FileText, ClipboardList } from "lucide-react";
import Layout from "../components/Layout";

export default function ApresSemio() {
  return (
    <Layout>
      <div className="container mx-auto p-4">
        {/* En-tête de la page */}
        <div className="bg-[#f4fafa] p-6 rounded-2xl shadow-sm mb-6">
          <h1 className="text-2xl font-bold text-[#1f3c40] mb-4">
            DONNÉES CLINIQUES
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Informations patient */}
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-[#1f3c40] mb-2">
                  Nom et prénom du patient
                </h2>
                <p className="text-[#1f3c40] bg-white p-3 rounded-lg border border-[#b6d9de]">
                  Mohammed Bennani
                </p>
              </div>

              <div>
                <h2 className="text-lg font-semibold text-[#1f3c40] mb-2">
                  Symptôme exploré
                </h2>
                <div className="flex items-center bg-white p-3 rounded-lg border border-[#b6d9de]">
                  <Eye className="text-[#1f3c40] w-5 h-5 mr-2" />
                  <span className="text-[#1f3c40]">Diplopie</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <button className="w-full flex flex-col items-start justify-between bg-[#1f3c40] text-white p-4 rounded-lg hover:bg-[#2a5257] transition duration-150 ease-in-out shadow-md">
                <FileText className="w-5 h-24" />
                <span className="font-medium">Consulter la Sémiologie</span>
              </button>

              <button className="w-full flex flex-col items-start justify-between bg-[#b6d9de] text-[#1f3c40] p-4 rounded-lg hover:bg-[#a1c8ce] transition duration-150 ease-in-out border border-[#1f3c40]">
                <Plus className="w-5 h-24" />
                <span className="font-medium">Ajouter un Observation</span>
              </button>

              <button className="w-full flex flex-col items-start justify-between bg-[#b6d9de] text-[#1f3c40] p-4 rounded-lg hover:bg-[#a1c8ce] transition duration-150 ease-in-out border border-[#1f3c40]">
                <ClipboardList className="w-5 h-24" />
                <span className="font-medium">Ajouter un Examen Clinique</span>
              </button>
            </div>
          </div>
        </div>

        {/* Section des observations existantes */}
        <div className="bg-[#f4fafa] p-6 rounded-2xl shadow-sm mb-6">
          <h2 className="text-xl font-bold text-[#1f3c40] mb-4">
            OBSERVATIONS EXISTANTES
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Observation 1 */}
            <div className="bg-white p-4 rounded-lg border border-[#b6d9de]">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-[#1f3c40]">Examen initial</h3>
                <span className="text-sm text-gray-500">12/05/2023</span>
              </div>
              <p className="text-sm text-gray-600">
                Diplopie horizontale, augmentation en regard latéral.
              </p>
            </div>

            {/* Observation 2 */}
            <div className="bg-white p-4 rounded-lg border border-[#b6d9de]">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-[#1f3c40]">Suivi 1</h3>
                <span className="text-sm text-gray-500">19/05/2023</span>
              </div>
              <p className="text-sm text-gray-600">
                Diplopie persistante mais réduite après traitement.
              </p>
            </div>

            {/* Observation 3 */}
            <div className="bg-white p-4 rounded-lg border border-[#b6d9de]">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-[#1f3c40]">
                  Examen complémentaire
                </h3>
                <span className="text-sm text-gray-500">26/05/2023</span>
              </div>
              <p className="text-sm text-gray-600">
                Test de Hess positif, limitation abduction œil droit.
              </p>
            </div>
          </div>
        </div>

        {/* Section des examens cliniques */}
        <div className="bg-[#f4fafa] p-6 rounded-2xl shadow-sm">
          <h2 className="text-xl font-bold text-[#1f3c40] mb-4">
            EXAMENS CLINIQUES
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Examen 1 */}
            <div className="bg-white p-4 rounded-lg border border-[#b6d9de]">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-[#1f3c40]">
                  Acuité visuelle
                </h3>
                <span className="text-sm text-gray-500">12/05/2023</span>
              </div>
              <div className="text-sm text-gray-600 space-y-1">
                <p>OD: 10/10</p>
                <p>OG: 10/10</p>
              </div>
            </div>

            {/* Examen 2 */}
            <div className="bg-white p-4 rounded-lg border border-[#b6d9de]">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-[#1f3c40]">
                  Motilité oculaire
                </h3>
                <span className="text-sm text-gray-500">12/05/2023</span>
              </div>
              <div className="text-sm text-gray-600">
                <p>
                  Limitation abduction OD, orthophorie en position primaire.
                </p>
              </div>
            </div>

            {/* Examen 3 */}
            <div className="bg-white p-4 rounded-lg border border-[#b6d9de]">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-[#1f3c40]">Test de cover</h3>
                <span className="text-sm text-gray-500">12/05/2023</span>
              </div>
              <div className="text-sm text-gray-600">
                <p>
                  Négatif en position primaire, positif en regard latéral droit.
                </p>
              </div>
            </div>

            {/* Examen 4 */}
            <div className="bg-white p-4 rounded-lg border border-[#b6d9de]">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-[#1f3c40]">
                  Examen du segment antérieur
                </h3>
                <span className="text-sm text-gray-500">12/05/2023</span>
              </div>
              <div className="text-sm text-gray-600">
                <p>Normal des deux côtés.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
