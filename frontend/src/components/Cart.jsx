import React from "react";
import { useCart } from "../context/CartContext";
import "./Cart.css";

const Cart = () => {
  const { cartItems, removeFromCart, clearCart, increaseQuantity, decreaseQuantity } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return <h2 className="cart-empty">Your cart is empty 🛒</h2>;
  }

  return (
    <div className="cart-container">
      <h2>Your Shopping Cart</h2>

      {cartItems.map((item) => (
        <div className="cart-item" key={item._id}>
  <div className="cart-item-left">
    <img src={item.image} alt={item.name} className="cart-item-image" />
    <div className="cart-item-info">
      <h3>{item.name}</h3>
      <p>${item.price} × {item.quantity}</p>
      <div className="quantity-controls">
        <button onClick={() => decreaseQuantity(item._id)}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => increaseQuantity(item._id)}>+</button>
      </div>
    </div>
  </div>
  <button
    className="remove-btn"
    onClick={() => removeFromCart(item._id)}
  >
    Remove
  </button>
</div>

      ))}

      <h3 className="cart-total">Total: ${total.toFixed(2)}</h3>

      <button className="clear-btn" onClick={clearCart}>
        Clear Cart
      </button>
    </div>
  );
};

export default Cart;
