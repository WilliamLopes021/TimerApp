import { ScrollView, useWindowDimensions } from "react-native";
import { useState } from "react";
import { styles } from "../../assets/styles";
import { FontAwesome } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import Card from "@/components/Card/Card";

export default function Alarms() {
  const [active, setActive] = useState(false);
  const [days, setDays] = useState<number[]>([0, 2]);

  const { height } = useWindowDimensions();

  function toggleActive() {
    setActive((prev) => !prev);
  }

  return (
    <>
      <ScrollView style={{ height: height, backgroundColor: "#0f1621" }}>
        <Card
          label="Treino"
          hours={12}
          minutes={30}
          description="somethin"
          days={days}
          isActive={active}
          setActiveFn={toggleActive}
          setNewDaysFn={setDays}
        ></Card>
      </ScrollView>
      <Link href={"addAlarm"} style={styles.addAlarmButton}>
        <FontAwesome name="plus" size={24} color="black" />
      </Link>
    </>
  );
}
