import { lazy, Suspense, useState, useEffect } from "react";
import AOS from "aos";
import AppNavbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import Footer from "./components/Footer";
import Background from "./components/Background";
import { watchVisits } from "./visits";

const Projects = lazy(() => import("./components/Projects"));
const Contact = lazy(() => import("./components/Contact"));
const About = lazy(() => import("./components/About"));

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [totalVisits, setTotalVisits] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  useEffect(() => {
    return watchVisits(import.meta.env.VITE_API_URL, setTotalVisits, {
      readOnly: import.meta.env.VITE_VISITS_READ_ONLY === "true",
    });
  }, []);

  return (
    <div className="dark-mode">
      <Background />

      <AppNavbar activeSection={activeSection} setActiveSection={setActiveSection} />

      {activeSection === "home" && (
        <>
          <Hero />
          <TechStack />
        </>
      )}

      {activeSection !== "home" && (
        <div className="page-container">
          <div className="page-content">
            <Suspense
              fallback={
                <div className="text-center py-5" role="status" aria-live="polite">
                  Loading...
                </div>
              }
            >
              {activeSection === "projects" && <Projects />}
              {activeSection === "contact" && <Contact />}
              {activeSection === "about" && <About />}
            </Suspense>
          </div>

          <Footer totalVisits={totalVisits} />
        </div>
      )}

      {activeSection === "home" && <Footer totalVisits={totalVisits} />}
    </div>
  );
}

export default App;
