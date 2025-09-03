export default function Footer() {
  return (
    <footer className="text-[#1f3c40] p-6 bg-[#f4fafa]">
      <div className="container mx-auto flex flex-col items-center">
        <div className="flex justify-center">
          <img
            src="/img/logo-oq.png"
            alt="Logo OptiQuest"
            className="h-16 w-auto"
          />
        </div>
        <div className="text-center text-sm mt-4">
          <p>© 2025 OptiQuest</p>
          <p>Tous droits réservés.</p>
        </div>
        <div className="mt-4 flex space-x-6">
          <a href="/legal" className="text-[#1f3c40] text-sm hover:text-[#2a5257] transition">
            Mentions Légales
          </a>
          <a href="/" className="text-[#1f3c40] text-sm hover:text-[#2a5257] transition">
            Politique de confidentialité
          </a>
          <a href="/contact" className="text-[#1f3c40] text-sm hover:text-[#2a5257] transition">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}