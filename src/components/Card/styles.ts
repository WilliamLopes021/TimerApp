import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1E1E2C",
    borderRadius: 16,
    padding: 18,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6, // Android
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  timeText: {
    fontSize: 42,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 1,
  },

  periodText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#BBBBBB",
    marginLeft: 4,
  },

  labelText: {
    fontSize: 16,
    color: "#AAAAAA",
    marginTop: 6,
  },

  daysRow: {
    flexDirection: "row",
    marginTop: 10,
  },

  dayText: {
    fontSize: 14,
    color: "#666666",
    marginRight: 8,
  },

  dayActive: {
    color: "#4ADE80", // verde ativo
    fontWeight: "600",
  },
});
