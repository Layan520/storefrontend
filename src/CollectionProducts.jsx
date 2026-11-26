
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Heart } from "lucide-react";

const collectionNames = {
  "bracelets-rings": "BRACELETS & RINGS",
  necklaces: "NECKLACES",
  earrings: "EARRINGS",
  wristwatch: "WRISTWATCH"
};

const apiCategories = {
  "bracelets-rings": "bracelets & rings",
  necklaces: "necklaces",
  earrings: "earrings",
  wristwatch: "wristwatch"
};

function CollectionProducts({
  products,
  addToCart,
  favorites,
  toggleFavorite
}) {
  const { category } = useParams();
  const navigate = useNavigate();

  const collectionName = collectionNames[category];
  const selectedCategory = apiCategories[category];

  const collectionProducts = products.filter((product) => {
    const id = Number(product.id);

    if (category === "earrings") {
      return id >= 20 && id <= 24;
    }

    if (category === "wristwatch") {
      return id >= 25 && id <= 33;
    }

    return product.category?.trim().toLowerCase() === selectedCategory;
  });

  return (
    <div className="collection-products-page">

      <button
        className="back-button"
        onClick={() => navigate("/")}
      >
        <ArrowLeft size={18} />
        BACK TO HOME
      </button>

      <div className="section-heading">
        <p>EXPLORE OUR WORLD</p>
        <h2>{collectionName || "COLLECTION"}</h2>
        <span>Discover pieces made for you.</span>
      </div>

      {collectionProducts.length === 0 ? (
        <div className="empty-collection">
          <h3>Coming Soon</h3>
          <p>
            Products for this collection will be added soon.
          </p>
        </div>
      ) : (
        <div className="products-grid">

          {collectionProducts.map((product) => (
            <div className="product-card" key={product.id}>

              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.title}
                  referrerPolicy="no-referrer"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    display: "block"
                  }}
                  onError={() => {
                    console.log("Image failed:", product.image);
                  }}
                />

                <button
                  className={`favorite-button ${
                    favorites.includes(product.id) ? "active" : ""
                  }`}
                  onClick={() => toggleFavorite(product.id)}
                >
                  <Heart
                    size={19}
                    fill={
                      favorites.includes(product.id)
                        ? "currentColor"
                        : "none"
                    }
                  />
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

export default CollectionProducts;
