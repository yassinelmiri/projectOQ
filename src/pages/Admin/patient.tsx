// src/pages/Admin/patient.tsx
import { useState, useEffect } from "react";
import { 
  Stethoscope, 
  Edit, 
  Trash2, 
  Plus, 
  Search,
  ChevronLeft,
  ChevronRight,
  Eye
} from "lucide-react";
import Layout from "../../components/AdminLayout";

interface Patient {
  id: number;
  nomPrenom: string;
  age: number;
  sexe: string;
  assurance: string;
  createdAt: string;
  derniereConsultation: string;
}

export default function AdminPatients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [patientsPerPage] = useState(10);
  const [showModal, setShowModal] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [formData, setFormData] = useState({
    nomPrenom: "",
    age: "",
    sexe: "homme",
    assurance: ""
  });

  // Données simulées
  useEffect(() => {
    const mockPatients: Patient[] = [
      { id: 1, nomPrenom: "Ahmed Benali", age: 45, sexe: "homme", assurance: "CNSS", createdAt: "2023-01-15", derniereConsultation: "2023-10-20" },
      { id: 2, nomPrenom: "Fatima Zohra", age: 32, sexe: "femme", assurance: "RAMED", createdAt: "2023-02-20", derniereConsultation: "2023-10-18" },
      { id: 3, nomPrenom: "Mohamed Karim", age: 67, sexe: "homme", assurance: "Assurance Privée A", createdAt: "2023-03-10", derniereConsultation: "2023-10-15" },
      { id: 4, nomPrenom: "Sophie Martin", age: 29, sexe: "femme", assurance: "Assurance Privée B", createdAt: "2023-04-05", derniereConsultation: "2023-10-12" },
      { id: 5, nomPrenom: "Jean Dupont", age: 53, sexe: "homme", assurance: "CMIM", createdAt: "2023-05-12", derniereConsultation: "2023-10-10" },
    ];
    setPatients(mockPatients);
    setLoading(false);
  }, []);

  const filteredPatients = patients.filter(patient => 
    patient.nomPrenom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastPatient = currentPage * patientsPerPage;
  const indexOfFirstPatient = indexOfLastPatient - patientsPerPage;
  const currentPatients = filteredPatients.slice(indexOfFirstPatient, indexOfLastPatient);
  const totalPages = Math.ceil(filteredPatients.length / patientsPerPage);

  const handleEdit = (patient: Patient) => {
    setEditingPatient(patient);
    setFormData({
      nomPrenom: patient.nomPrenom,
      age: patient.age.toString(),
      sexe: patient.sexe,
      assurance: patient.assurance
    });
    setShowModal(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce patient ?")) {
      setPatients(patients.filter(patient => patient.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPatient) {
      // Mise à jour du patient existant
      setPatients(patients.map(patient => 
        patient.id === editingPatient.id ? { 
          ...patient, 
          nomPrenom: formData.nomPrenom,
          age: parseInt(formData.age),
          sexe: formData.sexe,
          assurance: formData.assurance
        } : patient
      ));
    } else {
      // Ajout d'un nouveau patient
      const newPatient: Patient = {
        id: Math.max(...patients.map(p => p.id)) + 1,
        nomPrenom: formData.nomPrenom,
        age: parseInt(formData.age),
        sexe: formData.sexe,
        assurance: formData.assurance,
        createdAt: new Date().toISOString().split('T')[0],
        derniereConsultation: new Date().toISOString().split('T')[0]
      };
      setPatients([...patients, newPatient]);
    }
    setShowModal(false);
    setFormData({ nomPrenom: "", age: "", sexe: "homme", assurance: "" });
    setEditingPatient(null);
  };

  return (
    <Layout>
      <div className="container mx-auto p-6">
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center">
            <Stethoscope className="mr-2" /> Gestion des Patients
          </h1>
          <button
            onClick={() => setShowModal(true)}
            className="bg-[#1f3c40] text-white px-4 py-2 rounded-lg flex items-center hover:bg-[#2a5257] transition-colors"
          >
            <Plus size={20} className="mr-2" /> Nouveau Patient
          </button>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher un patient..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <div className="p-8 text-center">Chargement...</div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nom et Prénom</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Âge</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sexe</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assurance</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date d'inscription</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dernière consultation</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentPatients.map((patient) => (
                      <tr key={patient.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{patient.nomPrenom}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{patient.age} ans</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            patient.sexe === 'homme' 
                              ? 'bg-blue-100 text-blue-800' 
                              : 'bg-pink-100 text-pink-800'
                          }`}>
                            {patient.sexe === 'homme' ? 'Homme' : 'Femme'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{patient.assurance}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(patient.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(patient.derniereConsultation).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleEdit(patient)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <Edit size={16} />
                            </button>
                            <button
                              onClick={() => handleDelete(patient.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 size={16} />
                            </button>
                            <button className="text-gray-600 hover:text-gray-900">
                              <Eye size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Affichage de <span className="font-medium">{indexOfFirstPatient + 1}</span> à <span className="font-medium">
                    {Math.min(indexOfLastPatient, filteredPatients.length)}
                  </span> sur <span className="font-medium">{filteredPatients.length}</span> résultats
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1 rounded-md border border-gray-300 bg-white text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-1 rounded-md text-sm ${
                        currentPage === page
                          ? 'bg-[#1f3c40] text-white'
                          : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 rounded-md border border-gray-300 bg-white text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Modal pour ajouter/modifier un patient */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg w-full max-w-md">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-800">
                  {editingPatient ? "Modifier le patient" : "Nouveau patient"}
                </h2>
              </div>
              <form onSubmit={handleSubmit} className="p-6">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nom et Prénom</label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.nomPrenom}
                    onChange={(e) => setFormData({...formData, nomPrenom: e.target.value})}
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Âge</label>
                  <input
                    type="number"
                    required
                    min="0"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.age}
                    onChange={(e) => setFormData({...formData, age: e.target.value})}
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Sexe</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.sexe}
                    onChange={(e) => setFormData({...formData, sexe: e.target.value})}
                  >
                    <option value="homme">Homme</option>
                    <option value="femme">Femme</option>
                  </select>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Assurance</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-transparent"
                    value={formData.assurance}
                    onChange={(e) => setFormData({...formData, assurance: e.target.value})}
                    placeholder="Nom de l'assurance"
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      setEditingPatient(null);
                      setFormData({ nomPrenom: "", age: "", sexe: "homme", assurance: "" });
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#1f3c40] text-white rounded-lg hover:bg-[#2a5257]"
                  >
                    {editingPatient ? "Modifier" : "Créer"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}