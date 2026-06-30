import api from "./api";

export function getProfile(userId) {

    return api.get(

        `/users/${userId}/profile`

    );

}