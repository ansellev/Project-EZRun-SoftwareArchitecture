import api from "./api";

export function getGames() {
    return api.get("/games");
}

export function getGame(id) {
    return api.get(`/games/${id}`);
}

export function searchGames(title) {
    return api.get(`/games/search?title=${title}`);
}

export function createGame(data) {
    return api.post("/games", data, {
        headers: {
            Authorization:
                `Bearer ${localStorage.getItem("token")}`,
        },
    });
}

export function updateGame(id, data) {
    return api.patch(
        `/games/${id}`,
        data,
        {
            headers: {
                Authorization:
                    `Bearer ${localStorage.getItem("token")}`,
            },
        },
    );
}

export function deleteGame(id) {
    return api.delete(`/games/${id}`, {
        headers: {
            Authorization:
                `Bearer ${localStorage.getItem("token")}`,
        },
    });
}