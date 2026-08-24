import { StyleSheet, Text, View } from "react-native";

export default function Settings() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.line}>Wanderlist</Text>
      <Text style={styles.line}>Application Development 2 (Mobile)</Text>
      <Text style={styles.line}>v1.0.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 16,
  },
  line: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
});