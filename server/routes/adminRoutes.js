const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");

router.get("/products", adminController.getAllProducts);
router.post("/products",adminController.createProduct);
router.put("/products/:id",adminController.updateProduct);
router.delete("/products/:id", adminController.deleteProduct);
router.get("/orders", adminController.getAllOrders);
router.put("/orders/:id/status",adminController.updateOrderStatus);
router.get("/users", adminController.getAllUsers);
router.delete("/users/:id", adminController.deleteUser);
