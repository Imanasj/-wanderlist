import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Place } from "./types";
import { loadPlaces, savePlaces } from "./storage";

type PlacesContextValue = {
  places: Place[];
  addPlace: (place: Place) => void;
  updatePlace: (id: string, updates: Partial<Place>) => void;
};

const PlacesContext = createContext<PlacesContextValue | undefined>(undefined);

export function PlacesProvider({ children }: { children: ReactNode }) {
  const [places, setPlaces] = useState<Place[]>([]);
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    async function load() {
      const loaded = await loadPlaces();
      setPlaces(loaded);
      setHasLoaded(true);
    }
    load();
  }, []);

  useEffect(() => {
    if (!hasLoaded) {
      return;
    }
    savePlaces(places);
  }, [places, hasLoaded]);

  function addPlace(place: Place) {
    setPlaces((prev) => [...prev, place]);
  }

  function updatePlace(id: string, updates: Partial<Place>) {
    setPlaces((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  }

  return (
    <PlacesContext.Provider value={{ places, addPlace, updatePlace }}>
      {children}
    </PlacesContext.Provider>
  );
}

export function usePlaces() {
  const context = useContext(PlacesContext);
  if (!context) {
    throw new Error("usePlaces must be used within a PlacesProvider");
  }
  return context;
}
