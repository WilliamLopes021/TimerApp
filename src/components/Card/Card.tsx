import { View, Text, Button, Switch } from "react-native";
import { styles } from "./styles";
import { IAlarmsComponent } from "@/domain/contracts/IAlarmComponent";
import WeekDays from "@/components/WeekDays/WeekDays";

export default function Card({
  hours,
  minutes,
  label,
  isActive,
  days,
  setActiveFn,
  setNewDaysFn,
  description,
  date,
}: IAlarmsComponent) {
  function setNewDay(dayIndex: number): void {
    setNewDaysFn((prev) =>
      prev.includes(dayIndex)
        ? prev.filter((d) => d !== dayIndex)
        : [...prev, dayIndex],
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.timeText}>
          {hours}:{minutes}
        </Text>
        <Switch value={isActive} onValueChange={setActiveFn} />
      </View>

      <Text style={styles.labelText}>{label}</Text>

      <View style={styles.daysRow}>
        <WeekDays activeDays={days} setNewDayFn={setNewDay} />
      </View>
    </View>
  );
}
