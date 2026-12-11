
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./savedoutfits.css";

const API_URL = "http://localhost:5000/api/outfits";
const SERVER_URL = "http://localhost:5000";

function SavedOutfits() {
  const [outfits, setOutfits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  // Fetch outfits from MongoDB
  useEffect(() => {
    const fetchOutfits = async () => {
      try {
        const token = localStorage.getItem("styleMateToken");

        if (!token) {
          setMessage("Please login to view your saved outfits.");
          return;
        }

        const response = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load outfits");
        }

        setOutfits(data);
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOutfits();
  }, []);

  // Delete outfit from MongoDB
  const deleteOutfit = async (id) => {
    try {
      const token = localStorage.getItem("styleMateToken");

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete outfit");
      }

      setOutfits((previousOutfits) =>
        previousOutfits.filter((outfit) => outfit._id !== id)
      );
    } catch (error) {
      setMessage(error.message);
    }
  };

  // View outfit details
  const viewDetails = (outfit) => {
    navigate("/outfit-details", {
      state: { outfit },
    });
  };

  return (
    <div className="saved-outfits-page">

      <nav className="saved-navbar">
        <h2>StyleMate.</h2>

        <div>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/wardrobe">My Wardrobe</Link>
          <Link to="/create-outfit">Create Outfit</Link>
        </div>
      </nav>

      <section className="saved-header">
        <h1>My Saved Outfits ❤️</h1>
        <p>Your favourite looks, all in one place.</p>
      </section>

      <section className="saved-content">

        {message && <p>{message}</p>}

        {loading ? (
          <p>Loading your saved outfits...</p>
        ) : outfits.length === 0 ? (
          <div className="empty-outfits">
            <h2>No outfits saved yet!</h2>
            <p>
              Start creating beautiful outfits using your wardrobe.
            </p>

            <Link to="/create-outfit">
              Create Your First Outfit
            </Link>
          </div>
        ) : (
          <div className="saved-grid">

            {outfits.map((outfit) => (
              <div className="saved-card" key={outfit._id}>

                <h2>{outfit.name}</h2>

                <div className="saved-items">
                  {(outfit.items || []).map((item) => (
                    <div className="saved-item" key={item._id}>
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

                      <h4>{item.name}</h4>
                      <p>{item.category}</p>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => viewDetails(outfit)}
                  className="view-details-btn"
                >
                  View Outfit Details
                </button>

                <button
                  onClick={() => deleteOutfit(outfit._id)}
                  className="delete-outfit-btn"
                >
                  Delete Outfit
                </button>

              </div>
            ))}

          </div>
        )}

      </section>

    </div>
  );
}

export default SavedOutfits;
