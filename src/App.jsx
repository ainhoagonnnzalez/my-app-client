import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import HomePage from "./pages/HomePage";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import GalleryPage from "./pages/GalleryPage";
import BuildDetailPage from "./pages/BuildDetailPage";
import ConfiguratorPage from "./pages/ConfiguratorPage";
import MyBuildsPage from "./pages/MyBuildsPage";
import NotFoundPage from "./pages/NotFoundPage";
import ErrorPage from "./pages/ErrorPage";

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/builds/new" element={<ConfiguratorPage />} />
        <Route path="/builds/:buildId" element={<BuildDetailPage />} />
        <Route path="/builds/:buildId/edit" element={<ConfiguratorPage />} />
        <Route path="/my-builds" element={<MyBuildsPage />} />
        <Route path="/error" element={<ErrorPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;