import { Link } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import PlaceCard from "../../components/PlaceCard";
import { Place } from "../../lib/types";

const appName = "Wanderlist";
const tagline = "Plan your next adventure";

const validCategories = ["city", "nature", "food", "other"];

export default function Index() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [category, setCategory] = useState("");
  const [errors, setErrors] = useState<{ name?: string; notes?: string; category?: string }>({});

  function validate() {
    const newErrors: { name?: string; notes?: string; category?: string } = {};

    if (name.trim() === "") {
      newErrors.name = "Name is required.";
    }
    if (notes.trim() === "") {
      newErrors.notes = "Notes is required.";
    }
    if (!validCategories.includes(category.trim().toLowerCase())) {
      newErrors.category = "Category must be city, nature, food, or other.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleAddPlace() {
    if (!validate()) {
      return;
    }

    const newPlace: Place = {
      id: Date.now().toString(),
      name: name.trim(),
      notes: notes.trim(),
      category: category.trim().toLowerCase() as Place["category"],
    };

    setPlaces([...places, newPlace]);
    setName("");
    setNotes("");
    setCategory("");
    setErrors({});
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>{appName}</Text>
        <Text style={styles.tagline}>{tagline}</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="e.g. Kyoto, Japan"
        />
        {errors.name && <Text style={styles.error}>{errors.name}</Text>}

        <Text style={styles.label}>Notes</Text>
        <TextInput
          style={styles.input}
          value={notes}
          onChangeText={setNotes}
          placeholder="e.g. Visit in spring"
        />
        {errors.notes && <Text style={styles.error}>{errors.notes}</Text>}

        <Text style={styles.label}>Category</Text>
        <TextInput
          style={styles.input}
          value={category}
          onChangeText={setCategory}
          placeholder="city / nature / food / other"
        />
        {errors.category && <Text style={styles.error}>{errors.category}</Text>}

        <Pressable style={styles.button} onPress={handleAddPlace}>
          <Text style={styles.buttonText}>Add place</Text>
        </Pressable>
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

      <View style={styles.list}>
        <Text style={styles.listTitle}>Your added places</Text>
        {places.map((p) => (
          <Link
            key={p.id}
            href={{
              pathname: "/place/[id]",
              params: {
                id: p.id,
                name: p.name,
                category: p.category,
                notes: p.notes,
              },
            }}
            asChild
          >
            <Pressable style={styles.listRow}>
              <PlaceCard name={p.name} category={p.category} notes={p.notes} />
            </Pressable>
          </Link>
        ))}
      </View>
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
  form: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginTop: 4,
  },
  error: {
    color: "red",
    fontSize: 12,
    marginTop: 4,
  },
  button: {
    backgroundColor: "#4a90d9",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
    marginTop: 16,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
  },
  list: {
    marginTop: 24,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  listRow: {
    marginBottom: 4,
  },
});