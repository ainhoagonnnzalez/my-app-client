import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Private from "./components/Private";

import HomePage from "./pages/HomePage";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import GalleryPage from "./pages/GalleryPage";
import BuildDetailPage from "./pages/BuildDetailPage";
import ConfiguratorPage from "./pages/ConfiguratorPage";
import MyBuildsPage from "./pages/MyBuildsPage";
import NotFoundPage from "./pages/NotFoundPage";
import ErrorPage from "./pages/ErrorPage";
import ProfilePage from "./pages/ProfilePage";
import PaymentSuccess from "./pages/PaymentSuccess";

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        {/* Públicas */}
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/builds/:buildId" element={<BuildDetailPage />} />

        {/* Privadas: solo con sesión iniciada */}
        <Route path="/builds/new" element={<Private><ConfiguratorPage /></Private>} />
        <Route path="/builds/:buildId/edit" element={<Private><ConfiguratorPage /></Private>} />
        <Route path="/my-builds" element={<Private><MyBuildsPage /></Private>} />
        <Route path="/profile" element={<Private><ProfilePage /></Private>} />
        <Route path="/payment-success" element={<Private><PaymentSuccess /></Private>} />

        {/* Errores */}
        <Route path="/error" element={<ErrorPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;