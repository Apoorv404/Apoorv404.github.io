import { useEffect, useState } from "react";
import { watchVisits } from "../visits";

export default function useVisits() {
  const [totalVisits, setTotalVisits] = useState(null);

  useEffect(() => {
    return watchVisits(import.meta.env.VITE_API_URL, setTotalVisits, {
      readOnly: import.meta.env.VITE_VISITS_READ_ONLY === "true",
    });
  }, []);

  return totalVisits;
}
