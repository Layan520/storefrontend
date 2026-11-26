import { useEffect, useState } from "react";
import axios from "axios";

import {
  ShoppingBag,
  Search,
  Heart
} from "lucide-react";

import {
  Routes,
  Route,
  useNavigate,
  useLocation
} from "react-router-dom";

import Cart from "./Cart";
import Checkout from "./Checkout";
import Favorites from "./Favorites";
import Collections from "./Collections";
import CollectionProducts from "./CollectionProducts";

import id1 from "./assets/id1.jpg";
import id2 from "./assets/id2.jpg";
import id3 from "./assets/id3.jpg";
import id4 from "./assets/id4.jpg";
import id5 from "./assets/id5.jpg";
import id6 from "./assets/id6.jpg";
import id7 from "./assets/id7.jpg";
import id8 from "./assets/id8.jpg";
import id9 from "./assets/id9.jpg";
import id10 from "./assets/id10.jpg";
import id11 from "./assets/id11.jpg";
import id12 from "./assets/id12.jpg";
import id13 from "./assets/id13.jpg";
import id14 from "./assets/id14.jpg";
import id15 from "./assets/id15.jpg";
import id16 from "./assets/id16.jpg";
import id17 from "./assets/id17.jpg";
import id18 from "./assets/id18.jpg";
import id19 from "./assets/id19.jpg";
import id20 from "./assets/id20.jpg";
import id21 from "./assets/id21.jpg";
import id22 from "./assets/id22.jpg";
import id23 from "./assets/id23.jpg";
import id24 from "./assets/id24.jpg";
import id25 from "./assets/id25.jpg";
import id26 from "./assets/id26.jpg";
import id27 from "./assets/id27.jpg";
import id28 from "./assets/id28.jpg";
import id29 from "./assets/id29.jpg";
import id30 from "./assets/id30.jpg";
import id31 from "./assets/id31.jpg";
import id32 from "./assets/id32.jpg";
import id33 from "./assets/id33.jpg";

import "./App.css";

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // SCROLL TO TOP WHEN PAGE CHANGES
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const [products, setProducts] = useState([]);

  // LOAD CART FROM LOCAL STORAGE
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("luxeCart")) || [];
    } catch {
      return [];
    }
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("luxeFavorites")
      ) || [];
    } catch {
      return [];
    }
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // GET PRODUCTS FROM BACKEND
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
         "https://storebackend-rwds.onrender.com/api/products"
        );

        const images = {
          1: id1, 2: id2, 3: id3,
          4: id4, 5: id5, 6: id6,
          7: id7, 8: id8, 9: id9,
          10: id10, 11: id11, 12: id12,
          13: id13, 14: id14, 15: id15,
          16: id16, 17: id17, 18: id18,
          19: id19, 20: id20, 21: id21,
          22: id22, 23: id23, 24: id24,
          25: id25, 26: id26, 27: id27,
          28: id28, 29: id29, 30: id30,
          31: id31, 32: id32, 33: id33
        };

        const productsData = response.data.products || [];

        const productsWithImages = productsData
          .filter((product) => images[Number(product.id)])
          .map((product) => ({
            ...product,
            image: images[Number(product.id)]
          }));

        setProducts(productsWithImages);

        console.log("Products loaded:", productsWithImages.length);

      } catch (error) {
        console.error("Unable to load products:", error);
      }
    };

    fetchProducts();
  }, []);

  // SAVE FAVORITES
  useEffect(() => {
    localStorage.setItem(
      "luxeFavorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  // SAVE CART
  useEffect(() => {
    localStorage.setItem(
      "luxeCart",
      JSON.stringify(cart)
    );
  }, [cart]);

  // ADD TO CART
  const addToCart = (product) => {
    setCart((previous) => [...previous, product]);
  };

  // REMOVE FROM CART
  const removeFromCart = (index) => {
    setCart((previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  // FAVORITES
  const toggleFavorite = (id) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // GO HOME
  const goHome = () => {
    navigate("/");
  };

  // FAVORITE PRODUCTS
  const favoriteProducts = products.filter((product) =>
    favorites.includes(product.id)
  );

  // SEARCH PRODUCTS
  const searchResults = products.filter((product) =>
    product.title
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase())
  );

  // HOME PAGE
  const HomePage = () => (
    <>
      {/* HERO SECTION */}
      <section className="hero" id="home">

        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
        >
          <source
            src="/jewelry-video.mp4"
            type="video/mp4"
          />
        </video>

        <div className="hero-overlay"></div>

        <div className="hero-top">

          <nav className="navbar">

            <div
              className="logo"
              onClick={goHome}
            >
              Sin 
            </div>

            <div className="nav-links">

              <a
                href="#home"
                onClick={goHome}
              >
                HOME
              </a>

              <a href="#collections">
                COLLECTION
              </a>

              <a href="#about">
                ABOUT US
              </a>

            </div>

            <div className="nav-actions">

              {/* SEARCH ICON */}
              <button
                className="icon-button search-icon"
                onClick={() => {
                  setSearchOpen(!searchOpen);
                  setSearchQuery("");
                }}
                title="Search Products"
              >
                <Search size={22} />
              </button>

              {/* FAVORITES */}
              <div
                className="favorite-nav-icon"
                onClick={() => navigate("/favorites")}
                style={{ cursor: "pointer" }}
                title="My Favorites"
              >
                <Heart />
                <span>{favorites.length}</span>
              </div>

              {/* CART */}
              <div
                className="cart-icon"
                onClick={() => navigate("/cart")}
                style={{ cursor: "pointer" }}
              >
                <ShoppingBag />

                <span className="cart-count">
                  {cart.length}
                </span>
              </div>

            </div>

          </nav>

          {/* SEARCH PANEL */}
          {searchOpen && (
            <div className="search-panel">

              <input
                type="text"
                placeholder="Search for jewelry..."
                value={searchQuery}
                onChange={(e) =>
                  setSearchQuery(e.target.value)
                }
                autoFocus
              />

              {searchQuery.trim() === "" ? (

                <p className="search-message">
                  Search For Your Favorite Piece.
                </p>

              ) : searchResults.length === 0 ? (

                <p className="search-message">
                  No products found.
                </p>

              ) : (

                <div className="search-results">

                  {searchResults.map((product) => (

                    <div
                      className="search-result"
                      key={product.id}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");

                        navigate(
                          `/collection/${encodeURIComponent(product.category)}`
                        );
                      }}
                    >

                      <img
                        src={product.image}
                        alt={product.title}
                      />

                      <div className="search-result-info">

                        <h3>{product.title}</h3>

                        <p>
                          ${Number(product.price).toFixed(2)}
                        </p>

                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();

                          addToCart(product);

                          setSearchOpen(false);
                          setSearchQuery("");
                        }}
                      >
                        ADD
                      </button>

                    </div>

                  ))}

                </div>

              )}

            </div>
          )}

        </div>

        {/* HERO CONTENT */}
        <div className="hero-content">

          <p className="hero-subtitle">
            TIMELESS ELEGANCE
          </p>

          <h1>
          Reflection Of Luxury
          </h1>

          <p>
            Discover the beauty of simplicity and
            the art of timeless luxury
          </p>

          <a
            href="#collections"
            className="hero-button"
          >
            EXPLORE COLLECTION
          </a>

        </div>

      </section>

      {/* COLLECTIONS */}
      <Collections />

      {/* ABOUT */}
      <section className="about" id="about">

        <p>The Signature </p>

        <h2>
          The Elegance Side Of You
        </h2>

        <p>
          Discover jewelry designed to celebrate
          your most beautiful moments
        </p>
        <p>You Deserve To Shine Daily</p>

      </section>

      {/* FOOTER */}
      <footer>

        <h2>Sin</h2>

        <p>Not just an adornment. It's you.</p>

        <p>
          © 2026 Sin JEWELRY. All rights reserved.
        </p>

      </footer>

    </>
  );

  return (
    <div className="app">

      <Routes>

        {/* HOME PAGE */}
        <Route
          path="/"
          element={<HomePage />}
        />

        {/* CART PAGE */}
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              onCheckout={() => navigate("/checkout")}
            />
          }
        />

        {/* CHECKOUT PAGE */}
        <Route
          path="/checkout"
          element={
            <Checkout
              cart={cart}
              onOrderSuccess={() => {
                setCart([]);
                navigate("/");
              }}
            />
          }
        />

        {/* FAVORITES PAGE */}
        <Route
          path="/favorites"
          element={
            <Favorites
              favorites={favoriteProducts}
              toggleFavorite={toggleFavorite}
              addToCart={addToCart}
            />
          }
        />

        {/* COLLECTION PRODUCTS */}
        <Route
          path="/collection/:category"
          element={
            <CollectionProducts
              products={products}
              addToCart={addToCart}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          }
        />

      </Routes>

    </div>
  );
}

export default App;