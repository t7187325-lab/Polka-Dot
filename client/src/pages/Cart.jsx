import { Link } from "react-router-dom";
import useCart from "../hooks/useCart";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <>
        <main className="cart-page">
          <p>Your cart is empty.</p>
          <Link to="/shop" className="btn-primary">Continue Shopping</Link>
        </main>
      </>
    );
  }

  return (
    <>
      <main className="cart-page">
        <div className="cart-items">
          {cartItems.map((item, i) => (
            <div key={i} className="cart-item">
              {item.image && <img src={item.image} alt={item.title} />}
              <div className="cart-item-info">
                <h3>{item.title}</h3>
                <p>Size: {item.size} {item.color && `| Color: ${item.color}`}</p>
                <p>₪{Number(item.price).toFixed(2)}</p>
              </div>
              <div className="quantity-controls">
                <button onClick={() => updateQuantity(item.id, item.size, item.color, Math.max(1, item.quantity - 1))}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}>+</button>
              </div>
              <button className="remove-btn" onClick={() => removeFromCart(item.id, item.size, item.color)}>✕</button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Total: ₪{Number(totalPrice).toFixed(2)}</h3>
          <Link to="/checkout" className="btn-primary">Proceed to Checkout</Link>
        </div>
      </main>
    </>
  );
}
