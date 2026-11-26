
import { Heart, ShoppingBag, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Favorites({ favorites, toggleFavorite, addToCart }) {
  const navigate = useNavigate();

  return (
    <div className="favorites-page">

      <button
        className="back-button"
        onClick={() => navigate("/")}
      >
        <ArrowLeft size={18} />
        BACK TO HOME
      </button>

      <div className="section-heading">
        <p>YOUR FAVORITES</p>
        <h2>My Wishlist</h2>
        <span>Your most loved pieces.</span>
      </div>

      {favorites.length === 0 ? (

        <div className="empty-favorites">
          <Heart size={45} />
          <h3>Your wishlist is empty</h3>
          <p>Start adding your favorite jewelry pieces.</p>
          <button onClick={() => navigate("/")}>
            EXPLORE COLLECTION
          </button>
        </div>

      ) : (

        <div className="products-grid">

          {favorites.map((product) => (

            <div className="product-card" key={product.id}>

              <div className="product-image">

                <img
                  src={product.image}
                  alt={product.title}
                />

                <button
                  className="favorite-button active"
                  onClick={() => toggleFavorite(product.id)}
                  aria-label="Remove from favorites"
                >
                  <Heart fill="currentColor" size={19} />
                </button>

              </div>

              <div className="product-info">
                <h3>{product.title}</h3>

                <p className="price">
                  ${Number(product.price).toFixed(2)}
                </p>

                <button
                  className="add-button"
                  onClick={() => addToCart(product)}
                >
                  ADD TO BAG
                </button>
              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Favorites;
