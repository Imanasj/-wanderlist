import { Tabs } from "expo-router";
import { PlacesProvider } from "../../lib/places-context";

export default function TabLayout() {
  return (
    <PlacesProvider>
      <Tabs>
        <Tabs.Screen
          name="index"
          options={{ title: "Places" }}
        />
        <Tabs.Screen
          name="explore"
          options={{ title: "Explore" }}
        />
        <Tabs.Screen
          name="settings"
          options={{ title: "Settings" }}
        />
      </Tabs>
    </PlacesProvider>
  );
}
