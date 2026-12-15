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
const siteUrl = "https://reabeamgschools.com";

const pageMetadata = {
  "/": {
    title: "Reabeam-G Schools | Passion for Excellence",
    description:
      "Discover Reabeam-G Schools in Apete, Ibadan, offering Creche, Nursery, Primary and Secondary education with a passion for excellence.",
  },
  "/about": {
    title: "About Reabeam-G Schools | Our Story and Mission",
    description:
      "Learn about Reabeam-G Schools' story, vision, mission, leadership and facilities in Apete, Ibadan.",
  },
  "/staff": {
    title: "Our Staff | Reabeam-G Schools",
    description:
      "Meet the leaders, teachers and staff caring for pupils at Reabeam-G Schools in Apete, Ibadan.",
  },
  "/gallery": {
    title: "School Gallery | Reabeam-G Schools",
    description:
      "Explore school life at Reabeam-G Schools through photos of pupils, facilities, learning and events in Apete, Ibadan.",
  },
  "/contact": {
    title: "Contact Reabeam-G Schools | Apete, Ibadan",
    description:
      "Contact Reabeam-G Schools in Apete, Ibadan by WhatsApp, phone or email, or get directions to the school.",
  },
};

function updateMetaTag(attribute, key, content) {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }

  tag.setAttribute("content", content);
}

function updateCanonicalLink(url) {
  let link = document.head.querySelector('link[rel="canonical"]');

  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }

  link.setAttribute("href", url);
}

function App() {
  const location = useLocation();

  useEffect(() => {
    // React Router changes pages without a full browser refresh, so reset
    // the window position when the visitor moves to a different route.
    window.scrollTo(0, 0);

    const routePath = location.pathname.replace(/\/+$/, "") || "/";
    const metadata = pageMetadata[routePath] ?? pageMetadata["/"];
    const canonicalUrl = `${siteUrl}${routePath === "/" ? "/" : routePath}`;

    document.title = metadata.title;
    updateMetaTag("name", "description", metadata.description);
    updateMetaTag("property", "og:title", metadata.title);
    updateMetaTag("property", "og:description", metadata.description);
    updateMetaTag("property", "og:url", canonicalUrl);
    updateMetaTag("name", "twitter:title", metadata.title);
    updateMetaTag("name", "twitter:description", metadata.description);
    updateCanonicalLink(canonicalUrl);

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
