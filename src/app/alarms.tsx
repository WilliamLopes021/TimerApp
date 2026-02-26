import { StyleSheet, Text, View } from "react-native";
import { styles } from "./styles";
import { Link } from "expo-router";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text> Página de alarmes </Text>
      <Link href={"/"}> Voltar </Link>
    </View>
  );
}
