// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import ResetPassword from "./pages/Auth/ResetPassword";
import Profile from "./pages/User/Profile";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ApresSemio from "./pages/Après_Sémio";
import SemiologieDiplopie from "./pages/Sémiologie_Diplopie";
import About from "./pages/About";
import Contact from "./pages/Contact";
import MentionsLegales from "./pages/MentionsLegales";
import AjouterPatient from "./pages/User/AjouterPatient";
import AjouterExamenClinique from "./pages/User/AjouterExamenClinique";
import AjouterChecklist from "./pages/User/AjouterChecklist";
import AjouterSemologie from "./pages/User/AjouterSemologie";
import Symptoms from "./pages/Symptoms";

// Pages d'administration
import AdminDashboard from "./pages/Admin/Dashboard";
import AdminUsers from "./pages/Admin/user";
import AdminChecklist from "./pages/Admin/checklist";
import AdminSymptomes from "./pages/Admin/symptomes";
import AdminPatients from "./pages/Admin/patient";
import AdminStatistiques from "./pages/Admin/statistique";
import AdminBibliotheque from "./pages/Admin/bibliotheque";
import AdminSemiologie from "./pages/Admin/Semiologie";
import AdminExamenClinique from "./pages/Admin/ExamenClinique";
import AdminObservation from "./pages/Admin/Observation";
import AdminReferencesAbreviations from "./pages/Admin/references_Abreviations";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <Router>
      <Routes>
        {/* Pages publiques */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Toutes les autres pages protégées */}
        <Route
          path="/*"
          element={
            <PrivateRoute>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/Forgot-password" element={<ForgotPassword />} />
                <Route path="/apres-semio" element={<ApresSemio />} />
                <Route path="/semiologie-diplopie" element={<SemiologieDiplopie />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/About" element={<About />} />
                <Route path="/symptoms" element={<Symptoms />} />
                <Route path="/references" element={<About />} />
                <Route path="/legal" element={<MentionsLegales />} />
                <Route path="/AjouterPatient" element={<AjouterPatient />} />
                <Route path="/AjouterChecklist" element={<AjouterChecklist />} />
                <Route path="/AjouterSemologie" element={<AjouterSemologie />} />
                <Route path="/AjouterExamenClinique" element={<AjouterExamenClinique />} />
                <Route path="/profile" element={<Profile />} />

                {/* Routes d'administration */}
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<AdminUsers />} />
                <Route path="/admin/checklist" element={<AdminChecklist/>} />
                <Route path="/admin/symptomes" element={<AdminSymptomes />} />
                <Route path="/admin/patients" element={<AdminPatients />} />
                <Route path="/admin/statistiques" element={<AdminStatistiques />} />
                <Route path="/admin/bibliotheque" element={<AdminBibliotheque />} />
                <Route path="/admin/semiologie" element={<AdminSemiologie />} />
                <Route path="/admin/observation" element={<AdminObservation />} />
                <Route path="/admin/examen-clinique" element={<AdminExamenClinique />} />
                <Route path="/admin/references-abreviations" element={<AdminReferencesAbreviations />} />
              </Routes>
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
