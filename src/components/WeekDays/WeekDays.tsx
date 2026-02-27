import { View, Text, Pressable } from "react-native";
import { styles } from "./styles";

export default function WeekDays({
  activeDays,
  setNewDayFn,
}: {
  activeDays: number[];
  setNewDayFn: any;
}) {
  const days = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

  return (
    <View style={styles.daysContainer}>
      {days.map((day, index) => {
        const isActive = activeDays.includes(index);
        return (
          <Pressable
            key={index}
            onPress={() => setNewDayFn(index)}
            style={[styles.dayButton, isActive && styles.dayButtonActive]}
          >
            <Text style={[styles.dayText, isActive && styles.dayTextActive]}>
              {day}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
