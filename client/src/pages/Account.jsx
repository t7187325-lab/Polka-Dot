import { useState, useEffect } from "react";
import useAuth from "../hooks/useAuth";
import { getOrdersByUserId, getOrdersWithItems } from "../services/orderService";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Account() {
  const { user, token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    if (user && token) {
      getOrdersByUserId(token, user.id).then(setOrders).catch(console.error);
    }
  }, [user, token]);

  const handleOrderClick = async (order) => {
    if (selectedOrder?.id === order.id) {
      setSelectedOrder(null);
      return;
    }
    try {
      const data = await getOrdersWithItems(token, order.id);
      setSelectedOrder(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Navbar />
      <main className="account-page">
        <h2>My Account</h2>
        <div className="account-info">
          <p><strong>Name:</strong> {user?.full_name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
        </div>

        <h3>My Orders</h3>
        {orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order.id} className="order-card" onClick={() => handleOrderClick(order)}>
                <div className="order-summary">
                  <span>Order #{order.id}</span>
                  <span>{new Date(order.created_at).toLocaleDateString()}</span>
                  <span className="order-status">{order.status}</span>
                  <span>₪{Number(order.total_price).toFixed(2)}</span>
                </div>

                {selectedOrder?.id === order.id && (
                  <div className="order-items">
                    {selectedOrder.items?.map((item, i) => (
                      <div key={i} className="order-item">
                        <span>{item.product_id}</span>
                        <span>Size: {item.size}</span>
                        {item.color && <span>Color: {item.color}</span>}
                        <span>x{item.quantity}</span>
                        <span>₪{Number(item.price_at_purchase).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
