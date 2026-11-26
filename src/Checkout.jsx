
import { useState } from "react";
import axios from "axios";

function Checkout({ cart, onOrderSuccess }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const total = cart.reduce(
    (sum, product) => sum + Number(product.price),
    0
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      setError("Your cart is empty!");
      return;
    }

    try {
      setLoading(true);
      setError("");

     await axios.post("https://storebackend-rwds.onrender.com/api/orders", {
        ...form,
        products: cart,
      });

      setSubmitted(true);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section className="checkout-section">
        <div className="success-message">
          <h2>Thank You!</h2>
          <p>Your order has been saved successfully.</p>
          <p>Total: ${total.toFixed(2)}</p>

          <button
            className="checkout-button"
            onClick={onOrderSuccess}
          >
            CONTINUE SHOPPING
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout-section">
      <h2>Complete Your Order</h2>

      <p className="checkout-subtitle">
        Please enter your delivery information.
      </p>

      <form className="checkout-form" onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          placeholder="Enter your phone number"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <label>Delivery Address</label>
        <input
          type="text"
          name="address"
          placeholder="Street and building"
          value={form.address}
          onChange={handleChange}
          required
        />

        <label>City</label>
        <input
          type="text"
          name="city"
          placeholder="Enter your city"
          value={form.city}
          onChange={handleChange}
          required
        />

        <div className="checkout-total">
          <span>Order Total</span>
          <strong>${total.toFixed(2)}</strong>
        </div>

        {error && (
          <p className="error">{error}</p>
        )}

        <button
          type="submit"
          className="checkout-button"
          disabled={loading}
        >
          {loading ? "PLACING ORDER..." : "PLACE ORDER"}
        </button>
      </form>
    </section>
  );
}

export default Checkout;
