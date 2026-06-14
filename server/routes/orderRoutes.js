const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");

router.get("/orders", orderController.getAllOrders);
router.get("/orders/user/:userId", orderController.getOrdersByUserId);
router.get("/orders/status/:status", orderController.getOrdersByStatus);
router.get("/orders/:id", orderController.getOrderById);
router.get("/orders/:id/items", orderController.getOrderItemsByOrderId);
router.get("/orders/:id/with-items", orderController.getOrderWithItems);
router.post("/orders", orderController.createOrderWithItems);
router.put("/orders/:id", orderController.updateOrderStatus);
router.delete("/orders/:id", orderController.deleteOrder);
