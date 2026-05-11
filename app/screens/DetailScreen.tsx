import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { getCharacterById } from "../services/narutoApi";

export default function DetailScreen() {
    const { id } = useLocalSearchParams();
    const [character, setCharacter] = useState<any>(null);
    const router = useRouter();

    useEffect(() => {
        getCharacterById(Number(id)).then((data) => setCharacter(data));
    }, [id]);

    if (!character)
        return (
            <ActivityIndicator
                size="large"
                color="#FF6B00"
                style={{ flex: 1 }}
            />
        );

    return (
        <ScrollView style={styles.container}>
            <Image
                source={{ uri: character.images?.[0] }}
                style={styles.image}
            />
            <View style={styles.info}>
                <Text style={styles.name}>{character.name}</Text>
                <Text style={styles.label}>
                    Aldea:{" "}
                    <Text style={styles.value}>
                        {character.personal?.affiliation || "Desconocida"}
                    </Text>
                </Text>
                <Text style={styles.label}>
                    Género:{" "}
                    <Text style={styles.value}>
                        {character.personal?.sex || "Desconocido"}
                    </Text>
                </Text>
                <Text style={styles.label}>
                    Rango:{" "}
                    <Text style={styles.value}>
                        {character.rank?.ninjaRank?.["Part II"] ||
                            character.rank?.ninjaRank?.["Part I"] ||
                            "Sin rango"}
                    </Text>
                </Text>
                {character.jutsu && (
                    <>
                        <Text style={styles.label}>Jutsus:</Text>
                        {character.jutsu
                            .slice(0, 5)
                            .map((j: string, i: number) => (
                                <Text key={i} style={styles.jutsu}>
                                    • {j}
                                </Text>
                            ))}
                    </>
                )}
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => router.back()}
                >
                    <Text style={styles.buttonText}>← Volver</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { backgroundColor: "#1a1a2e", flex: 1 },
    image: { width: "100%", height: 300, resizeMode: "cover" },
    info: { padding: 20 },
    name: {
        color: "#FF6B00",
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 12,
    },
    label: { color: "#aaa", fontSize: 14, marginBottom: 6 },
    value: { color: "#fff", fontWeight: "bold" },
    jutsu: { color: "#ccc", fontSize: 13, marginLeft: 8, marginBottom: 4 },
    button: {
        backgroundColor: "#FF6B00",
        padding: 12,
        borderRadius: 8,
        marginTop: 20,
        alignItems: "center",
    },
    buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
