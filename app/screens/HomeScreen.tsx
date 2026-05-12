import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
} from "react-native";
import { getCharacters } from "../../services/narutoApi";

interface Character {
    favorites?: number;
    id: number;
    name: string;
    images: string[];
    role?: string;
}

export default function HomeScreen() {
    const [characters, setCharacters] = useState<Character[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        getCharacters().then((data: Character[]) => {
            setCharacters(data);
            setLoading(false);
        });
    }, []);

    if (loading)
        return (
            <ActivityIndicator
                size="large"
                color="#FF6B00"
                style={{ flex: 1 }}
            />
        );

    return (
        <FlatList
            data={characters}
            keyExtractor={(item) => item.id.toString()}
            style={styles.list}
            renderItem={({ item }) => (
                <TouchableOpacity
                    style={styles.card}
                    onPress={() =>
                        router.push({
                            pathname: "/screens/detail",
                            params: {
                                favorites: item.favorites?.toString() ?? "0",
                                id: item.id.toString(),
                                image: item.images?.[0] ?? "",
                                name: item.name,
                                role: item.role ?? "Desconocido",
                            },
                        })
                    }
                >
                    <Image
                        source={{ uri: item.images?.[0] }}
                        style={styles.image}
                    />
                    <Text style={styles.name}>{item.name}</Text>
                </TouchableOpacity>
            )}
        />
    );
}

const styles = StyleSheet.create({
    list: { backgroundColor: "#1a1a2e", flex: 1 },
    card: {
        flexDirection: "row",
        alignItems: "center",
        padding: 12,
        borderBottomWidth: 1,
        borderBottomColor: "#333",
    },
    image: { width: 60, height: 60, borderRadius: 30, marginRight: 12 },
    name: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
