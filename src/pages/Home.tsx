import { useState } from "react";
import {
  Eye,
  AlertTriangle,
  Activity,
  Heart,
  Users,
  BookOpen,
  ClipboardList,
  User,
} from "lucide-react";
import Layout from "../components/Layout";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Implémenter la logique de recherche ici
  };

  return (
    <Layout onSearch={handleSearch}>
      {/* Section de bienvenue */}
      <div className="bg-[#f4fafa] py-8 px-4 my-6">
        <div className="container mx-auto ">
          <h2 className="text-2xl font-bold text-[#1f3c40] mb-4">
            Bienvenue 👋
          </h2>
          <p className="text-[#1f3c40]">
            Un symptôme vous interpelle ?<br />
            Une nouvelle observation à noter ?<br />
            Laissez-nous vous guider dans votre diagnostic.
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <a href="/AjouterPatient" className="group relative flex justify-center items-center py-3 px-4 text-base font-medium rounded-3xl text-white bg-[#1f3c40] hover:bg-[#2a5257] transition duration-150 ease-in-out shadow-md">
              + Ajouter un patient
            </a>
            <a href="/apres-semio" className="group relative flex justify-center items-center py-3 px-4 text-base font-medium rounded-3xl text-[#1f3c40] bg-white hover:bg-[#2a5257] hover:text-white transition duration-150 ease-in-out shadow-md border border-[#1f3c40]">
              Mes patients
            </a>
          </div>
        </div>
      </div>

      {/* Séparateur */}
      <div className="border-t border-[#1f3c40] border-opacity-20 my-6"></div>

      {/* Contenu principal */}
      <div className="container mx-auto p-4">
        {/* Section Mes patients */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#1f3c40] mb-4">
            Motifs de consultation
          </h2>

          {/* Séparateur */}
          <div className="border-t border-[#1f3c40] border-opacity-20 my-6"></div>

          {/* Motifs de consultation */}
          <div className="mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Card 1 */}
              <div className="bg-[#f4fafa] p-6 rounded-2xl shadow-sm border border-[#b6d9de] flex flex-col items-center text-center hover:shadow-md transition">
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#b6d9de] mb-4 shadow">
                  <Eye className="text-[#1f3c40] w-7 h-7" />
                </div>
                <h4 className="font-semibold text-lg text-[#1f3c40]">
                  Diplopie
                </h4>
              </div>

              {/* Card 2 */}
              <div className="bg-[#f4fafa] p-6 rounded-2xl shadow-sm border border-[#b6d9de] flex flex-col items-center text-center hover:shadow-md transition">
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#b6d9de] mb-4 shadow">
                  <Activity className="text-[#1f3c40] w-7 h-7" />
                </div>
                <h4 className="font-semibold text-lg text-[#1f3c40]">BAV</h4>
              </div>

              {/* Card 3 */}
              <div className="bg-[#f4fafa] p-6 rounded-2xl shadow-sm border border-[#b6d9de] flex flex-col items-center text-center hover:shadow-md transition">
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#b6d9de] mb-4 shadow">
                  <AlertTriangle className="text-[#1f3c40] w-7 h-7" />
                </div>
                <h4 className="font-semibold text-lg text-[#1f3c40]">
                  Douleur oculaire
                </h4>
              </div>

              {/* Card 4 */}
              <div className="bg-[#f4fafa] p-6 rounded-2xl shadow-sm border border-[#b6d9de] flex flex-col items-center text-center hover:shadow-md transition">
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#b6d9de] mb-4 shadow">
                  <Heart className="text-[#1f3c40] w-7 h-7" />
                </div>
                <h4 className="font-semibold text-lg text-[#1f3c40]">
                  Oeil rouge
                </h4>
              </div>
            </div>
          </div>

          {/* Séparateur */}
          <div className="border-t border-[#1f3c40] border-opacity-20 my-6"></div>

          {/* Liste des patients */}
          <div>
  <h3 className="text-lg font-semibold text-[#1f3c40] mb-6">
    👥 MES PATIENTS
  </h3>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {/* Patient 1 */}
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#b6d9de] flex flex-col items-center text-center hover:shadow-md transition">
      <div className="w-20 h-20 rounded-full overflow-hidden mb-4">
        <img
          src="/img/PATIENTS/HamidBennani.jpg"
          alt="Hamid Bennani"
          className="w-full h-full object-cover"
        />
      </div>
      <h4 className="font-bold text-[#1f3c40]">Hamid Bennani</h4>
      <span className="text-sm text-gray-600 mt-1">45 ans</span>
    </div>

    {/* Patient 2 */}
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#b6d9de] flex flex-col items-center text-center hover:shadow-md transition">
      <div className="w-20 h-20 rounded-full overflow-hidden mb-4">
        <img
          src="/img/PATIENTS/Abdellah.jpg"
          alt="Abdellah Lasri"
          className="w-full h-full object-cover"
        />
      </div>
      <h4 className="font-bold text-[#1f3c40]">Abdellah Lasri</h4>
      <span className="text-sm text-gray-600 mt-1">29 ans</span>
    </div>

    {/* Patient 3 */}
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#b6d9de] flex flex-col items-center text-center hover:shadow-md transition">
      <div className="w-20 h-20 rounded-full overflow-hidden mb-4">
        <img
          src="/img/PATIENTS/Meryem.jpg"
          alt="Meryem Sahi"
          className="w-full h-full object-cover"
        />
      </div>
      <h4 className="font-bold text-[#1f3c40]">Meryem Sahi</h4>
      <span className="text-sm text-gray-600 mt-1">21 ans</span>
    </div>

    {/* Patient 4 */}
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#b6d9de] flex flex-col items-center text-center hover:shadow-md transition">
      <div className="w-20 h-20 rounded-full overflow-hidden mb-4">
        <img
          src="/img/PATIENTS/Sara.jpg"
          alt="Sara Bennis"
          className="w-full h-full object-cover"
        />
      </div>
      <h4 className="font-bold text-[#1f3c40]">Sara Bennis</h4>
      <span className="text-sm text-gray-600 mt-1">35 ans</span>
    </div>
  </div>
</div>

        </div>

        {/* Séparateur */}
        <div className="border-t border-[#1f3c40] border-opacity-20 my-6"></div>

        {/* Navigation inférieure */}
        <div className="w-full flex justify-around py-8 bg-[#AFD6DB] rounded-lg shadow-sm">
          {/* Patients */}
          <button className="flex flex-col items-center text-[#1f3c40] font-semibold hover:text-white transition">
            <Users className="w-6 h-6 mb-1" />
            <span className="text-sm">MES PATIENTS</span>
          </button>

          {/* Bibliothèque */}
          <button className="flex flex-col items-center text-[#1f3c40] font-semibold hover:text-white transition">
            <BookOpen className="w-6 h-6 mb-1" />
            <span className="text-sm">BIBLIOTHÈQUE</span>
          </button>

          {/* Recommandations */}
          <button className="flex flex-col items-center text-[#1f3c40] font-semibold hover:text-white transition">
            <ClipboardList className="w-6 h-6 mb-1" />
            <span className="text-sm">RECOMMANDATIONS</span>
          </button>
        </div>
      </div>
    </Layout>
  );
}
