import { useEffect, useState } from "react";
import { fetchAndValidateManifest } from "../utils/manifest";

let cachedData = null;
let inflightPromise = null;

async function loadManifest() {
  if (cachedData) return cachedData;
  if (!inflightPromise) {
    inflightPromise = fetchAndValidateManifest().then((data) => {
      cachedData = data;
      return data;
    });
  }
  return inflightPromise;
}

export function useValidatedManifest() {
  const [state, setState] = useState({
    data: cachedData,
    loading: !cachedData,
    error: null,
  });

  useEffect(() => {
    let isMounted = true;
    if (!cachedData) {
      loadManifest()
        .then((data) => {
          if (!isMounted) return;
          setState({ data, loading: false, error: null });
        })
        .catch((error) => {
          if (!isMounted) return;
          setState({ data: null, loading: false, error: error.message });
        });
    }
    return () => {
      isMounted = false;
    };
  }, []);

  return state;
}

