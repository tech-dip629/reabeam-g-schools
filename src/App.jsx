import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import AOS from "aos";

import Home from "./pages/Home";
import About from "./pages/About";
import Staff from "./pages/Staff";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Header from "./components/Header";
import Footer from "./components/Footer";

let hasInitializedAos = false;

function App() {
  const location = useLocation();

  useEffect(() => {
    if (!hasInitializedAos) {
      try {
        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

        AOS.init({
          duration: 700,
          easing: "ease-out-cubic",
          offset: 80,
          once: true,
          disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        });

        if (!prefersReducedMotion) {
          document.documentElement.classList.add("aos-enabled");
        }
      } catch {
        document.documentElement.classList.remove("aos-enabled");
      }

      hasInitializedAos = true;
    }

    if (document.documentElement.classList.contains("aos-enabled")) {
      try {
        AOS.refreshHard();
      } catch {
        document.documentElement.classList.remove("aos-enabled");
      }
    }
  }, [location.pathname]);

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/staff" element={<Staff />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
