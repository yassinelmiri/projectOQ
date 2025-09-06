import { useState, useEffect } from "react";
import {
  Eye,
  AlertTriangle,
  Activity,
  Heart,
  Users,
  BookOpen,
  ClipboardList,
} from "lucide-react";
import Layout from "../components/Layout";

// Définition du type Patient
interface Patient {
  id: number;
  nomPrenom: string;
  age?: number;
  photo?: string;
}

export default function Home() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Récupération des patients via l'API
  const fetchPatients = async () => {
    setLoading(true);
    setError("");
    const token = localStorage.getItem("token") || "";
  
    try {
      const response = await fetch("http://127.0.0.1:8000/api/patients", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
  
      if (!response.ok) throw new Error(`Erreur ${response.status}`);
  
      const data = await response.json();
  
      // <-- vérifie si tes patients sont dans data.patients
      setPatients(Array.isArray(data.patients) ? data.patients : []);
    } catch (err) {
      console.error(err);
      setError("Impossible de charger les patients");
      setPatients([]);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchPatients();
  }, []);

  return (
    <Layout>
      <div className="container mx-auto p-4">
        {/* Section de bienvenue */}
        <div className="bg-[#f4fafa] py-6 px-4 rounded-2xl mb-6 shadow-sm">
          <h2 className="text-2xl font-bold text-[#1f3c40] mb-2">Bienvenue 👋</h2>
          <p className="text-[#1f3c40]">
            Un symptôme vous interpelle ?<br />
            Une nouvelle observation à noter ?<br />
            Laissez-nous vous guider dans votre diagnostic.
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <a
              href="/AjouterPatient"
              className="group relative flex justify-center items-center py-3 px-4 text-base font-medium rounded-3xl text-white bg-[#1f3c40] hover:bg-[#2a5257] transition duration-150 ease-in-out shadow-md"
            >
              + Ajouter un patient
            </a>
            <a
              href="/apres-semio"
              className="group relative flex justify-center items-center py-3 px-4 text-base font-medium rounded-3xl text-[#1f3c40] bg-white hover:bg-[#2a5257] hover:text-white transition duration-150 ease-in-out shadow-md border border-[#1f3c40]"
            >
              Mes patients
            </a>
          </div>
        </div>

        {/* Section Motifs de consultation */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#1f3c40] mb-4">Motifs de consultation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card icon={<Eye className="text-[#1f3c40] w-7 h-7" />} title="Diplopie" />
            <Card icon={<Activity className="text-[#1f3c40] w-7 h-7" />} title="BAV" />
            <Card icon={<AlertTriangle className="text-[#1f3c40] w-7 h-7" />} title="Douleur oculaire" />
            <Card icon={<Heart className="text-[#1f3c40] w-7 h-7" />} title="Oeil rouge" />
          </div>
        </div>

        <div className="border-t border-[#1f3c40] border-opacity-20 my-6"></div>

        {/* Section Mes patients */}
        <div>
          <h3 className="text-lg font-semibold text-[#1f3c40] mb-6">👥 MES PATIENTS</h3>

          {loading && <p className="text-[#1f3c40] mb-4">Chargement des patients...</p>}
          {error && <p className="text-red-600 mb-4">{error}</p>}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {patients.length > 0 ? (
              patients.map((p) => (
                <div
                  key={p.id}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-[#b6d9de] flex flex-col items-center text-center hover:shadow-md transition"
                >
                  <div className="w-20 h-20 rounded-full overflow-hidden mb-4">
                    <img
                      src={p.photo || "/img/PATIENTS/Abdellah.jpg"}
                      alt={p.nomPrenom}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="font-bold text-[#1f3c40]">{p.nomPrenom}</h4>
                  {p.age && <span className="text-sm text-gray-600 mt-1">{p.age} ans</span>}
                </div>
              ))
            ) : !loading ? (
              <p className="text-[#1f3c40]">Aucun patient trouvé.</p>
            ) : null}
          </div>
        </div>

        {/* Navigation inférieure */}
        <div className="w-full flex justify-around py-8 bg-[#AFD6DB] rounded-lg shadow-sm mt-8">
          <NavButton icon={<Users className="w-6 h-6 mb-1" />} label="MES PATIENTS" />
          <NavButton icon={<BookOpen className="w-6 h-6 mb-1" />} label="BIBLIOTHÈQUE" />
          <NavButton icon={<ClipboardList className="w-6 h-6 mb-1" />} label="RECOMMANDATIONS" />
        </div>
      </div>
    </Layout>
  );
}

// Composant Card pour les motifs de consultation
const Card = ({ icon, title }: { icon: React.ReactNode; title: string }) => (
  <div className="bg-[#f4fafa] p-6 rounded-2xl shadow-sm border border-[#b6d9de] flex flex-col items-center text-center hover:shadow-md transition">
    <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#b6d9de] mb-4 shadow">
      {icon}
    </div>
    <h4 className="font-semibold text-lg text-[#1f3c40]">{title}</h4>
  </div>
);

// Composant bouton de navigation
const NavButton = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
  <button className="flex flex-col items-center text-[#1f3c40] font-semibold hover:text-white transition">
    {icon}
    <span className="text-sm">{label}</span>
  </button>
);
