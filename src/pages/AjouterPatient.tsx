import { useState } from "react";
import { Save, UserPlus } from "lucide-react";
import Layout from '../components/Layout';

export default function AjouterPatient() {
  const [patientData, setPatientData] = useState({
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logique pour enregistrer le patient
    console.log("Patient enregistré:", patientData);
    alert("Patient ajouté avec succès !");
    // Réinitialiser le formulaire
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
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setPatientData({
      ...patientData,
      [e.target.name]: e.target.value
    });
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPatientData({
      ...patientData,
      typeAssurance: e.target.checked ? e.target.value : ""
    });
  };

  return (
    <Layout>
      <div className="container mx-auto p-4 max-w-2xl">
        {/* En-tête */}
        <div className="text-center mb-8">
          <div className="bg-[#b6d9de] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <UserPlus className="text-[#1f3c40] w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-[#1f3c40] mb-2">AJOUTER UN PATIENT</h1>
          <p className="text-[#1f3c40]">Remplissez les informations du nouveau patient</p>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-[#b6d9de]">
          {/* Nom et prénom */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">
              Nom et prénom du patient
            </label>
            <input
              type="text"
              name="nomPrenom"
              value={patientData.nomPrenom}
              onChange={handleChange}
              required
              className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
              placeholder="Nom et Prénom"
            />
          </div>

          {/* Sexe */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">
              Sexe
            </label>
            <div className="flex space-x-6">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="sexe"
                  value="homme"
                  checked={patientData.sexe === "homme"}
                  onChange={handleChange}
                  className="h-4 w-4 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300"
                />
                <span className="ml-2 text-[#1f3c40]">Homme</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="sexe"
                  value="femme"
                  checked={patientData.sexe === "femme"}
                  onChange={handleChange}
                  className="h-4 w-4 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300"
                />
                <span className="ml-2 text-[#1f3c40]">Femme</span>
              </label>
            </div>
          </div>

          {/* Profession */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">
              Profession
            </label>
            <input
              type="text"
              name="profession"
              value={patientData.profession}
              onChange={handleChange}
              className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
              placeholder="Indiquer la profession"
            />
          </div>

          {/* Statut Marital */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">
              Statut Marital
            </label>
            <select
              name="statutMarital"
              value={patientData.statutMarital}
              onChange={handleChange}
              className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] bg-white"
            >
              <option value="">Sélectionner le statut marital</option>
              <option value="célibataire">Célibataire</option>
              <option value="marié">Marié(e)</option>
              <option value="divorcé">Divorcé(e)</option>
              <option value="veuf">Veuf/Veuve</option>
            </select>
          </div>

          {/* Consanguinité */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">
              Consanguinité
            </label>
            <select
              name="consanguinite"
              value={patientData.consanguinite}
              onChange={handleChange}
              className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] bg-white"
            >
              <option value="">Sélectionner</option>
              <option value="oui">Oui</option>
              <option value="non">Non</option>
              <option value="inconnu">Inconnu</option>
            </select>
          </div>

          {/* Origine et lieu d'habitation */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">
              Origine et lieu d'habitation
            </label>
            <input
              type="text"
              name="origine"
              value={patientData.origine}
              onChange={handleChange}
              className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
              placeholder="Origine et Lieu"
            />
          </div>

          {/* Type d'assurance maladie */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">
              Type d'assurance maladie
            </label>
            
            <div className="space-y-2 mb-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="typeAssurance"
                  value="CNSS"
                  checked={patientData.typeAssurance === "CNSS"}
                  onChange={handleCheckboxChange}
                  className="h-4 w-4 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
                />
                <span className="ml-2 text-[#1f3c40]">CNSS</span>
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="typeAssurance"
                  value="CNOPS"
                  checked={patientData.typeAssurance === "CNOPS"}
                  onChange={handleCheckboxChange}
                  className="h-4 w-4 text-[#1f3c40] focus:ring-[#1f3c40] border-gray-300 rounded"
                />
                <span className="ml-2 text-[#1f3c40]">CNOPS</span>
              </label>
              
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

            <input
              type="text"
              name="assuranceMaladie"
              value={patientData.assuranceMaladie}
              onChange={handleChange}
              className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
              placeholder="Indiquer l'assurance"
            />
          </div>

          {/* Niveau socio-économique */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">
              Niveau socio-économique
            </label>
            <select
              name="niveauSocioEconomique"
              value={patientData.niveauSocioEconomique}
              onChange={handleChange}
              className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] bg-white"
            >
              <option value="">Sélectionner le niveau</option>
              <option value="faible">Faible</option>
              <option value="moyen">Moyen</option>
              <option value="élevé">Élevé</option>
            </select>
          </div>

          {/* Numéro de téléphone */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-[#1f3c40] mb-2">
              Numéro de téléphone
            </label>
            <input
              type="tel"
              name="telephone"
              value={patientData.telephone}
              onChange={handleChange}
              className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
              placeholder="Num. Tél"
            />
          </div>

          {/* Bouton Enregistrer */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-[#1f3c40] text-white px-8 py-3 rounded-lg hover:bg-[#2a5257] transition duration-150 ease-in-out shadow-md font-medium flex items-center justify-center mx-auto"
            >
              <Save className="w-5 h-5 mr-2" />
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}