const fetch = require('node-fetch');

const getAllProducts = async () => {
    const response = await fetch('/api/products');
    return response.json();
};

const getProductById = async (id) => {
    const response = await fetch(`/api/products/${id}`);
    return response.json();
};

const getProductsByCategory = async (category) => {
    const response = await fetch(`/api/products/category/${category}`);
    return response.json();
};

const getProductsByPriceRange = async (min, max) => {
    const response = await fetch(`/api/products/price?min=${min}&max=${max}`);
    return response.json();
};

const getDiscountedProducts = async () => {
    const response = await fetch('/api/products/discounted');
    return response.json();
};

module.exports = {
    getAllProducts,
    getProductById,
    getProductsByCategory,
    getProductsByPriceRange,
    getDiscountedProducts
};