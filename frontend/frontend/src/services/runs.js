import api from "./api";

function authHeader() {

    return {

        headers: {

            Authorization: `Bearer ${localStorage.getItem("token")}`,

        },

    };

}

export function submitRun(data) {

    return api.post(

        "/runs",

        data,

        authHeader(),

    );

}

export function getRuns(page = 1, limit = 50) {
    return api.get("/runs", {
        params: { page, limit },
        ...(localStorage.getItem("token") ? authHeader() : {}),
    });
}

export function getLeaderboard(gameId, categoryId) {

    return api.get(

        `/runs/leaderboard/${gameId}/${categoryId}`

    );

}

export function getDashboardStats() {

    return api.get(

        "/runs/stats/dashboard"

    );

}

export function getRun(id) {

    return api.get(

        `/runs/${id}`

    );

}

export function getRunsByUser(userId) {

    return api.get(

        `/runs/user/${userId}`

    );

}

export function approveRun(id) {

    return api.patch(

        `/runs/${id}/approve`,

        {},

        authHeader(),

    );

}

export function rejectRun(id) {

    return api.patch(

        `/runs/${id}/reject`,

        {},

        authHeader(),

    );

}

export function getAdminRuns(
    statusOrParams,
    gameId,
    categoryId,
) {
    const params =
        typeof statusOrParams === "object" && statusOrParams !== null
            ? {
                status: statusOrParams.status || undefined,
                gameId: statusOrParams.gameId || statusOrParams.game_id || undefined,
                categoryId: statusOrParams.categoryId || statusOrParams.category_id || undefined,
            }
            : {
                status: statusOrParams || undefined,
                gameId: gameId || undefined,
                categoryId: categoryId || undefined,
            };

    return api.get(
        "/runs/admin/filter",
        {
            params,
            headers: {
                Authorization:
                `Bearer ${localStorage.getItem("token")}`,
            },
        },
    );
}