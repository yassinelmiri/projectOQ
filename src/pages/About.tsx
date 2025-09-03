import { Users, Eye, Heart, Target } from "lucide-react";
import Layout from '../components/Layout';

export default function About() {
  return (
    <Layout>
      <div className="container mx-auto p-4 max-w-4xl">
        {/* En-tête */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-[#1f3c40] mb-4">À Propos d'OptiQuest</h1>
          <p className="text-lg text-[#1f3c40] max-w-2xl mx-auto">
            OptiQuest est une plateforme innovante dédiée aux professionnels de santé oculaire, 
            conçue pour optimiser le diagnostic et le suivi des patients.
          </p>
        </div>

        {/* Notre mission */}
        <div className="bg-[#f4fafa] p-8 rounded-2xl shadow-sm mb-8">
          <h2 className="text-2xl font-bold text-[#1f3c40] mb-6 text-center">Notre Mission</h2>
          <div className="flex items-center mb-6">
            <Target className="text-[#1f3c40] w-12 h-12 mr-6" />
            <div>
              <h3 className="text-xl font-semibold text-[#1f3c40] mb-2">Excellence en Ophtalmologie</h3>
              <p className="text-[#1f3c40]">
                Fournir aux praticiens les outils les plus avancés pour un diagnostic précis 
                et une prise en charge optimale des troubles oculaires.
              </p>
            </div>
          </div>
        </div>

        {/* Notre équipe */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-[#1f3c40] mb-8 text-center">Notre Équipe</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#b6d9de]">
              <div className="flex items-center mb-4">
                <Users className="text-[#1f3c40] w-8 h-8 mr-4" />
                <h3 className="text-xl font-semibold text-[#1f3c40]">Ophtalmologues Experts</h3>
              </div>
              <p className="text-[#1f3c40]">
                Une équipe de spécialistes expérimentés qui mettent leur expertise au service 
                du développement de solutions cliniques innovantes.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#b6d9de]">
              <div className="flex items-center mb-4">
                <Eye className="text-[#1f3c40] w-8 h-8 mr-4" />
                <h3 className="text-xl font-semibold text-[#1f3c40]">Ingénieurs en Santé</h3>
              </div>
              <p className="text-[#1f3c40]">
                Des développeurs et data scientists spécialisés dans les technologies médicales 
                pour une plateforme performante et sécurisée.
              </p>
            </div>
          </div>
        </div>

        {/* Nos valeurs */}
        <div className="bg-[#f4fafa] p-8 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold text-[#1f3c40] mb-8 text-center">Nos Valeurs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-[#b6d9de] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-[#1f3c40] w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold text-[#1f3c40] mb-2">Innovation</h3>
              <p className="text-sm text-[#1f3c40]">
                Développer constamment de nouvelles fonctionnalités pour améliorer la pratique médicale.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-[#b6d9de] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="text-[#1f3c40] w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold text-[#1f3c40] mb-2">Précision</h3>
              <p className="text-sm text-[#1f3c40]">
                Des outils conçus pour garantir la plus grande exactitude diagnostique.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-[#b6d9de] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-[#1f3c40] w-8 h-8" />
              </div>
              <h3 className="text-lg font-semibold text-[#1f3c40] mb-2">Collaboration</h3>
              <p className="text-sm text-[#1f3c40]">
                Favoriser le partage de connaissances entre professionnels de santé.
              </p>
            </div>
          </div>
        </div>

        {/* Chiffres clés */}
        <div className="mt-12 text-center">
          <h2 className="text-2xl font-bold text-[#1f3c40] mb-8">OptiQuest en Chiffres</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-[#b6d9de]">
              <div className="text-2xl font-bold text-[#1f3c40]">500+</div>
              <div className="text-sm text-[#1f3c40]">Professionnels</div>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-[#b6d9de]">
              <div className="text-2xl font-bold text-[#1f3c40]">10K+</div>
              <div className="text-sm text-[#1f3c40]">Patients</div>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-[#b6d9de]">
              <div className="text-2xl font-bold text-[#1f3c40]">95%</div>
              <div className="text-sm text-[#1f3c40]">Satisfaction</div>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-[#b6d9de]">
              <div className="text-2xl font-bold text-[#1f3c40]">24/7</div>
              <div className="text-sm text-[#1f3c40]">Support</div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}