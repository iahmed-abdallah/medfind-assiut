import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { MedFindProvider } from "./context/MedFindContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import PharmacyDetails from "./pages/PharmacyDetails";
import RegisterPharmacy from "./pages/RegisterPharmacy";
import Dashboard from "./pages/Dashboard";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <MedFindProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div dir="rtl" className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0B3455]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/pharmacy/:id" element={<PharmacyDetails />} />
              <Route path="/register" element={<RegisterPharmacy />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MedFindProvider>
  );
}

