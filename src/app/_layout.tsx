import { Stack, Router } from "expo-router";
import Header from "../components/Header/TabHeader";

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="addAlarm"
        options={{
          headerShown: true,
          header: () => <Header pageName="Alarme" />,
        }}
      />
    </Stack>
  );
}
