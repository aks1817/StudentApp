import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const ProfileScreen = () => {
  const navigation = useNavigation() as any;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Student Profile</Text>
      <View style={styles.profileHeader}>
        <Ionicons name="person-circle" size={80} color="#6200ee" />
        <Text style={styles.profileName}>John Doe</Text>
        <Text style={styles.profileId}>ID: 12345</Text>
      </View>
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="information-circle" size={24} color="#6200ee" />
          <Text style={styles.sectionTitle}>Personal Information</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>john.doe@example.com</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Phone:</Text>
          <Text style={styles.value}>+1 234 567 890</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Address:</Text>
          <Text style={styles.value}>123 Main St, City</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Date of Birth:</Text>
          <Text style={styles.value}>2010-05-15</Text>
        </View>
      </View>
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="school" size={24} color="#6200ee" />
          <Text style={styles.sectionTitle}>Academic Information</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Grade:</Text>
          <Text style={styles.value}>10th</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Enrollment Date:</Text>
          <Text style={styles.value}>2023-09-01</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Guardian:</Text>
          <Text style={styles.value}>Jane Doe</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>GPA:</Text>
          <Text style={styles.value}>3.8</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#333",
    marginBottom: 20,
    textAlign: "center",
  },
  profileHeader: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
    alignItems: "center",
    marginBottom: 20,
  },
  profileName: {
    fontSize: 24,
    fontWeight: "700",
    color: "#6200ee",
    marginTop: 10,
  },
  profileId: {
    fontSize: 16,
    color: "#666",
    marginTop: 5,
  },
  section: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#6200ee",
    marginLeft: 10,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  value: {
    fontSize: 16,
    color: "#666",
  },
});

export default ProfileScreen;
