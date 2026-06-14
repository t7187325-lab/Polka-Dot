const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

router.get("/products", productController.getAllProducts);
router.get("/products/category/:category", productController.getProductsByCategory);
router.get("/products/price-range/:minPrice/:maxPrice", productController.getProductsByPriceRange);
router.get("/products/discounted", productController.getDiscountedProducts);
router.get("/products/:id", productController.getProductById);

