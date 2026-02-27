import { Text, View, Button, Pressable } from "react-native";
import { styles } from "../../assets/styles";

export default function Home() {
  return (
    <View style={styles.container}>
      <Pressable style={styles.settingsButton}>
        <Text style={styles.settingsButtonText}>GitHub</Text>
      </Pressable>
      <Pressable style={styles.settingsButton}>
        <Text style={styles.settingsButtonText}>LinkedIn</Text>
      </Pressable>
      <Pressable style={styles.settingsButton}>
        <Text style={styles.settingsButtonText}>Instagram</Text>
      </Pressable>
    </View>
  );
}
