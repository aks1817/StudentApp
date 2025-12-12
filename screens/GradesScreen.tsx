import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  FlatList,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const grades = [
  { id: "1", subject: "Math", grade: "A" },
  { id: "2", subject: "Science", grade: "B+" },
  { id: "3", subject: "English", grade: "A-" },
  { id: "4", subject: "History", grade: "B" },
  { id: "5", subject: "Geography", grade: "A+" },
  { id: "6", subject: "Art", grade: "B-" },
  { id: "7", subject: "Physical Education", grade: "A" },
];

const GradesScreen = () => {
  const navigation = useNavigation() as any;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Grades</Text>
      <FlatList
        data={grades}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardRow}>
              <Ionicons name="school" size={24} color="#6200ee" />
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{item.subject}</Text>
                <Text style={styles.cardText}>Grade: {item.grade}</Text>
              </View>
            </View>
          </View>
        )}
        style={{ width: width * 0.9 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#333",
    marginBottom: 30,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    width: "100%",
    marginBottom: 12,
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  cardContent: {
    marginLeft: 12,
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  cardText: {
    fontSize: 16,
    color: "#666",
  },
  button: {
    backgroundColor: "#6200ee",
    padding: 16,
    borderRadius: 12,
    width: width * 0.9,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30,
    shadowColor: "#6200ee",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 8,
  },
});

export default GradesScreen;
