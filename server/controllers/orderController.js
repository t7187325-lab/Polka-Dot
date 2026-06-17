const orderService = require("../services/orderService");

const getAllOrders = async (req, res, next) => {
    try {
        const orders = await orderService.getAllOrders();
        res.json(orders);
    } catch (err) {
        next(err);
    }
};

const getOrderById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const order = await orderService.getOrderById(id);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        if (req.user.role !== "admin" && order.user_id !== req.user.userId) {
            return res.status(403).json({ message: "Access denied" });
        }
        res.json(order);
    } catch (err) {
        next(err);
    }
};

const getOrdersByUserId = async (req, res, next) => {
    try {
        const { userId } = req.params;
        if (req.user.role !== "admin" && req.user.userId !== parseInt(userId)) {
            return res.status(403).json({ message: "Access denied" });
        }
        const orders = await orderService.getOrdersByUserId(userId);
        res.json(orders);
    } catch (err) {
        next(err);
    }
};

const getOrdersByStatus = async (req, res, next) => {
    try {
        const { status } = req.params;
        const orders = await orderService.getOrdersByStatus(status);
        res.json(orders);
    } catch (err) {
        next(err);
    }
};

const updateOrderStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const order = await orderService.updateOrderStatus(id, status);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        res.json(order);
    } catch (err) {
        next(err);
    }
};

const deleteOrder = async (req, res, next) => {
    try {
        const { id } = req.params;
        const order = await orderService.deleteOrder(id);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        res.json({ message: "Order deleted successfully" });
    } catch (err) {
        next(err);
    }
};

const getOrderItemsByOrderId = async (req, res, next) => {
    try {
        const { id } = req.params;
        const order = await orderService.getOrderById(id);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        if (req.user.role !== "admin" && order.user_id !== req.user.userId) {
            return res.status(403).json({ message: "Access denied" });
        }
        const orderItems = await orderService.getOrderItemsByOrderId(id);
        res.json(orderItems);
    } catch (err) {
        next(err);
    }
};

const createOrderWithItems = async (req, res, next) => {
    try {
        const { userId, totalPrice, status, items } = req.body;

        const orderId = await orderService.createOrderWithItems(userId, totalPrice, status, items);
        res.status(201).json({ id: orderId });
    } catch (err) {
        next(err);
    }
};

const getOrderWithItems = async (req, res, next) => {
    try {
        const { id } = req.params;
        const order = await orderService.getOrderWithItems(id);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        if (req.user.role !== "admin" && order.user_id !== req.user.userId) {
            return res.status(403).json({ message: "Access denied" });
        }
        res.json(order);
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getAllOrders,
    getOrderById,
    getOrdersByUserId,
    getOrdersByStatus,
    updateOrderStatus,
    deleteOrder,
    getOrderItemsByOrderId,
    createOrderWithItems,
    getOrderWithItems
};
