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

export function getRuns() {

    return api.get(

        "/runs",

        authHeader(),

    );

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

    status,

    gameId,

    categoryId,

) {

    return api.get(

        "/runs/admin/filter",

        {

            params: {

                status,

                gameId,

                categoryId,

            },

            headers: {

                Authorization:

                `Bearer ${localStorage.getItem("token")}`,

            },

        },

    );

}