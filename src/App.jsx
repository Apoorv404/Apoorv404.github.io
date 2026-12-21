import { lazy, Suspense, useState, useEffect } from "react";
import AOS from "aos";
import AppNavbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import Footer from "./components/Footer";
import Background from "./components/Background";
import { watchVisits } from "./visits";

const pages = {
  about: lazy(() => import("./components/About")),
  experience: lazy(() => import("./components/Experience")),
  projects: lazy(() => import("./components/Projects")),
  certifications: lazy(() => import("./components/Certifications")),
  contact: lazy(() => import("./components/Contact")),
};
const sections = ["home", ...Object.keys(pages)];

function currentSection() {
  const section = window.location.hash.replace(/^#\//, "");
  return sections.includes(section) ? section : "home";
}

function App() {
  const [activeSection, setActiveSection] = useState(currentSection);
  const Page = pages[activeSection];
  const [totalVisits, setTotalVisits] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 1000 });
    function navigate() {
      setActiveSection(currentSection());
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);

  useEffect(() => {
    return watchVisits(import.meta.env.VITE_API_URL, setTotalVisits, {
      readOnly: import.meta.env.VITE_VISITS_READ_ONLY === "true",
    });
  }, []);

  return (
    <div className="dark-mode">
      <Background />

      <AppNavbar sections={sections} activeSection={activeSection} />

      {Page ? (
        <div className="page-container">
          <div className="page-content">
            <Suspense
              fallback={
                <div className="text-center py-5" role="status" aria-live="polite">
                  Loading...
                </div>
              }
            >
              <Page />
            </Suspense>
          </div>

          <Footer totalVisits={totalVisits} />
        </div>
      ) : (
        <>
          <Hero />
          <TechStack />
          <Footer totalVisits={totalVisits} />
        </>
      )}
    </div>
  );
}

export default App;
