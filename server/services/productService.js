const db = require("../database/mysql");

const getAllProducts = async () => {
    const [rows] = await db.query("SELECT * FROM products");
    return rows;
}

const getProductById = async (id) => {
    const [rows] = await db.query("SELECT * FROM products WHERE id = ?", [id]);
    return rows[0];
}

const getProductsByPriceRange = async (minPrice, maxPrice) => {
    const [rows] = await db.query("SELECT * FROM products WHERE price BETWEEN ? AND ?", [minPrice, maxPrice]);
    return rows;
}

const getProductsByCategory = async (category) => {
    const [rows] = await db.query(
        `SELECT p.* FROM products p
        JOIN product_categories pc ON p.id = pc.product_id
        JOIN categories c ON pc.category_id = c.id
        WHERE c.name = ?`,
        [category]
    );
    return rows;
}

const getDiscountedProducts = async () => {
    const [rows] = await db.query("SELECT * FROM products WHERE discount_percent > 0");
    return rows;
}

const getCategories = async () => {
    const [rows] = await db.query("SELECT * FROM categories");
    return rows;
}

module.exports = {
    getAllProducts,
    getProductById,
    getProductsByCategory,
    getProductsByPriceRange,
    getDiscountedProducts,
    getCategories
};