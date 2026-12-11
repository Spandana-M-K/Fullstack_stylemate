
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./createoutfit.css";

const WARDROBE_API = "http://localhost:5000/api/wardrobe";
const OUTFIT_API = "http://localhost:5000/api/outfits";
const SERVER_URL = "http://localhost:5000";

function CreateOutfit() {
  const navigate = useNavigate();

  const [clothes, setClothes] = useState([]);
  const [selected, setSelected] = useState([]);
  const [outfitName, setOutfitName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch clothes from MongoDB
  useEffect(() => {
    const fetchClothes = async () => {
      try {
        const token = localStorage.getItem("styleMateToken");

        if (!token) {
          setMessage("Please login first.");
          return;
        }

        const response = await fetch(WARDROBE_API, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load clothes");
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

  // Select or deselect clothes
  const toggleClothing = (id) => {
    setSelected((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  // Save outfit to MongoDB
  const saveOutfit = async () => {
    if (!outfitName.trim()) {
      setMessage("Please enter an outfit name!");
      return;
    }

    if (selected.length === 0) {
      setMessage("Please select at least one clothing item!");
      return;
    }

    try {
      setSaving(true);
      setMessage("");

      const token = localStorage.getItem("styleMateToken");

      const response = await fetch(OUTFIT_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: outfitName.trim(),
          items: selected,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save outfit");
      }

      alert("Your outfit has been saved!");
      navigate("/saved-outfits");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="create-outfit-page">

      <nav className="outfit-navbar">
        <h2>StyleMate.</h2>
        <div>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/wardrobe">My Wardrobe</Link>
        </div>
      </nav>

      <section className="outfit-header">
        <h1>Create Your Outfit ✨</h1>
        <p>Mix and match your favourite clothes.</p>
      </section>

      <section className="outfit-content">

        <input
          type="text"
          className="outfit-name"
          placeholder="Enter outfit name"
          value={outfitName}
          onChange={(e) => setOutfitName(e.target.value)}
        />

        <h2>Select Your Clothes</h2>

        {message && <p>{message}</p>}

        {loading ? (
          <p>Loading your wardrobe...</p>
        ) : clothes.length === 0 ? (
          <div className="no-clothes">
            <h3>Your wardrobe is empty!</h3>
            <p>Add some clothes before creating an outfit.</p>
            <Link to="/add-clothes">Add Clothes</Link>
          </div>
        ) : (
          <div className="outfit-grid">
            {clothes.map((item) => (
              <div
                key={item._id}
                className={`outfit-card ${
                  selected.includes(item._id) ? "selected" : ""
                }`}
                onClick={() => toggleClothing(item._id)}
              >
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
                <p>{item.color}</p>

                <button type="button">
                  {selected.includes(item._id)
                    ? "✓ Selected"
                    : "Select"}
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="outfit-actions">
          <p>Selected items: {selected.length}</p>

          <button onClick={saveOutfit} disabled={saving}>
            {saving ? "Saving..." : "Save My Outfit ❤️"}
          </button>
        </div>

      </section>

    </div>
  );
}

export default CreateOutfit;
