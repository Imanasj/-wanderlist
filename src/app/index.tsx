import { ScrollView, StyleSheet, Text, View } from "react-native";
import PlaceCard from "../../components/PlaceCard";

const appName = "Wanderlist";
const tagline = "Plan your next adventure";

export default function Index() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>{appName}</Text>
        <Text style={styles.tagline}>{tagline}</Text>
      </View>

      <PlaceCard
     name="Kyoto, Japan"
     category="City"
      notes="Visit in cherry blossom season if possible."
     imageUrl="https://images.squarespace-cdn.com/content/v1/5ecb60191a267019b824fb8a/540abac5-f959-4293-8ea6-eade0bd8686f/shutterstock_jikkokubune.jpg"
    />
      <PlaceCard
        name="Banff National Park"
        category="Nature"
        notes="Hike the Johnston Canyon trail early to avoid crowds."
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
  },
  tagline: {
    fontSize: 16,
    color: "#666",
    marginTop: 4,
  },
});