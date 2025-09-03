import { FileText, Shield, Users, Mail } from "lucide-react";
import Layout from '../components/Layout';

export default function MentionsLegales() {
  return (
    <Layout>
      <div className="container mx-auto p-4 max-w-4xl">
        {/* En-tête */}
        <div className="text-center mb-12">
          <div className="bg-[#b6d9de] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="text-[#1f3c40] w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-[#1f3c40] mb-4">Mentions Légales</h1>
          <p className="text-lg text-[#1f3c40]">
            Informations légales concernant l'utilisation de la plateforme OptiQuest
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-[#b6d9de]">
          {/* Éditeur */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#1f3c40] mb-4 flex items-center">
              <FileText className="w-6 h-6 mr-2" />
              Éditeur de la Plateforme
            </h2>
            <div className="bg-[#f4fafa] p-6 rounded-lg">
              <p className="text-[#1f3c40]"><strong>OptiQuest SARL</strong></p>
              <p className="text-[#1f3c40]">Capital social : 500 000 MAD</p>
              <p className="text-[#1f3c40]">RCS Casablanca 123 456 789</p>
              <p className="text-[#1f3c40]">N° TVA Intracommunautaire : MA 123456789</p>
              <p className="text-[#1f3c40]">123 Avenue Mohammed VI, Casablanca, Maroc</p>
              <p className="text-[#1f3c40]">Tél : +212 5 22 33 44 55</p>
              <p className="text-[#1f3c40]">Email : legal@optiquest.com</p>
            </div>
          </div>

          {/* Directeur de publication */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#1f3c40] mb-4">Directeur de la Publication</h2>
            <p className="text-[#1f3c40]">Dr. Ahmed El Fassi</p>
          </div>

          {/* Hébergement */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#1f3c40] mb-4">Hébergement</h2>
            <div className="bg-[#f4fafa] p-6 rounded-lg">
              <p className="text-[#1f3c40]"><strong>Amazon Web Services</strong></p>
              <p className="text-[#1f3c40]">38 Avenue John F. Kennedy, Luxembourg</p>
              <p className="text-[#1f3c40]">Tél : +352 278 201 1</p>
            </div>
          </div>

          {/* Propriété intellectuelle */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#1f3c40] mb-4">Propriété Intellectuelle</h2>
            <p className="text-[#1f3c40] mb-4">
              L'ensemble de ce site relève de la législation marocaine et internationale 
              sur le droit d'auteur et la propriété intellectuelle. Tous les droits de 
              reproduction sont réservés, y compris pour les documents téléchargeables 
              et les représentations iconographiques et photographiques.
            </p>
            <p className="text-[#1f3c40]">
              La marque OptiQuest est une marque déposée. Toute reproduction ou 
              utilisation non autorisée de cette marque est strictement interdite.
            </p>
          </div>

          {/* Protection des données */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#1f3c40] mb-4 flex items-center">
              <Shield className="w-6 h-6 mr-2" />
              Protection des Données Personnelles
            </h2>
            <p className="text-[#1f3c40] mb-4">
              Conformément à la loi 09-08 relative à la protection des personnes 
              physiques à l'égard du traitement des données à caractère personnel, 
              vous disposez d'un droit d'accès, de rectification et d'opposition 
              aux données personnelles vous concernant.
            </p>
            <p className="text-[#1f3c40]">
              Pour exercer ce droit, veuillez contacter notre délégué à la protection 
              des données à l'adresse : dpo@optiquest.com
            </p>
          </div>

          {/* Cookies */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#1f3c40] mb-4">Cookies</h2>
            <p className="text-[#1f3c40] mb-4">
              Le site OptiQuest utilise des cookies pour améliorer l'expérience 
              utilisateur et assurer le bon fonctionnement de la plateforme.
            </p>
            <p className="text-[#1f3c40]">
              Les cookies techniques sont nécessaires au fonctionnement du site. 
              Les cookies analytiques nous aident à comprendre comment les visiteurs 
              interagissent avec la plateforme.
            </p>
          </div>

          {/* Limitations de responsabilité */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#1f3c40] mb-4">Limitations de Responsabilité</h2>
            <p className="text-[#1f3c40] mb-4">
              OptiQuest met tout en œuvre pour offrir aux utilisateurs des informations 
              et/ou outils disponibles et vérifiés, mais ne saurait être tenue pour 
              responsable des erreurs, d'une absence de disponibilité des fonctionnalités 
              ou de la présence de virus sur son site.
            </p>
            <p className="text-[#1f3c40]">
              Les informations médicales présentes sur la plateforme sont à titre 
              informatif et ne sauraient se substituer à l'avis d'un professionnel 
              de santé.
            </p>
          </div>

          {/* Droit applicable */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#1f3c40] mb-4">Droit Applicable</h2>
            <p className="text-[#1f3c40]">
              L'ensemble du site et son utilisation sont régis par le droit marocain. 
              Tout litige relatif à l'utilisation du site sera soumis à la compétence 
              des tribunaux marocains.
            </p>
          </div>

          {/* Contact */}
          <div className="bg-[#f4fafa] p-6 rounded-lg">
            <h2 className="text-xl font-bold text-[#1f3c40] mb-4 flex items-center">
              <Mail className="w-5 h-5 mr-2" />
              Contact
            </h2>
            <p className="text-[#1f3c40] mb-2">
              Pour toute question relative aux présentes mentions légales, 
              vous pouvez nous contacter à :
            </p>
            <p className="text-[#1f3c40] font-semibold">legal@optiquest.com</p>
          </div>
        </div>

        {/* Dernière mise à jour */}
        <div className="text-center mt-8">
          <p className="text-sm text-[#1f3c40]">
            Dernière mise à jour : 15 janvier 2025
          </p>
        </div>
      </div>
    </Layout>
  );
}