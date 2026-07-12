import { safeFetch } from "./errorHandler";

const fetchWithAuth = (url, options = {}) =>
    safeFetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`,
            ...options.headers
        }
    });

const getAllOrders = () => fetchWithAuth("/api/admin/orders");

const getAllUsers = () => fetchWithAuth("/api/admin/users");

const getAllProducts = () => fetchWithAuth("/api/admin/products");

const createProduct = (product) => fetchWithAuth("/api/admin/products", {
    method: "POST",
    body: JSON.stringify(product)
});

const updateProduct = (id, productData) => fetchWithAuth(`/api/admin/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(productData)
});

const deleteProduct = (id) => fetchWithAuth(`/api/admin/products/${id}`, {
    method: "DELETE"
});

const updateOrderStatus = (id, status) => fetchWithAuth(`/api/admin/orders/${id}/status`, {
    method: "PUT",
    body: JSON.stringify({ status })
});

const deleteUser = (id) => fetchWithAuth(`/api/admin/users/${id}`, {
    method: "DELETE"
});

const addProductImage = (productId, imageUrl, isMain, colorName) => fetchWithAuth(`/api/admin/products/${productId}/images`, {
    method: "POST",
    body: JSON.stringify({ image_url: imageUrl, is_main: isMain, color_name: colorName || null })
});

const deleteProductImage = (productId, imageId) => fetchWithAuth(`/api/admin/products/${productId}/images/${imageId}`, {
    method: "DELETE"
});

const setProductSizes = (productId, sizes) => fetchWithAuth(`/api/admin/products/${productId}/sizes`, {
    method: "PUT",
    body: JSON.stringify({ sizes })
});

const setProductColors = (productId, colors) => fetchWithAuth(`/api/admin/products/${productId}/colors`, {
    method: "PUT",
    body: JSON.stringify({ colors })
});

export default {
    getAllOrders,
    getAllUsers,
    getAllProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    addProductImage,
    deleteProductImage,
    setProductSizes,
    setProductColors,
    updateOrderStatus,
    deleteUser
};



