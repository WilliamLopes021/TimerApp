import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: "#0f1621",
    height: "100%",
  },
  title: {
    fontSize: 32,
    marginBottom: 12,
    color: "#fff",
  },
  addAlarmButton: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 20,
    position: "absolute",
    bottom: 20,
    right: 20,
  },
  defaultButton: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  inputContainer: {
    justifyContent: "center",
    gap: 20,
    padding: 20,
  },
  input: {
    borderBottomColor: "#757575",
    flexWrap: "wrap",
    color: "#fff",
    borderBottomWidth: 0.2,
  },
  indexLogo: {
    marginTop: 100,
    padding: 30,
    flexGrow: 0,
    alignSelf: "center",
    alignItems: "center",
    alignContent: "center",
    borderWidth: 2,
    borderRadius: 50,
    borderColor: "#757575",
  },
  logoTitle: {
    flexDirection: "row",
    alignContent: "center",
  },
  desc: {
    color: "#fff",
  },
  circleTimer: {
    marginHorizontal: "auto",
    marginTop: 45,
    width: 330,
    height: 330,
    borderRadius: 175,
    backgroundColor: "#0f1b2d",
    justifyContent: "center",
    alignItems: "center",
  },
  indexDisplay: {
    fontSize: 40,
    color: "#fff",
    fontWeight: "300",
    letterSpacing: 2,
  },
  innerCircle: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#16253d",
    justifyContent: "center",
    alignItems: "center",
  },
  miniCardContainer: {
    flexDirection: "row",
    marginTop: 30,
    gap: 20,
    marginHorizontal: "auto",
  },
  settingsButton: {
    backgroundColor: "#fff",
    marginTop: 10,
    marginHorizontal: 20,
    padding: 10,
    borderRadius: 7,
  },
  settingsButtonText: {
    fontSize: 18,
  },
});
