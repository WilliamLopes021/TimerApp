import { TextInput, View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../assets/styles";

export default function Alarms() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inputContainer}>
        <Text style={styles.title}>Novo Alarme</Text>
        <TextInput
          placeholder="Insira as horas..."
          placeholderTextColor={"#fff"}
          style={styles.input}
        />
        <TextInput
          placeholder="Insira os minutos..."
          placeholderTextColor={"#fff"}
          style={styles.input}
        />
        <TextInput
          placeholder="Assunto..."
          placeholderTextColor={"#fff"}
          style={styles.input}
        />
        <TextInput
          placeholder="Descrição..."
          placeholderTextColor={"#fff"}
          style={styles.input}
          multiline
        />

        <Pressable style={styles.defaultButton}>
          <Text>Criar</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
