import { jwtDecode } from "jwt-decode";

export function getToken() {
    try {
        return jwtDecode(localStorage.getItem("accessToken"));
    }
    catch (error) {
        console.error("Error decording token:", error);
        return null;
    }
}