import api from "./api";

function authHeader() {
    return {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
    };
}

export function getCategories() {
    return api.get("/categories");
}

export function getCategory(id) {
    return api.get(`/categories/${id}`);
}

export function getCategoriesByGame(gameId) {
    return api.get(`/categories/game/${gameId}`);
}

export function createCategory(data) {
    return api.post(
        "/categories",
        data,
        authHeader(),
    );
}

export function updateCategory(id, data) {
    return api.patch(
        `/categories/${id}`,
        data,
        authHeader(),
    );
}

export function deleteCategory(id) {
    return api.delete(
        `/categories/${id}`,
        authHeader(),
    );
}