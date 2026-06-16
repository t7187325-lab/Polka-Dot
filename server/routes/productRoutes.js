const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

router.get("/", productController.getAllProducts);
router.get("/categories", productController.getCategories);
router.get("/category/:category", productController.getProductsByCategory);
router.get("/price-range/:minPrice/:maxPrice", productController.getProductsByPriceRange);
router.get("/discounted", productController.getDiscountedProducts);
router.get("/:id", productController.getProductById);

module.exports = router;