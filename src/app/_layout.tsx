import { Tabs } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";
import { BottomTabNavigationOptions } from "@react-navigation/bottom-tabs";
import Header from "../components/Header/TabHeader";

export default function Layout() {
  const configStyleTabBar: BottomTabNavigationOptions = {
    tabBarActiveTintColor: "#f5f5f8",
    tabBarInactiveTintColor: "rgb(114, 114, 114)",
    tabBarStyle: {
      backgroundColor: "#010116",
    },
  };

  return (
    <Tabs screenOptions={configStyleTabBar}>
      <Tabs.Screen
        name="index"
        options={{
          header: () => <Header pageName="Home" />,
          headerBackgroundContainerStyle: {
            backgroundColor: "#010116",
          },
          tabBarIcon: ({ focused, color, size }) => {
            return focused ? (
              <FontAwesome name="home" size={size} color={color} />
            ) : (
              <FontAwesome name="home" size={size} color={color} />
            );
          },
        }}
      />
      <Tabs.Screen
        name="alarms"
        options={{
          title: "Alarmes",
          header: () => <Header pageName="Alarmes" />,
          tabBarIcon: ({ focused, color, size }) => {
            return focused ? (
              <FontAwesome name="bell" size={size} color={color} />
            ) : (
              <FontAwesome name="bell" size={size} color={color} />
            );
          },
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Configurações",
          header: () => <Header pageName="Configurações" />,
          tabBarIcon: ({ focused, color, size }) => {
            return focused ? (
              <FontAwesome name="gear" size={size} color={color} />
            ) : (
              <FontAwesome name="gear" size={size} color={color} />
            );
          },
        }}
      />
    </Tabs>
  );
}
