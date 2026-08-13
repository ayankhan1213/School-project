import { BrowserRouter as Router } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import Preloader from "./components/ui/Preloader";
import AdmissionModal from "./components/ui/AdmissionModal";
import WhatsAppButton from "./components/ui/WhatsAppButton";
import { ModalProvider } from "./context/ModalContext";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Hide preloader after animation completes
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <ModalProvider>
        {loading && <Preloader />}
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Home />
          </main>
          <Footer />
        </div>
        <AdmissionModal />
        <WhatsAppButton />
      </ModalProvider>
    </Router>
  );
}

export default App;
