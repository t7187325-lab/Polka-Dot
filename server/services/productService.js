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

const getProductById = async (id) => {
    const [rows] = await db.query("SELECT * FROM products WHERE id = ?", [id]);
    if (!rows[0]) return null;
    const product = rows[0];
    const [images] = await db.query("SELECT * FROM product_images WHERE product_id = ?", [id]);
    const [sizes] = await db.query("SELECT * FROM product_sizes WHERE product_id = ?", [id]);
    const [colors] = await db.query("SELECT * FROM product_colors WHERE product_id = ?", [id]);
    product.images = images;
    product.sizes = sizes;
    product.colors = colors;
    return product;
}

const getProductsByPriceRange = async (minPrice, maxPrice) => {
    const [rows] = await db.query("SELECT * FROM products WHERE price BETWEEN ? AND ?", [minPrice, maxPrice]);
    for (const product of rows) {
        const [images] = await db.query("SELECT * FROM product_images WHERE product_id = ?", [product.id]);
        product.images = images;
    }
    return rows;
}

const getProductsByCategory = async (category) => {
    const [rows] = await db.query("SELECT * FROM products WHERE category = ?", [category]);
    for (const product of rows) {
        const [images] = await db.query("SELECT * FROM product_images WHERE product_id = ?", [product.id]);
        product.images = images;
    }
    return rows;
}

const getDiscountedProducts = async () => {
    const [rows] = await db.query("SELECT * FROM products WHERE discount_percent > 0");
    for (const product of rows) {
        const [images] = await db.query("SELECT * FROM product_images WHERE product_id = ?", [product.id]);
        product.images = images;
    }
    return rows;
}

const getCategories = async () => {
    const [rows] = await db.query("SELECT DISTINCT category FROM products");
    return rows.map((r, i) => ({ id: i + 1, name: r.category }));
}

module.exports = {
    getAllProducts,
    getProductById,
    getProductsByCategory,
    getProductsByPriceRange,
    getDiscountedProducts,
    getCategories
};