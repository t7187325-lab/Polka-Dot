const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const { verifyToken } = require("../middlewares/authMiddleware");
const { verifyAdmin } = require("../middlewares/roleMiddleware");

router.get("/", verifyToken, verifyAdmin, orderController.getAllOrders);
router.get("/user/:userId", verifyToken, orderController.getOrdersByUserId);
router.get("/status/:status", verifyToken, verifyAdmin, orderController.getOrdersByStatus);
router.get("/:id/items", verifyToken, orderController.getOrderItemsByOrderId);
router.get("/:id/with-items", verifyToken, orderController.getOrderWithItems);
router.get("/:id", verifyToken, orderController.getOrderById);
router.post("/", verifyToken, orderController.createOrderWithItems);
router.put("/:id", verifyToken, verifyAdmin, orderController.updateOrderStatus);
router.delete("/:id", verifyToken, verifyAdmin, orderController.deleteOrder);

module.exports = router;
