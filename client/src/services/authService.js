import { safeFetch } from "./errorHandler";

const BASE = "/api/auth";

export const login = (email, password) =>
    safeFetch(`${BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    });

export const register = (full_name, email, password) =>
    safeFetch(`${BASE}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ full_name, email, password }),
    });