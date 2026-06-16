const BASE = "/api/products";

export const getAllProducts = async () => {
    const response = await fetch(BASE);
    return response.json();
};

export const getProductById = async (id) => {
    const response = await fetch(`${BASE}/${id}`);
    return response.json();
};

export const getProductsByCategory = async (category) => {
    const response = await fetch(`${BASE}/category/${category}`);
    return response.json();
};

export const getProductsByPriceRange = async (min, max) => {
    const response = await fetch(`${BASE}/price-range/${min}/${max}`);
    return response.json();
};

export const getDiscountedProducts = async () => {
    const response = await fetch(`${BASE}/discounted`);
    return response.json();
};

export const getCategories = async () => {
    const response = await fetch(`${BASE}/categories`);
    return response.json();
};