import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  daysContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },

  dayButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#2A2A2A",
  },

  dayButtonActive: {
    backgroundColor: "#060f88",
  },

  dayText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#AAAAAA",
  },

  dayTextActive: {
    color: "#dfdada",
  },
});
