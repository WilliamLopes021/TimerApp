import { Text, View, Button, Pressable } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { useState } from "react";
import { styles } from "../../assets/styles";
import MiniCard from "@/components/MiniCard/MiniCard";

export default function Home() {
  const [isActive, setIsActive] = useState<boolean>(false);

  function toggleActive() {
    setIsActive((prev) => !prev);
  }

  return (
    <View style={styles.container}>
      <View style={styles.indexLogo}>
        <View style={styles.logoTitle}>
          <FontAwesome name="circle-o-notch" size={40} color={"#fff"} />
          <Text style={styles.title}> TimerApp </Text>
        </View>
        <Text style={styles.desc}>Seu tempo, sua meta</Text>
      </View>
      <View style={styles.circleTimer}>
        <View style={styles.innerCircle}>
          <Text style={styles.indexDisplay}>00:00</Text>
        </View>
      </View>
      <View style={styles.miniCardContainer}>
        <MiniCard min={5} isActive={isActive} changeToActive={toggleActive} />
        <MiniCard min={10} isActive={isActive} changeToActive={toggleActive} />
        <MiniCard min={25} isActive={isActive} changeToActive={toggleActive} />
        <MiniCard min={45} isActive={isActive} changeToActive={toggleActive} />
      </View>

      <View>
        <Pressable>
          <FontAwesome />
        </Pressable>
        <Pressable>
          <FontAwesome />
        </Pressable>
        <Pressable>
          <FontAwesome />
        </Pressable>
      </View>
    </View>
  );
}
