const productService = require("../services/productService");

const getAllProducts = async (req, res, next) => {
    try {
        const products = await productService.getAllProducts();
        res.json(products);
    } catch (error) {
        next(error);
    }
}

const getProductById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const product = await productService.getProductById(id);
        if (!product) return res.status(404).json({ msg: "Product not found" });
        res.json(product);
    } catch (error) {
        next(error);
    }
}

const getProductsByCategory = async (req, res, next) => {
    try {
        const { category } = req.params;
        const products = await productService.getProductsByCategory(category);
        res.json(products);
    } catch (error) {
        next(error);
    }
}

const getProductsByPriceRange = async (req, res, next) => {
    try {
        const { minPrice, maxPrice } = req.params;
        const products = await productService.getProductsByPriceRange(minPrice, maxPrice);
        res.json(products);
    } catch (error) {
        next(error);
    }
}

const getDiscountedProducts = async (req, res, next) => {
    try {
        const products = await productService.getDiscountedProducts();
        res.json(products);
    } catch (error) {
        next(error);
    }
}

const getCategories = async (req, res, next) => {
    try {
        const categories = await productService.getCategories();
        res.json(categories);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getAllProducts,
    getProductById,
    getProductsByCategory,
    getProductsByPriceRange,
    getDiscountedProducts,
    getCategories
};