export default function ForgotPassword() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-center">
        <img
          src="/img/logo-oq.png"
          alt="Logo OptiQuest"
          className="h-32 w-auto mb-4"
        />
      </div>
      <div className="max-w-md w-full bg-[#b6d9de] p-10 rounded-2xl shadow-xl space-y-8">
        {/* En-tête */}
        <div className="text">
          <h2 className="text-3xl font-bold text-[#1f3c40]">Mot de passe oublié</h2>
          <p className="mt-3 text-sm text-[#1f3c40]">
            Entrez votre adresse email pour réinitialiser votre mot de passe.
          </p>
        </div>

        {/* Formulaire */}
        <form className="space-y-6">
          <div className="space-y-5">
            <div>
              <input
                type="email"
                required
                className="appearance-none relative block w-full px-4 py-3 bg-[#f4fafa] border border-gray-300 placeholder-gray-400 text-[#1f3c40] rounded-3xl focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-[#1f3c40] transition duration-150 ease-in-out"
                placeholder="Email"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative flex justify-center items-center py-3 px-4 text-base font-medium rounded-3xl text-white bg-[#1f3c40] hover:bg-[#2a5257] transition duration-150 ease-in-out shadow-md w-full"
            >
              Réinitialiser le mot de passe
              <span className="ml-2 font-bold">&gt;</span>
            </button>
          </div>
        </form>

        {/* Pied de page */}
      </div>
      <div className="border-t border-[#1f3c40] border-opacity-20 my-6"></div>

      <div className="text-center">
        <a
          href="/login"
          className="block mt-2 text-sm font-medium text-[#1f3c40] hover:text-[#2a5257] transition duration-150 ease-in-out"
        >
          Retour à la connexion
        </a>
      </div>
      <div className="flex justify-center">
        <img
          src="/img/logo-oq.png"
          alt="Logo OptiQuest"
          className="h-20 w-auto mt-10"
        />
      </div>
      <div className="text-center mt-8 pt-6 border-t border-[#1f3c40] border-opacity-20">
        <p className="text-xs text-[#1f3c40] text-opacity-70">
          © 2025 OptiQuest
          <br />
          Tous droits réservés
        </p>
      </div>
    </div>
  );
}