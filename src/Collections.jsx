
import { useNavigate } from "react-router-dom";

import bracelets from "./assets/bracelets.jpg";
import necklace from "./assets/necklace.jpg";
import earrings from "./assets/earrings3.jpg";
import wristwatch from "./assets/id33.jpg";

const collections = [
  {
    id: "bracelets-rings",
    name: "BRACELETS & RINGS",
    image: bracelets
  },
  {
    id: "necklaces",
    name: "NECKLACES",
    image: necklace
  },
  {
    id: "earrings",
    name: "EARRINGS",
    image: earrings
  },
  {
    id: "wristwatch",
    name: "WRISTWATCH",
    image: wristwatch
  }
];

function Collections() {
  const navigate = useNavigate();

  return (
    <section className="collections-section" id="collections">
      <div className="collections-heading">
        <p>EXPLORE OUR WORLD</p>
        <h2>Our Collections</h2>
        <span>Find the perfect piece for every moment.</span>
      </div>

      <div className="collections-grid">
        {collections.map((collection) => (
          <div
            className="collection-card"
            key={collection.id}
            onClick={() =>
              navigate(`/collection/${collection.id}`)
            }
          >
            <img src={collection.image} alt={collection.name} />

            <div className="collection-overlay">
              <h3>{collection.name}</h3>
              <span>DISCOVER MORE</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Collections;
