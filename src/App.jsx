import { Fragment, lazy, Suspense, useEffect } from "react";
import AOS from "aos";
import AppNavbar from "./components/Navbar";
import Footer from "./components/Footer";
import Background from "./components/Background";
import PageErrorBoundary from "./components/PageErrorBoundary";
import useNavigation from "./hooks/useNavigation";
import useVisits from "./hooks/useVisits";
import Home from "./pages/Home";

const pages = {
  home: Home,
  about: lazy(() => import("./pages/About")),
  experience: lazy(() => import("./pages/Experience")),
  projects: lazy(() => import("./pages/Projects")),
  certifications: lazy(() => import("./pages/Certifications")),
  contact: lazy(() => import("./pages/Contact")),
};
const sections = Object.keys(pages);

function PageContainer({ children }) {
  return <div className="page-container">{children}</div>;
}

export default function App() {
  const activeSection = useNavigation(sections);
  const totalVisits = useVisits();
  const Page = pages[activeSection];
  const Layout = activeSection === "home" ? Fragment : PageContainer;

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="dark-mode">
      <Background />
      <AppNavbar sections={sections} activeSection={activeSection} />

      <Layout>
        <main className="page-content">
          <PageErrorBoundary key={activeSection}>
            <Suspense
              fallback={
                <div className="text-center py-5" role="status" aria-live="polite">
                  Loading...
                </div>
              }
            >
              <Page />
            </Suspense>
          </PageErrorBoundary>
        </main>
        <Footer totalVisits={totalVisits} />
      </Layout>
    </div>
  );
}
