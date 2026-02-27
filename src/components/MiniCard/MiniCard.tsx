import { View, Text, Pressable } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { styles } from "./styles";

export default function MiniCard({
  min,
  isActive,
  changeToActive,
}: {
  min: number;
  isActive: boolean;
  changeToActive: any;
}) {
  return (
    <Pressable onPress={changeToActive} style={styles.container}>
      <View>
        <FontAwesome name="play-circle-o" size={25}/>
      </View>
      <Text>{min}</Text>
    </Pressable>
  );
}
