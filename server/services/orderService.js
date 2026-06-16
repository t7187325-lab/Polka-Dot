const db = require("../database/mysql");

const getAllOrders = async () => {
    const [rows] = await db.query("SELECT * FROM orders");
    return rows;
}

const getOrderById = async (id) => {
    const [rows] = await db.query("SELECT * FROM orders WHERE id = ?", [id]);
    return rows[0];
}

const getOrdersByUserId = async (userId) => {
    const [rows] = await db.query("SELECT * FROM orders WHERE user_id = ?", [userId]);
    return rows;
}

const getOrdersByStatus = async (status) => {
    const [rows] = await db.query("SELECT * FROM orders WHERE status = ?", [status]);
    return rows;
}

const createOrder = async (userId, totalPrice, status) => {
    const [result] = await db.query(
        "INSERT INTO orders (user_id, total_price, status) VALUES (?, ?, ?)", [userId, totalPrice, status]);
    return result.insertId;
}

const updateOrderStatus = async (id, status) => {
    const [result] = await db.query("UPDATE orders SET status = ? WHERE id = ?", [status, id]);
    return result.affectedRows;
}

const deleteOrder = async (id) => {
    const [result] = await db.query("DELETE FROM orders WHERE id = ?", [id]);
    return result.affectedRows;
}

const getOrderItemsByOrderId = async (orderId) => {
    const [rows] = await db.query("SELECT * FROM order_items WHERE order_id = ?", [orderId]);
    return rows;
}

const createOrderItem = async (conn, orderId, productId, size, color, quantity, price_at_purchase) => {
    const [result] = await conn.query(
        "INSERT INTO order_items (order_id, product_id, size, color, quantity, price_at_purchase) VALUES (?, ?, ?, ?, ?, ?)",
        [orderId, productId, size, color, quantity, price_at_purchase]
    );
    return result.insertId;
};

const createOrderWithItems = async (userId, totalPrice, status, items) => {
    const conn = await db.getConnection();
    try {
        await conn.beginTransaction();

        const [orderResult] = await conn.query(
            "INSERT INTO orders (user_id, total_price, status) VALUES (?, ?, ?)",
            [userId, totalPrice, status]
        );
        const orderId = orderResult.insertId;

        for (const item of items) {
            await createOrderItem(
                conn,
                orderId,
                item.productId,
                item.size,
                item.color,
                item.quantity,
                item.price_at_purchase
            );
            await conn.query(
                "UPDATE product_sizes SET stock = stock - ? WHERE product_id = ? AND size = ? AND stock >= ?",
                [item.quantity, item.productId, item.size, item.quantity]
            );
        }

        await conn.commit();
        return orderId;
    } catch (err) {
        await conn.rollback();
        throw err;
    } finally {
        conn.release();
    }
};

const deleteOrderItemsByOrderId = async (orderId) => {
    const [result] = await db.query("DELETE FROM order_items WHERE order_id = ?", [orderId]);
    return result.affectedRows;
}

const getOrderWithItems = async (id) => {
    const order = await getOrderById(id);
    if (!order) return null;
    order.items = await getOrderItemsByOrderId(id);
    return order;
};

module.exports = {
    getAllOrders,
    getOrderById,
    getOrdersByUserId,
    getOrdersByStatus,
    createOrder,
    updateOrderStatus,
    deleteOrder,
    getOrderItemsByOrderId,
    createOrderWithItems,
    deleteOrderItemsByOrderId,
    getOrderWithItems
};