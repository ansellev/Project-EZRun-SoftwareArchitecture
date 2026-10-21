export function getToken() {

    return localStorage.getItem("token");

}

export function getRole() {

    return localStorage.getItem("role");

}

export function isLoggedIn() {

    return !!getToken();

}

export function isGuest() {

    return !getToken();

}

export function isUser() {

    return getRole() === "USER";

}

export function isAdmin() {

    return getRole() === "ADMIN";

}

export function logout() {

    localStorage.clear();

    window.location.href = "/";

}