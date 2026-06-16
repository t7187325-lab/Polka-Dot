const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const { verifyToken } = require("../middlewares/authMiddleware");
const { verifyAdmin } = require("../middlewares/roleMiddleware");

router.get("/products", verifyToken, verifyAdmin, adminController.getAllProducts);
router.post("/products", verifyToken, verifyAdmin, adminController.createProduct);
router.put("/products/:id", verifyToken, verifyAdmin, adminController.updateProduct);
router.delete("/products/:id", verifyToken, verifyAdmin, adminController.deleteProduct);
router.post("/products/:id/images", verifyToken, verifyAdmin, adminController.addProductImage);
router.delete("/products/:id/images/:imageId", verifyToken, verifyAdmin, adminController.deleteProductImage);
router.put("/products/:id/sizes", verifyToken, verifyAdmin, adminController.setProductSizes);
router.put("/products/:id/colors", verifyToken, verifyAdmin, adminController.setProductColors);
router.get("/orders", verifyToken, verifyAdmin, adminController.getAllOrders);
router.put("/orders/:id/status", verifyToken, verifyAdmin, adminController.updateOrderStatus);
router.get("/users", verifyToken, verifyAdmin, adminController.getAllUsers);
router.delete("/users/:id", verifyToken, verifyAdmin, adminController.deleteUser);

module.exports = router;
