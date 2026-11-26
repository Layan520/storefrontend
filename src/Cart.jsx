
import { Trash2, ShoppingBag } from "lucide-react";

function Cart({ cart, removeFromCart, onCheckout }) {
  const total = cart.reduce(
    (sum, product) => sum + Number(product.price),
    0
  );

  return (
    <section className="cart-section">
      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <ShoppingBag size={50} />
          <p>Your cart is empty</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((product, index) => (
              <div className="cart-item" key={`${product.id}-${index}`}>
                <img src={product.image} alt={product.title} />

                <div className="cart-item-info">
                  <h3>{product.title}</h3>
                  <p>${Number(product.price).toFixed(2)}</p>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(index)}
                >
                  <Trash2 size={18} />
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <h3>Total: ${total.toFixed(2)}</h3>
          </div>

          <button
            className="checkout-button"
            onClick={onCheckout}
          >
            PROCEED TO CHECKOUT
          </button>
        </>
      )}
    </section>
  );
}

export default Cart;
