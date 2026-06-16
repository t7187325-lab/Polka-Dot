const getAllOrders = async () => {
    const response = await fetch("http://localhost:5000/api/admin/orders", {
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    });
    const data = await response.json();
    return data;
};

const getAllUsers = async () => {
    const response = await fetch("http://localhost:5000/api/admin/users",{
         headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    })

    
    ;
    const data = await response.json();
    return data;
};

const getAllProducts = async () => {
    const response = await fetch("http://localhost:5000/api/admin/products",{
         headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    });
    const data = await response.json();
    return data;
}

const createProduct = async (product) => {
    const response = await fetch("http://localhost:5000/api/admin/products", {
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
        const response = await fetch(`http://localhost:5000/api/admin/products/${id}`, {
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
        const response = await fetch(`http://localhost:5000/api/admin/products/${id}`, {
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
    const response = await fetch(`http://localhost:5000/api/admin/orders/${id}/status`, {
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
    const response = await fetch(`http://localhost:5000/api/admin/users/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    });
    const data = await response.json();
    return data;
};
export default {
    getAllOrders,
    getAllUsers,
    getAllProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    deleteUser
};



