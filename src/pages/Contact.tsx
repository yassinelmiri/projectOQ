import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import Layout from '../components/Layout';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logique pour envoyer le formulaire
    console.log("Formulaire envoyé:", formData);
    alert("Votre message a été envoyé avec succès !");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <Layout>
      <div className="container mx-auto p-4 max-w-6xl">
        {/* En-tête */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-[#1f3c40] mb-4">Contactez-nous</h1>
          <p className="text-lg text-[#1f3c40] max-w-2xl mx-auto">
            Nous sommes à votre écoute pour toute question, suggestion ou demande d'assistance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Informations de contact */}
          <div className="bg-[#f4fafa] p-8 rounded-2xl shadow-sm">
            <h2 className="text-2xl font-bold text-[#1f3c40] mb-6">Nos Coordonnées</h2>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <Mail className="text-[#1f3c40] w-6 h-6 mr-4 mt-1" />
                <div>
                  <h3 className="font-semibold text-[#1f3c40]">Email</h3>
                  <p className="text-[#1f3c40]">contact@optiquest.com</p>
                  <p className="text-[#1f3c40]">support@optiquest.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="text-[#1f3c40] w-6 h-6 mr-4 mt-1" />
                <div>
                  <h3 className="font-semibold text-[#1f3c40]">Téléphone</h3>
                  <p className="text-[#1f3c40]">+212 5 22 33 44 55</p>
                  <p className="text-[#1f3c40]">+212 6 66 77 88 99</p>
                </div>
              </div>

              <div className="flex items-start">
                <MapPin className="text-[#1f3c40] w-6 h-6 mr-4 mt-1" />
                <div>
                  <h3 className="font-semibold text-[#1f3c40]">Adresse</h3>
                  <p className="text-[#1f3c40]">123 Avenue Mohammed VI</p>
                  <p className="text-[#1f3c40]">Casablanca, Maroc</p>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="text-[#1f3c40] w-6 h-6 mr-4 mt-1" />
                <div>
                  <h3 className="font-semibold text-[#1f3c40]">Horaires</h3>
                  <p className="text-[#1f3c40]">Lun - Ven: 8h00 - 18h00</p>
                  <p className="text-[#1f3c40]">Sam: 9h00 - 13h00</p>
                </div>
              </div>
            </div>

            {/* Carte */}
            <div className="mt-8 bg-white p-4 rounded-lg border border-[#b6d9de]">
              <div className="bg-gray-200 h-48 rounded flex items-center justify-center">
                <MapPin className="text-[#1f3c40] w-12 h-12" />
                <span className="ml-2 text-[#1f3c40]">Carte interactive</span>
              </div>
            </div>
          </div>

          {/* Formulaire de contact */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#b6d9de]">
            <h2 className="text-2xl font-bold text-[#1f3c40] mb-6">Envoyez-nous un message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#1f3c40] mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
                    placeholder="Votre nom"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#1f3c40] mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-[#1f3c40] mb-2">
                  Sujet *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
                  placeholder="Sujet de votre message"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#1f3c40] mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full p-3 border border-[#b6d9de] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1f3c40]"
                  placeholder="Votre message..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#1f3c40] text-white py-3 px-6 rounded-lg hover:bg-[#2a5257] transition duration-150 ease-in-out shadow-md font-medium flex items-center justify-center"
              >
                <Send className="w-5 h-5 mr-2" />
                Envoyer le message
              </button>
            </form>
          </div>
        </div>

        {/* FAQ rapide */}
        <div className="mt-16 bg-[#f4fafa] p-8 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold text-[#1f3c40] mb-6 text-center">Questions Fréquentes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-4 rounded-lg border border-[#b6d9de]">
              <h3 className="font-semibold text-[#1f3c40] mb-2">Comment créer un compte ?</h3>
              <p className="text-sm text-[#1f3c40]">
                Rendez-vous sur la page d'inscription et remplissez le formulaire avec vos informations professionnelles.
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-[#b6d9de]">
              <h3 className="font-semibold text-[#1f3c40] mb-2">Qui peut utiliser OptiQuest ?</h3>
              <p className="text-sm text-[#1f3c40]">
                OptiQuest est réservé aux professionnels de santé oculaire : ophtalmologues, orthoptistes, etc.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}