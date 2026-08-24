export type City = {
  id: number;
  name: string;
  country: string;
  population: number;
};

export async function fetchCities(): Promise<City[]> {
  const response = await fetch(
    "https://geodb-free-service.wirefreethought.com/v1/geo/cities?limit=10"
  );

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const json = await response.json();
  return json.data;
}