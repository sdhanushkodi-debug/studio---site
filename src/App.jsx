import { Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import HomeHero from "./components/HomeHero";
import Packages from "./components/Packages";
import GalleryPage from "./components/GalleryPage";
import Footer from "./components/Footer";
import AboutSection from "./components/AboutSection";

function HomePage() {
  return (
    <>
      <HomeHero />
      <AboutSection />
    </>
  );
}

function GalleriesDirectory() {
  return (
    <>
      <HomeHero />
    </>
  );
}

function AboutPage() {
  return <AboutSection />;
}

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      {/* Mobile spacing fix: prevents booking bar from covering content */}
      <main className="pt-24 sm:pt-32">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/galleries" element={<GalleriesDirectory />} />
          <Route path="/gallery/:category" element={<GalleryPage />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
