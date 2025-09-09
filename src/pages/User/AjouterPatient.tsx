import { useState, useEffect } from "react";
import { Save, UserPlus } from "lucide-react";
import Layout from '../../components/Layout';

interface PatientData {
  nomPrenom: string;
  sexe: string;
  profession: string;
  statutMarital: string;
  consanguinite: string;
  origine: string;
  assuranceMaladie: string;
  typeAssurance: string;
  niveauSocioEconomique: string;
  telephone: string;
}

interface AssuranceMaladie {
  id: number;
  title: string;
  description: string;
  coverage: string;
}

export default function AjouterPatient() {
  const [patientData, setPatientData] = useState<PatientData>({
    nomPrenom: "",
    sexe: "",
    profession: "",
    statutMarital: "",
    consanguinite: "",
    origine: "",
    assuranceMaladie: "",
    typeAssurance: "",
    niveauSocioEconomique: "",
    telephone: ""
  });

  const [assurances, setAssurances] = useState<AssuranceMaladie[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingAssurances, setLoadingAssurances] = useState<boolean>(true);
  const [message, setMessage] = useState<string>("");
  const [responseOk, setResponseOk] = useState<boolean>(false);

  // Charger les assurances depuis l'API
  useEffect(() => {
    const fetchAssurances = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://127.0.0.1:8000/api/assurance-maladies", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "Authorization": `Bearer ${token}`
          },
        });

        if (response.ok) {
          const data = await response.json();
          setAssurances(data.data || data); // S'adapte aux deux formats de réponse
        } else {
          console.error("Erreur lors du chargement des assurances");
        }
      } catch (error) {
        console.error("Erreur réseau:", error);
      } finally {
        setLoadingAssurances(false);
      }
    };

    fetchAssurances();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setPatientData({
      ...patientData,
      [e.target.name]: e.target.value
    });
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    
    if (checked) {
      setPatientData({
        ...patientData,
        typeAssurance: value
      });
    } else {
      setPatientData({
        ...patientData,
        typeAssurance: ""
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const token = localStorage.getItem("token");

    try {
      const response = await fetch("http://127.0.0.1:8000/api/patients", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(patientData),
      });

      const data = await response.json();

      if (response.ok) {
        setResponseOk(true);
        setMessage("Patient ajouté avec succès !");
        // Reset form
        setPatientData({
          nomPrenom: "",
          sexe: "",
          profession: "",
          statutMarital: "",
          consanguinite: "",
          origine: "",
          assuranceMaladie: "",
          typeAssurance: "",
          niveauSocioEconomique: "",
          telephone: ""
        });
      } else {
        setResponseOk(false);
        setMessage(data.message || "Une erreur est survenue lors de l'ajout du patient.");
      }
    } catch (error) {
      console.error("Erreur réseau:", error);
      setResponseOk(false);
      setMessage("Impossible de se connecter au serveur.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto p-4 max-w-2xl">
        {/* En-tête */}
        <div className="text-center mb-8">
          <div className="bg-[#b6d9de] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
            <UserPlus className="text-[#1f3c40] w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-[#1f3c40] mb-2">AJOUTER UN PATIENT</h1>
          <p className="text-[#1f3c40]">Remplissez les informations du nouveau patient</p>
        </div>

        {/* Message moderne */}
        {message && (
          <div
            className={`flex items-center justify-between p-4 mb-4 text-sm rounded-lg shadow-md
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
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg border border-[#b6d9de] space-y-6">
          
          {/* Nom et prénom */}
          <div>
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">
              Nom et prénom du patient
            </label>
            <input
              type="text"
              name="nomPrenom"
              value={patientData.nomPrenom}
              onChange={handleChange}
              required
              className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] transition duration-150"
              placeholder="Nom et Prénom"
            />
          </div>

          {/* Sexe */}
          <div>
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">Sexe</label>
            <div className="flex space-x-6">
              {["homme", "femme"].map((s) => (
                <label key={s} className="flex items-center">
                  <input
                    type="radio"
                    name="sexe"
                    value={s}
                    checked={patientData.sexe === s}
                    onChange={handleChange}
                    className="h-4 w-4 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300"
                  />
                  <span className="ml-2 text-[#1f3c40]">{s.charAt(0).toUpperCase() + s.slice(1)}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Profession */}
          <div>
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">Profession</label>
            <input
              type="text"
              name="profession"
              value={patientData.profession}
              onChange={handleChange}
              className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] transition duration-150"
              placeholder="Indiquer la profession"
            />
          </div>

          {/* Statut Marital */}
          <div>
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">Statut Marital</label>
            <select
              name="statutMarital"
              value={patientData.statutMarital}
              onChange={handleChange}
              className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] bg-white transition duration-150"
            >
              <option value="">Sélectionner le statut marital</option>
              <option value="célibataire">Célibataire</option>
              <option value="marié">Marié(e)</option>
              <option value="divorcé">Divorcé(e)</option>
              <option value="veuf">Veuf/Veuve</option>
            </select>
          </div>

          {/* Consanguinité */}
          <div>
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">Consanguinité</label>
            <select
              name="consanguinite"
              value={patientData.consanguinite}
              onChange={handleChange}
              className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] bg-white transition duration-150"
            >
              <option value="">Sélectionner</option>
              <option value="oui">Oui</option>
              <option value="non">Non</option>
              <option value="inconnu">Inconnu</option>
            </select>
          </div>

          {/* Origine */}
          <div>
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">Origine et lieu d'habitation</label>
            <input
              type="text"
              name="origine"
              value={patientData.origine}
              onChange={handleChange}
              className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] transition duration-150"
              placeholder="Origine et Lieu"
            />
          </div>

          {/* Type d'assurance maladie */}
          <div>
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">Type d'assurance maladie</label>
            
            {loadingAssurances ? (
              <div className="p-3 border border-[#b6d9de] rounded-lg bg-gray-50 text-center">
                <span className="text-[#1f3c40]">Chargement des assurances...</span>
              </div>
            ) : (
              <>
                <div className="space-y-2 mb-4">
                  {/* Checkboxes pour les assurances de l'API */}
                  {assurances.map((assurance) => (
                    <label key={assurance.id} className="flex items-center">
                      <input
                        type="checkbox"
                        name="typeAssurance"
                        value={assurance.title}
                        checked={patientData.typeAssurance === assurance.title}
                        onChange={handleCheckboxChange}
                        className="h-4 w-4 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
                      />
                      <span className="ml-2 text-[#1f3c40]">{assurance.title}</span>
                    </label>
                  ))}
                  
                  {/* Checkbox "autre" */}
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="typeAssurance"
                      value="autre"
                      checked={patientData.typeAssurance === "autre"}
                      onChange={handleCheckboxChange}
                      className="h-4 w-4 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
                    />
                    <span className="ml-2 text-[#1f3c40]">Autre</span>
                  </label>
                </div>
                
                {/* Champ pour autres assurances non listées */}
                {patientData.typeAssurance === "autre" && (
                  <input
                    type="text"
                    name="assuranceMaladie"
                    value={patientData.assuranceMaladie}
                    onChange={handleChange}
                    className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] transition duration-150"
                    placeholder="Précisez le type d'assurance"
                  />
                )}
              </>
            )}
          </div>

          {/* Niveau socio-économique */}
          <div>
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">Niveau socio-économique</label>
            <select
              name="niveauSocioEconomique"
              value={patientData.niveauSocioEconomique}
              onChange={handleChange}
              className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] bg-white transition duration-150"
            >
              <option value="">Sélectionner le niveau</option>
              <option value="faible">Faible</option>
              <option value="moyen">Moyen</option>
              <option value="élevé">Élevé</option>
            </select>
          </div>

          {/* Téléphone */}
          <div>
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">Numéro de téléphone</label>
            <input
              type="tel"
              name="telephone"
              value={patientData.telephone}
              onChange={handleChange}
              className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] transition duration-150"
              placeholder="Num. Tél"
            />
          </div>

          {/* Bouton Enregistrer */}
          <div className="text-center">
            <button
              type="submit"
              disabled={loading || loadingAssurances}
              className="bg-[#1f3c40] text-white px-8 py-3 rounded-lg hover:bg-[#2a5257] transition duration-150 ease-in-out shadow-md font-medium flex items-center justify-center mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-5 h-5 mr-2" />
              {loading ? "Enregistrement..." : "Enregistrer"}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}