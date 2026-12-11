
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./wardrobe.css";

const API_URL = "http://localhost:5000/api/wardrobe";
const SERVER_URL = "http://localhost:5000";

function Wardrobe() {
  const [clothes, setClothes] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Get clothes from MongoDB
  useEffect(() => {
    const fetchClothes = async () => {
      try {
        const token = localStorage.getItem("styleMateToken");

        if (!token) {
          setMessage("Please login to view your wardrobe.");
          return;
        }

        const response = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load wardrobe");
        }

        setClothes(data);
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchClothes();
  }, []);

  // Delete clothes from MongoDB
  const deleteClothes = async (id) => {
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
        throw new Error(data.message || "Failed to delete item");
      }

      setClothes((previousClothes) =>
        previousClothes.filter((item) => item._id !== id)
      );

      setMessage("");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const filteredClothes =
    category === "All"
      ? clothes
      : clothes.filter((item) => item.category === category);

  return (
    <div className="wardrobe-page">
      <nav className="wardrobe-navbar">
        <h2>StyleMate.</h2>
        <div>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/add-clothes">Add Clothes</Link>
        </div>
      </nav>

      <section className="wardrobe-header">
        <h1>My Digital Wardrobe 👗</h1>
        <p>All your favourite clothes in one place.</p>
        <Link to="/add-clothes" className="add-btn">
          + Add New Clothes
        </Link>
      </section>

      <div className="category-filter">
        {["All", "Tops", "Bottoms", "Dresses", "Shoes"].map((item) => (
          <button
            key={item}
            className={category === item ? "active" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {message && <p className="empty-message">{message}</p>}

      <section className="clothes-grid">
        {loading ? (
          <p>Loading your wardrobe...</p>
        ) : filteredClothes.length > 0 ? (
          filteredClothes.map((item) => (
            <div className="clothes-card" key={item._id}>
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
              <p>{item.category}</p>
              <p>Colour: {item.color}</p>

              <button onClick={() => deleteClothes(item._id)}>
                Delete
              </button>
            </div>
          ))
        ) : (
          !message && (
            <p className="empty-message">
              No clothes found. Add your first clothing item!
            </p>
          )
        )}
      </section>
    </div>
  );
}

export default Wardrobe;
