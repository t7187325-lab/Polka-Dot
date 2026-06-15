
const createOrder = async (token, userId, totalPrice, items) => {
  const response = await fetch('/api/orders', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ userId, totalPrice, items })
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

const getOrdersWithItems = async (token) => {
  const response = await fetch('/api/orders/items', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  return response.json();
};

module.exports = {
  createOrder,
  getOrdersByUserId,
  getOrdersWithItems
};