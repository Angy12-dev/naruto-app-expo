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
import { getCharacters } from "../services/narutoApi";

interface Character {
    id: number;
    name: string;
    images?: string[];
}

export default function HomeScreen() {
    const [characters, setCharacters] = useState<Character[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        getCharacters().then((data) => {
            setCharacters(data);
            setLoading(false);
        });
    }, []);

    if (loading)
        return (
            <ActivityIndicator
                size="large"
                color="#FF6B00"
                style={{ flex: 1, justifyContent: "center" }}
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
                        router.push(`/screens/DetailScreen?id=${item.id}`)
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
