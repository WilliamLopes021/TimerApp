import { StyleSheet, Text, View, Button } from "react-native";
import { Link, router } from "expo-router";
import { styles } from "./styles";

export default function Home() {
  return (
    <View style={styles.container}>
      <Link href={"/alarms"}> Alguma coisa</Link>
      <Link href={"/options"}> Opções</Link>
    </View>
  );
}
