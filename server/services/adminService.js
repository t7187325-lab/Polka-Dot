const db = require("../database/mysql");


const getAllProducts = async () => {
    const [rows] = await db.query("SELECT * FROM products");
    return rows;
}

const createProduct = async (title, description, price, discount_percent, categories) => {
    const [result] = await db.query(
        "INSERT INTO products (title,description,price,discount_percent) VALUES (?,?,?,?)",
        [title, description, price, discount_percent]);
    const productId = result.insertId;

    for (const category of categories) {
        await db.query(
            "INSERT INTO product_categories (product_id, category_id) VALUES (?, ?)",
            [productId, category]
        );
    }
    return productId;
}

const updateProduct = async (id, title, description, price, discount_percent, categories) => {
    const [result] = await db.query(
        "UPDATE products SET title = ?, description = ?, price = ?, discount_percent = ? WHERE id = ?",
        [title, description, price, discount_percent, id]);
        
    await db.query("DELETE FROM product_categories WHERE product_id = ?", [id]);

    for (const categoryId of categories) {
        await db.query(
            "INSERT INTO product_categories (product_id, category_id) VALUES (?, ?)",
            [id, categoryId]
        );
    }
    return result.affectedRows;
}

const deleteProduct = async (id) => {
    const [result] = await db.query("DELETE FROM products WHERE id = ?", [id]);
    return result.affectedRows;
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
    deleteUser
};