import React from "react";
import { View, Text, StyleSheet, Dimensions, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const attendance = [
  { id: "1", date: "2025-12-01", status: "Present" },
  { id: "2", date: "2025-12-02", status: "Present" },
  { id: "3", date: "2025-12-03", status: "Absent" },
  { id: "4", date: "2025-12-04", status: "Present" },
  { id: "5", date: "2025-12-05", status: "Present" },
];

const AttendanceScreen = () => {
  const totalDays = attendance.length;
  const presentDays = attendance.filter(
    (item) => item.status === "Present"
  ).length;
  const absentDays = totalDays - presentDays;
  const attendancePercentage = ((presentDays / totalDays) * 100).toFixed(1);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Attendance</Text>
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Attendance Summary</Text>
        <View style={styles.summaryRow}>
          <View style={styles.summaryItem}>
            <Ionicons name="calendar" size={30} color="#6200ee" />
            <Text style={styles.summaryValue}>{totalDays}</Text>
            <Text style={styles.summaryLabel}>Total Days</Text>
          </View>
          <View style={styles.summaryItem}>
            <Ionicons name="checkmark-circle" size={30} color="#28a745" />
            <Text style={styles.summaryValue}>{presentDays}</Text>
            <Text style={styles.summaryLabel}>Present</Text>
          </View>
          <View style={styles.summaryItem}>
            <Ionicons name="close-circle" size={30} color="#dc3545" />
            <Text style={styles.summaryValue}>{absentDays}</Text>
            <Text style={styles.summaryLabel}>Absent</Text>
          </View>
        </View>
        <Text style={styles.percentage}>
          Attendance: {attendancePercentage}%
        </Text>
      </View>
      <Text style={styles.sectionTitle}>Recent Records</Text>
      {attendance.map((item) => (
        <View key={item.id} style={styles.card}>
          <View style={styles.cardRow}>
            <Ionicons
              name={
                item.status === "Present" ? "checkmark-circle" : "close-circle"
              }
              size={24}
              color={item.status === "Present" ? "#28a745" : "#dc3545"}
            />
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>{item.date}</Text>
              <Text
                style={[
                  styles.cardText,
                  { color: item.status === "Present" ? "#28a745" : "#dc3545" },
                ]}
              >
                {item.status}
              </Text>
            </View>
          </View>
        </View>
      ))}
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
  summaryCard: {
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
  summaryTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#6200ee",
    marginBottom: 15,
    textAlign: "center",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 15,
  },
  summaryItem: {
    alignItems: "center",
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#6200ee",
    marginTop: 5,
  },
  summaryLabel: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
  percentage: {
    fontSize: 18,
    fontWeight: "600",
    color: "#28a745",
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
    marginBottom: 15,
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
});

export default AttendanceScreen;
