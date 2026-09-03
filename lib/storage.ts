import AsyncStorage from "@react-native-async-storage/async-storage";
import { Place } from "./types";

const STORAGE_KEY = "wanderlist:places";

export async function savePlaces(places: Place[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(places));
}

export async function loadPlaces(): Promise<Place[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);

  if (raw === null) {
    return [];
  }

  return JSON.parse(raw) as Place[];
}
