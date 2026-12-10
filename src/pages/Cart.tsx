import type { CartItem } from "../App";
import { Link } from "react-router-dom";
import { Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import "./Cart.css";

interface CartProps {
  cartItems: CartItem[];
  updateQuantity: (id: number, change: number) => void;
  removeFromCart: (id: number) => void;
}

const Cart = ({ cartItems, updateQuantity, removeFromCart }: CartProps) => {
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1 className="cart-title">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={65} />

            <h2>Your Cart is Empty</h2>

            <p>You haven't added any books to your cart yet.</p>

            <Link to="/books" className="continue-btn">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-content">
            {/* Shopping Cart Items */}

            <div className="cart-items-section">
              <h2 className="section-title">Your Items ({totalItems})</h2>

              <div className="cart-items">
                {cartItems.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img
                      className="cart-item-image"
                      src={
                        item.image ||
                        "https://placehold.co/150x200?text=No+Image"
                      }
                      alt={item.title}
                    />

                    <div className="cart-item-info">
                      <h3>{item.title}</h3>

                      <p>{item.author}</p>

                      <h4>{item.price.toLocaleString()} MMK</h4>

                      <div className="quantity-control">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={16} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                      title="Remove item"
                      aria-label={`Remove ${item.title}`}
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}

            <div className="cart-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Total Items</span>
                <span>{totalItems}</span>
              </div>

              {/* Individual Book Prices */}

              <div className="summary-divider"></div>

              <h3 className="summary-books-title">Items Details</h3>

              <div className="summary-books">
                {cartItems.map((item) => (
                  <div className="summary-book-item" key={item.id}>
                    <div className="summary-book-info">
                      <span className="summary-book-name">{item.title}</span>

                      <span className="summary-book-quantity">
                        {item.quantity} × {item.price.toLocaleString()} MMK
                      </span>
                    </div>

                    <span className="summary-book-price">
                      {(item.price * item.quantity).toLocaleString()} MMK
                    </span>
                  </div>
                ))}
              </div>

              <div className="summary-divider"></div>

              {/* Grand Total */}

              <div className="summary-total">
                <span>Grand Total</span>

                <span>{totalPrice.toLocaleString()} MMK</span>
              </div>

              <button
                type="button"
                className="checkout-btn"
                onClick={() => alert("Checkout feature coming soon!")}
              >
                Proceed to Checkout
              </button>

              <Link to="/books" className="continue-shopping">
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
