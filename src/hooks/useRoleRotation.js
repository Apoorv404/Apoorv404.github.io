import { useEffect, useState } from "react";

export default function useRoleRotation(roles) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let intervalId;

    const updateRotation = () => {
      window.clearInterval(intervalId);

      if (!motionPreference.matches) {
        intervalId = window.setInterval(() => {
          setRoleIndex((currentIndex) => (currentIndex + 1) % roles.length);
        }, 3500);
      }
    };

    updateRotation();
    motionPreference.addEventListener("change", updateRotation);

    return () => {
      window.clearInterval(intervalId);
      motionPreference.removeEventListener("change", updateRotation);
    };
  }, [roles.length]);

  return roles[roleIndex];
}
