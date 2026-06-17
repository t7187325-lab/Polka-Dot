import { safeFetch } from "./errorHandler";

const BASE = "/api/products";

export const getAllProducts = () => safeFetch(BASE);

export const getProductById = (id) => safeFetch(`${BASE}/${id}`);

export const getProductsByCategory = (category) => safeFetch(`${BASE}/category/${category}`);

export const getProductsByPriceRange = (min, max) => safeFetch(`${BASE}/price-range/${min}/${max}`);

export const getDiscountedProducts = () => safeFetch(`${BASE}/discounted`);

export const getCategories = () => safeFetch(`${BASE}/categories`);