import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabLayout() {
    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Personajes",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons color={color} name="people" size={size} />
                    ),
                }}
            />
            <Tabs.Screen
                name="explore"
                options={{
                    title: "Explorar",
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            color={color}
                            name="information-circle"
                            size={size}
                        />
                    ),
                }}
            />
        </Tabs>
    );
}
