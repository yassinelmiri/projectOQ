import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState<string>("");
  const [motDePasse, setMotDePasse] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: motDePasse,
        }),
      });
      const data: { token?: string; user?: { role?: string; status?: string } } = await response.json();

      if (response.ok && data.token && data.user) {
        // Vérifier si le compte est actif
        if (data.user.status !== "active") {
          setMessage("Votre compte est inactif. Contactez l’administrateur.");
          return;
        }
      
        // Stocker token + rôle
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.user.role || "");
      
        setMessage("Connexion réussie !");
      
        // Redirection selon rôle
        if (data.user.role === "admin") {
          navigate("/admin");
        } else if (data.user.role === "doctor") {
          navigate("/");
        } else {
          navigate("/"); // fallback
        }
      } else {
        setMessage("Identifiants invalides");
      }
    } catch (error) {
      console.error(error);
      setMessage("Erreur réseau : impossible de se connecter au serveur.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-center">
        <img src="/img/logo-oq.png" alt="Logo OptiQuest" className="h-32 w-auto mb-4" />
      </div>

      <div className="max-w-md w-full bg-[#b6d9de] p-10 rounded-2xl shadow-xl space-y-8">
        <div className="text">
          <h2 className="text-3xl font-bold text-[#1f3c40]">Connexion</h2>
          <p className="mt-3 text-sm text-[#1f3c40]">
            Veuillez vous connecter pour accéder aux dossiers de consultation et aux fiches symptômes.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-5">
            <input
              type="email"
              required
              placeholder="Email"
              className="appearance-none relative block w-full px-4 py-3 bg-[#f4fafa] border border-gray-300 placeholder-gray-400 text-[#1f3c40] rounded-3xl focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-[#1f3c40] transition duration-150 ease-in-out"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              required
              placeholder="Mot de passe"
              className="appearance-none relative block w-full px-4 py-3 bg-[#f4fafa] border border-gray-300 placeholder-gray-400 text-[#1f3c40] rounded-3xl focus:outline-none focus:ring-2 focus:ring-[#1f3c40] focus:border-[#1f3c40] transition duration-150 ease-in-out"
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-start">
            <a
              href="/Forgot-Password"
              className="text-sm font-medium text-[#1f3c40] hover:text-[#2a5257] transition duration-150 ease-in-out"
            >
              Mot de passe oublié?
            </a>
          </div>

          <div>
            <button
              type="submit"
              className="group relative flex justify-center items-center py-3 px-4 text-base font-medium rounded-3xl text-white bg-[#1f3c40] hover:bg-[#2a5257] transition duration-150 ease-in-out shadow-md w-full"
            >
              Se connecter
              <span className="ml-2 font-bold">&gt;</span>
            </button>
          </div>
        </form>

        {message && <p className="text-center text-red-600 mt-4">{message}</p>}
      </div>

      <div className="border-t border-[#1f3c40] border-opacity-20 my-6"></div>

      <div className="text-center">
        <span className="text-sm text-[#1f3c40]">Pas encore de compte ?</span>
        <a
          href="/register"
          className="block mt-2 text-sm font-medium text-[#1f3c40] hover:text-[#2a5257] transition duration-150 ease-in-out"
        >
          Demander un accès
        </a>
      </div>
      <div className="flex justify-center">
        <img src="/img/logo-oq.png" alt="Logo OptiQuest" className="h-20 w-auto mt-10" />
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
