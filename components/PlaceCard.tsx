import { Image, StyleSheet, Text, View } from "react-native";

type PlaceCardProps = {
  name: string;
  category: string;
  notes: string;
  imageUrl?: string;
};

export default function PlaceCard({ name, category, notes, imageUrl }: PlaceCardProps) {
  return (
    <View style={styles.card}>
      {imageUrl && (
        <Image source={{ uri: imageUrl }} style={styles.image} />
      )}
      <View style={styles.row}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.category}>{category}</Text>
      </View>
      <Text style={styles.notes}>{notes}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f2f2f2",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 8,
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
  },
  category: {
    fontSize: 14,
    color: "#666",
  },
  notes: {
    marginTop: 6,
    fontSize: 14,
    color: "#333",
  },
});