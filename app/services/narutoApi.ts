import axios from "axios";

const BASE_URL = "https://narutodb.xyz/api";

export const getCharacters = async (page = 1) => {
    const response = await axios.get(
        `${BASE_URL}/character?page=${page}&limit=20`,
    );
    return response.data.characters;
};

export const getCharacterById = async (id: number) => {
    const response = await axios.get(`${BASE_URL}/character/${id}`);
    return response.data;
};
