const getAllOrders = async () => {
    const response = await fetch("/api/admin/orders", {
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    });
    const data = await response.json();
    return data;
};

const getAllUsers = async () => {
    const response = await fetch("/api/admin/users", {
         headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    })

    
    ;
    const data = await response.json();
    return data;
};

const getAllProducts = async () => {
    const response = await fetch("/api/admin/products", {
         headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    });
    const data = await response.json();
    return data;
}

const createProduct = async (product) => {
    const response = await fetch("/api/admin/products", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        },

        body: JSON.stringify(product)
    });
    const data = await response.json();
    return data;
}

const updateProduct =
    async (id, productData) => {
        const response = await fetch(`/api/admin/products/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
            body: JSON.stringify(productData)
        });
        const data = await response.json();
        return data;
    }

const deleteProduct =
    async (id) => {
        const response = await fetch(`/api/admin/products/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },
        });
        const data = await response.json();
        return data;
    }

const updateOrderStatus = async (id, status) => {
    const response = await fetch(`/api/admin/orders/${id}/status`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({ status })
    });
    const data = await response.json();
    return data;
};

const deleteUser = async (id) => {
    const response = await fetch(`/api/admin/users/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    });
    const data = await response.json();
    return data;
};
const addProductImage = async (productId, imageUrl, isMain) => {
    const response = await fetch(`/api/admin/products/${productId}/images`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${localStorage.getItem("token")}` },
        body: JSON.stringify({ image_url: imageUrl, is_main: isMain })
    });
    return response.json();
};

const deleteProductImage = async (productId, imageId) => {
    const response = await fetch(`/api/admin/products/${productId}/images/${imageId}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${localStorage.getItem("token")}` }
    });
    return response.json();
};

const setProductSizes = async (productId, sizes) => {
    const response = await fetch(`/api/admin/products/${productId}/sizes`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${localStorage.getItem("token")}` },
        body: JSON.stringify({ sizes })
    });
    return response.json();
};

const setProductColors = async (productId, colors) => {
    const response = await fetch(`/api/admin/products/${productId}/colors`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${localStorage.getItem("token")}` },
        body: JSON.stringify({ colors })
    });
    return response.json();
};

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



