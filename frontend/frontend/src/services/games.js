import api from "./api";

function authHeader() {
    return {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
    };
}

// =========================
// GET ALL GAMES
// =========================

export function getGames() {
    return api.get("/games");
}

// =========================
// GET ONE GAME
// =========================

export function getGame(id) {
    return api.get(`/games/${id}`);
}

// =========================
// SEARCH GAMES
// =========================

export function searchGames(title) {
    return api.get("/games/search", {
        params: {
            title,
        },
    });
}

// =========================
// CREATE GAME
// =========================

export function createGame(data) {

    const formData = new FormData();

    formData.append(
        "title",
        data.title
    );

    formData.append(
        "description",
        data.description
    );

    if (data.image) {

        formData.append(
            "image",
            data.image
        );

    }

    return api.post(
        "/games",
        formData,
        {
            headers: {
                ...authHeader().headers,
                "Content-Type":
                    "multipart/form-data",
            },
        }
    );
}

// =========================
// UPDATE GAME
// =========================

export function updateGame(id, data) {

    const formData = new FormData();

    formData.append(
        "title",
        data.title
    );

    formData.append(
        "description",
        data.description
    );

    // Hanya kirim image kalau admin
    // memilih gambar baru.

    if (data.image) {

        formData.append(
            "image",
            data.image
        );

    }

    return api.patch(
        `/games/${id}`,
        formData,
        {
            headers: {
                ...authHeader().headers,
                "Content-Type":
                    "multipart/form-data",
            },
        }
    );
}

// =========================
// DELETE GAME
// =========================

export function deleteGame(id) {

    return api.delete(
        `/games/${id}`,
        authHeader()
    );
}