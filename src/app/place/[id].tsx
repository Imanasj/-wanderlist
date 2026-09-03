import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { usePlaces } from "../../../lib/places-context";

export default function PlaceDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { places, updatePlace } = usePlaces();

  const place = places.find((p) => p.id === id);

  async function handleTakePhoto() {
    if (!place) {
      return;
    }

    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      alert("Camera permission is required to take a photo.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync();

    if (result.canceled) {
      return;
    }

    const uri = result.assets[0].uri;
    updatePlace(place.id, { photoUri: uri });
  }

  if (!place) {
    return (
      <View style={styles.container}>
        <Text style={styles.name}>Place not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{place.name}</Text>
      <Text style={styles.category}>{place.category}</Text>
      <Text style={styles.notes}>{place.notes ? place.notes : "No notes yet."}</Text>

      {place.photoUri ? (
        <Image source={{ uri: place.photoUri }} style={styles.photo} />
      ) : (
        <Text style={styles.noPhoto}>No photo yet.</Text>
      )}

      <Pressable style={styles.button} onPress={handleTakePhoto}>
        <Text style={styles.buttonText}>Take Photo</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  name: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 4,
  },
  category: {
    fontSize: 16,
    color: "#666",
    marginBottom: 16,
  },
  notes: {
    fontSize: 16,
    marginBottom: 16,
  },
  photo: {
    width: "100%",
    height: 220,
    borderRadius: 8,
    marginBottom: 16,
  },
  noPhoto: {
    fontSize: 14,
    color: "#999",
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#4a90d9",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
  },
});