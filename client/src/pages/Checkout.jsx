import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useCart from "../hooks/useCart";
import useAuth from "../hooks/useAuth";
import { createOrder } from "../services/orderService";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Checkout() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    setLoading(true);
    setError("");
    try {
      await createOrder(token, user.id, totalPrice, cartItems);
      clearCart();
      navigate("/account");
    } catch (err) {
      setError("Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="checkout-page">
        <h2>Checkout</h2>

        <div className="checkout-items">
          {cartItems.map((item, i) => (
            <div key={i} className="checkout-item">
              <span>{item.title}</span>
              <span>Size: {item.size}</span>
              {item.color && <span>Color: {item.color}</span>}
              <span>x{item.quantity}</span>
              <span>₪{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="checkout-summary">
          <h3>Total: ₪{totalPrice.toFixed(2)}</h3>
          {error && <p className="error-msg">{error}</p>}
          <button className="btn-primary" onClick={handlePlaceOrder} disabled={loading}>
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </div>
      </main>
      <Footer />
    </>
  );
}
