
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./outfitdetails.css";

const API_URL = "http://localhost:5000/api/outfits";
const SERVER_URL = "http://localhost:5000";

function OutfitDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const outfit = location.state?.outfit;

  if (!outfit) {
    return (
      <div className="details-empty">
        <h2>Outfit not found!</h2>
        <Link to="/saved-outfits">Go to Saved Outfits</Link>
      </div>
    );
  }

  // Delete outfit from MongoDB
  const deleteOutfit = async () => {
    try {
      const token = localStorage.getItem("styleMateToken");

      const response = await fetch(`${API_URL}/${outfit._id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete outfit");
      }

      alert("Outfit deleted successfully!");
      navigate("/saved-outfits");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="outfit-details-page">

      <nav className="details-navbar">
        <h2>StyleMate.</h2>

        <div>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/wardrobe">My Wardrobe</Link>
          <Link to="/saved-outfits">Saved Outfits</Link>
        </div>
      </nav>

      <section className="details-header">
        <h1>{outfit.name} ✨</h1>
        <p>Your complete outfit collection.</p>
      </section>

      <section className="details-content">

        <h2>Outfit Items</h2>

        <div className="details-grid">
          {(outfit.items || []).map((item) => (
            <div className="details-card" key={item._id}>

              {item.image && (
                <img
                  src={
                    item.image.startsWith("http")
                      ? item.image
                      : `${SERVER_URL}${item.image}`
                  }
                  alt={item.name}
                />
              )}

              <h3>{item.name}</h3>
              <p>Category: {item.category}</p>
              <p>Colour: {item.color}</p>

            </div>
          ))}
        </div>

        <div className="details-actions">
          <Link to="/saved-outfits" className="back-btn">
            Back to Outfits
          </Link>

          <button onClick={deleteOutfit}>
            Delete Outfit
          </button>
        </div>

      </section>

    </div>
  );
}

export default OutfitDetails;
