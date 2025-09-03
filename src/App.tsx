// src/App.tsx
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ResetPassword from "./pages/ResetPassword";
import Profile from "./pages/Profile";
import ForgotPassword from "./pages/ForgotPassword";
import ApresSemio from "./pages/Après_Sémio";
import SemiologieDiplopie from "./pages/Sémiologie_Diplopie";
import About from "./pages/About";

import Contact from "./pages/Contact";
import MentionsLegales from "./pages/MentionsLegales";
import AjouterPatient from "./pages/AjouterPatient";
import Symptoms from "./pages/Symptoms";

function App() {
  return (
    <Router>
      {/* Routes */}
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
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

          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
