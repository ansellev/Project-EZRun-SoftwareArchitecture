import api from "./api";

function authHeader() {

    return {

        headers: {

            Authorization:
                `Bearer ${localStorage.getItem("token")}`,

        },

    };

}

export function getComments(runId) {

    return api.get(

        `/comments/run/${runId}`

    );

}

export function createComment(data) {

    return api.post(

        "/comments",

        data,

        authHeader(),

    );

}

export function deleteComment(id) {

    return api.delete(

        `/comments/${id}`,

        authHeader(),

    );

}