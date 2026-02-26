import { View, Text, Button, Switch } from "react-native";
import { styles } from "./styles";

export default function Card() {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.timeText}>06:30</Text>
        <Switch value={true} />
      </View>

      <Text style={styles.labelText}>Treino</Text>

      <View style={styles.daysRow}>
        <Text style={[styles.dayText, styles.dayActive]}>Seg</Text>
        <Text style={styles.dayText}>Ter</Text>
        <Text style={styles.dayText}>Qua</Text>
      </View>
    </View>
  );
}
