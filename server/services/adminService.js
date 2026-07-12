const db = require("../database/mysql");


const getAllProducts = async () => {
    const [rows] = await db.query("SELECT * FROM products");
    for (const product of rows) {
        const [images] = await db.query("SELECT * FROM product_images WHERE product_id = ?", [product.id]);
        const [sizes] = await db.query("SELECT * FROM product_sizes WHERE product_id = ?", [product.id]);
        const [colors] = await db.query("SELECT * FROM product_colors WHERE product_id = ?", [product.id]);
        product.images = images;
        product.sizes = sizes;
        product.colors = colors;
    }
    return rows;
}

const createProduct = async (name, description, price, category, discount_percent) => {
    const [result] = await db.query(
        "INSERT INTO products (name, description, price, category, discount_percent) VALUES (?, ?, ?, ?, ?)",
        [name, description, price, category, discount_percent]);
    return result.insertId;
}

const updateProduct = async (id, name, description, price, category, discount_percent) => {
    const [result] = await db.query(
        "UPDATE products SET name = ?, description = ?, price = ?, category = ?, discount_percent = ? WHERE id = ?",
        [name, description, price, category, discount_percent, id]);
    return result.affectedRows;
}

const deleteProduct = async (id) => {
    const [result] = await db.query("DELETE FROM products WHERE id = ?", [id]);
    return result.affectedRows;
};

const addProductImage = async (productId, imageUrl, isMain, colorName) => {
    if (isMain) await db.query("UPDATE product_images SET is_main = false WHERE product_id = ?", [productId]);
    const [result] = await db.query(
        "INSERT INTO product_images (product_id, image_url, is_main, color_name) VALUES (?, ?, ?, ?)",
        [productId, imageUrl, isMain || false, colorName || null]);
    return result.insertId;
};

const deleteProductImage = async (imageId) => {
    const [result] = await db.query("DELETE FROM product_images WHERE id = ?", [imageId]);
    return result.affectedRows;
};

const setProductSizes = async (productId, sizes) => {
    await db.query("DELETE FROM product_sizes WHERE product_id = ?", [productId]);
    for (const s of sizes) {
        await db.query("INSERT INTO product_sizes (product_id, size, stock, color_name) VALUES (?, ?, ?, ?)",
            [productId, s.size, s.stock || 0, s.color_name || null]);
    }
};

const setProductColors = async (productId, colors) => {
    await db.query("DELETE FROM product_colors WHERE product_id = ?", [productId]);
    for (const c of colors) {
        await db.query("INSERT INTO product_colors (product_id, color_name, color_hex) VALUES (?, ?, ?)",
            [productId, c.color_name, c.color_hex || null]);
    }
};

const getAllOrders =
    async () => {
        const [rows] = await db.query("SELECT * FROM orders");
        return rows;
    }

const updateOrderStatus = async (id, status) => {
    const [result] = await db.query("UPDATE orders SET status = ? WHERE id = ?", [status, id]);
    return result.affectedRows;
}

const getAllUsers = async () => {
    const [rows] = await db.query("SELECT * FROM users")
    return rows;
}

const deleteUser = async (id) => {
    const [result] = await db.query("DELETE FROM users WHERE id=?", [id])
    return result.affectedRows;
}

module.exports = {
    getAllProducts,
    deleteProduct,
    createProduct,
    updateProduct,
    getAllOrders,
    updateOrderStatus,
    getAllUsers,
    deleteUser,
    addProductImage,
    deleteProductImage,
    setProductSizes,
    setProductColors
};