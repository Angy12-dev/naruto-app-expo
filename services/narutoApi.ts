import axios from "axios";

const BASE_URL = "https://api.jikan.moe/v4";
const NARUTO_ANIME_ID = 20;

type JikanCharacterListItem = {
    character: {
        mal_id: number;
        name: string;
        images?: {
            jpg?: {
                image_url?: string;
            };
        };
    };
    favorites?: number;
    role?: string;
};

export const getCharacters = async (page = 1) => {
    const response = await axios.get(
        `${BASE_URL}/anime/${NARUTO_ANIME_ID}/characters`,
    );
    const start = (page - 1) * 20;

    return response.data.data
        .slice(start, start + 20)
        .map((item: JikanCharacterListItem) => ({
            favorites: item.favorites ?? 0,
            id: item.character.mal_id,
            images: [item.character.images?.jpg?.image_url].filter(Boolean),
            name: item.character.name,
            role: item.role ?? "Desconocido",
        }));
};

export const getCharacterById = async (id: number) => {
    const response = await axios.get(`${BASE_URL}/characters/${id}/full`);
    const character = response.data.data;

    return {
        about: character.about,
        favorites: character.favorites,
        id: character.mal_id,
        images: [character.images?.jpg?.image_url].filter(Boolean),
        name: character.name,
        nicknames: character.nicknames ?? [],
        voices: character.voices ?? [],
    };
};

export default { getCharacters, getCharacterById };
