import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./styles";
import { Link } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";

export default function Header(props: { pageName: string }) {
  return (
    <SafeAreaView style={styles.container}>
      <FontAwesome name="clock-o" size={24} color="#f5f5f8" />
      <Text style={styles.title}>{props.pageName}</Text>
    </SafeAreaView>
  );
}
