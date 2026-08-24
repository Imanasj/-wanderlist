import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function PlaceDetail() {
  const { name, category, notes } = useLocalSearchParams<{
    name: string;
    category: string;
    notes: string;
  }>();

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.category}>{category}</Text>
      <Text style={styles.notes}>{notes ? notes : "No notes yet."}</Text>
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
  },
});