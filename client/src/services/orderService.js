const createOrder = async (token, userId, totalPrice, items) => {
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ userId, totalPrice, items ,status: 'pending'})
  });
  return response.json();
};

const getOrdersByUserId = async (token, userId) => {
  const response = await fetch(`/api/orders/user/${userId}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  return response.json();
};

const getOrdersWithItems = async (token, orderId) => {
  const response = await fetch(`/api/orders/${orderId}/items`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  return response.json();
};

export {
  createOrder,
  getOrdersByUserId,
  getOrdersWithItems
};