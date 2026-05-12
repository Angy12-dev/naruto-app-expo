import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function DetailScreen() {
    const { favorites, image, name, role } = useLocalSearchParams<{
        favorites?: string;
        image?: string;
        name?: string;
        role?: string;
    }>();
    const router = useRouter();

    return (
        <ScrollView style={styles.container}>
            {image ? (
                <Image source={{ uri: image }} style={styles.image} />
            ) : (
                <View style={styles.imagePlaceholder} />
            )}
            <View style={styles.info}>
                <Text style={styles.name}>{name || "Personaje"}</Text>
                <Text style={styles.label}>
                    Rol: <Text style={styles.value}>{role || "Desconocido"}</Text>
                </Text>
                <Text style={styles.label}>
                    Favoritos:{" "}
                    <Text style={styles.value}>{favorites || "0"}</Text>
                </Text>
                <Text style={styles.description}>
                    Informacion cargada desde la lista de personajes de Naruto.
                </Text>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => router.back()}
                >
                    <Text style={styles.buttonText}>Volver</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { backgroundColor: "#1a1a2e", flex: 1 },
    image: { width: "100%", height: 360, resizeMode: "cover" },
    imagePlaceholder: { backgroundColor: "#24243f", height: 260 },
    info: { padding: 20 },
    name: {
        color: "#FF6B00",
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 16,
    },
    label: { color: "#aaa", fontSize: 16, marginBottom: 8 },
    value: { color: "#fff", fontWeight: "bold" },
    description: { color: "#ccc", fontSize: 14, lineHeight: 20, marginTop: 12 },
    button: {
        alignItems: "center",
        backgroundColor: "#FF6B00",
        borderRadius: 8,
        marginTop: 20,
        padding: 12,
    },
    buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
