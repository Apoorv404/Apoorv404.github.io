import { useEffect, useState } from "react";

function currentSection() {
  return window.location.hash.replace(/^#\//, "");
}

export default function useNavigation(sections) {
  const [section, setSection] = useState(currentSection);

  useEffect(() => {
    function navigate() {
      setSection(currentSection());
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);

  return sections.includes(section) ? section : "home";
}
