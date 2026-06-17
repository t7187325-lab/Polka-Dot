import { safeFetch } from "./errorHandler";

const authHeader = (token) => ({ "Authorization": `Bearer ${token}` });

const createOrder = (token, userId, totalPrice, items) =>
    safeFetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeader(token) },
        body: JSON.stringify({ userId, totalPrice, items, status: 'pending' })
    });

const getOrdersByUserId = (token, userId) =>
    safeFetch(`/api/orders/user/${userId}`, {
        headers: authHeader(token)
    });

const getOrdersWithItems = (token, orderId) =>
    safeFetch(`/api/orders/${orderId}/items`, {
        headers: authHeader(token)
    });

export {
  createOrder,
  getOrdersByUserId,
  getOrdersWithItems
};