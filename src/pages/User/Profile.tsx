import { useState } from "react";
import { User, Mail, Phone, MapPin, Camera, Save, Edit3 } from "lucide-react";
import Layout from '../../components/Layout';

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: "Mohammed",
    lastName: "Bennani",
    email: "mohammed.bennani@example.com",
    phone: "+212 6 12 34 56 78",
    specialty: "Ophtalmologue",
    address: "123 Avenue Hassan II, Casablanca",
    experience: "15 ans",
    bio: "Spécialiste en chirurgie réfractive et traitement des maladies oculaires. Passionné par l'innovation technologique en ophtalmologie."
  });

  const handleSave = () => {
    setIsEditing(false);
    // Ici vous ajouteriez la logique pour sauvegarder les données
    console.log("Profil sauvegardé:", profileData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <Layout>
      <div className="container mx-auto p-4 max-w-4xl">
        {/* En-tête */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-[#1f3c40]">Mon Profil</h1>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center bg-[#b6d9de] text-[#1f3c40] px-4 py-2 rounded-lg hover:bg-[#a1c8ce] transition"
          >
            {isEditing ? (
              <>
                <Edit3 className="w-4 h-4 mr-2" />
                Modifier
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Sauvegarder
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Photo de profil et informations basiques */}
          <div className="lg:col-span-1">
            <div className="bg-[#f4fafa] p-6 rounded-2xl shadow-sm text-center">
              <div className="relative inline-block mb-4">
                <div className="w-32 h-32 bg-[#b6d9de] rounded-full flex items-center justify-center mx-auto">
                  <User className="w-16 h-16 text-[#1f3c40]" />
                </div>
                {isEditing && (
                  <button className="absolute bottom-2 right-2 bg-[#1f3c40] text-white p-2 rounded-full hover:bg-[#2a5257] transition">
                    <Camera className="w-4 h-4" />
                  </button>
                )}
              </div>
              
              <h2 className="text-xl font-bold text-[#1f3c40]">
                {profileData.firstName} {profileData.lastName}
              </h2>
              <p className="text-[#1f3c40]">{profileData.specialty}</p>
              <p className="text-sm text-gray-600 mt-2">{profileData.experience} d'expérience</p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-center">
                  <Mail className="w-4 h-4 text-[#1f3c40] mr-2" />
                  <span className="text-[#1f3c40]">{profileData.email}</span>
                </div>
                <div className="flex items-center justify-center">
                  <Phone className="w-4 h-4 text-[#1f3c40] mr-2" />
                  <span className="text-[#1f3c40]">{profileData.phone}</span>
                </div>
                <div className="flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-[#1f3c40] mr-2" />
                  <span className="text-[#1f3c40]">{profileData.address}</span>
                </div>
              </div>
            </div>

            {/* Statistiques */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#b6d9de] mt-6">
              <h3 className="font-semibold text-[#1f3c40] mb-4">Statistiques</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-[#1f3c40]">Patients</span>
                  <span className="font-semibold text-[#1f3c40]">247</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1f3c40]">Consultations</span>
                  <span className="font-semibold text-[#1f3c40]">1,234</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#1f3c40]">Années d'expérience</span>
                  <span className="font-semibold text-[#1f3c40]">15</span>
                </div>
              </div>
            </div>
          </div>

          {/* Informations détaillées */}
          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#b6d9de]">
              <h3 className="text-xl font-semibold text-[#1f3c40] mb-6">Informations Personnelles</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-[#1f3c40] mb-2">
                    Prénom
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={profileData.firstName}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] disabled:bg-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1f3c40] mb-2">
                    Nom
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={profileData.lastName}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] disabled:bg-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1f3c40] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={profileData.email}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] disabled:bg-gray-100"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1f3c40] mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={profileData.phone}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] disabled:bg-gray-100"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-[#1f3c40] mb-2">
                  Spécialité
                </label>
                <input
                  type="text"
                  name="specialty"
                  value={profileData.specialty}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] disabled:bg-gray-100"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-[#1f3c40] mb-2">
                  Adresse
                </label>
                <input
                  type="text"
                  name="address"
                  value={profileData.address}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] disabled:bg-gray-100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1f3c40] mb-2">
                  Bio
                </label>
                <textarea
                  name="bio"
                  value={profileData.bio}
                  onChange={handleChange}
                  disabled={!isEditing}
                  rows={4}
                  className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40] disabled:bg-gray-100"
                />
              </div>

              {isEditing && (
                <div className="mt-6 flex justify-end space-x-4">
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-6 py-2 border border-[#1f3c40] text-[#1f3c40] rounded-lg hover:bg-gray-100 transition"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-6 py-2 bg-[#1f3c40] text-white rounded-lg hover:bg-[#2a5257] transition"
                  >
                    Sauvegarder
                  </button>
                </div>
              )}
            </div>

            {/* Préférences */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#b6d9de] mt-6">
              <h3 className="text-xl font-semibold text-[#1f3c40] mb-4">Préférences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[#1f3c40]">Notifications par email</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1f3c40]"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#1f3c40]">Notifications SMS</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1f3c40]"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}