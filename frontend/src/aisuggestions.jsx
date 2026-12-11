
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./AISuggestions.css";

const API_URL = "http://localhost:5000/api/wardrobe";
const OUTFIT_URL = "http://localhost:5000/api/outfits";
const SERVER_URL = "http://localhost:5000";

function getCategory(item) {
  const category = (item.category || "").toLowerCase().trim();

  if (
    category.includes("top") ||
    category.includes("shirt") ||
    category.includes("t-shirt") ||
    category.includes("kurti") ||
    category.includes("blouse")
  ) {
    return "top";
  }

  if (
    category.includes("bottom") ||
    category.includes("jeans") ||
    category.includes("trouser") ||
    category.includes("pant") ||
    category.includes("skirt")
  ) {
    return "bottom";
  }

  if (
    category.includes("dress") ||
    category.includes("gown")
  ) {
    return "dress";
  }

  if (
    category.includes("shoe") ||
    category.includes("footwear") ||
    category.includes("sandal") ||
    category.includes("sneaker") ||
    category.includes("boot")
  ) {
    return "shoe";
  }

  return "other";
}

function getImageUrl(image) {
  if (!image) return "";

  return image.startsWith("http")
    ? image
    : `${SERVER_URL}${image}`;
}

function AISuggestions() {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(null);

  useEffect(() => {
    fetchClothes();
  }, []);

  const fetchClothes = async () => {
    try {
      const token = localStorage.getItem("styleMateToken");

      if (!token) {
        throw new Error("Please login first.");
      }

      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load wardrobe.");
      }

      console.log("Wardrobe items received:", data);

      if (!Array.isArray(data)) {
        throw new Error("Invalid wardrobe data received.");
      }

      generateSuggestions(data);

    } catch (error) {
      console.error("Suggestion error:", error);
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const generateSuggestions = (items) => {
    console.log("All wardrobe items:", items);

    const tops = items.filter(
      item => getCategory(item) === "top"
    );

    const bottoms = items.filter(
      item => getCategory(item) === "bottom"
    );

    const dresses = items.filter(
      item => getCategory(item) === "dress"
    );

    const shoes = items.filter(
      item => getCategory(item) === "shoe"
    );

    console.log("Tops:", tops);
    console.log("Bottoms:", bottoms);
    console.log("Dresses:", dresses);
    console.log("Shoes:", shoes);

    const results = [];

    // Match tops with bottoms
    tops.forEach(top => {
      bottoms.forEach(bottom => {
        results.push({
          name: "Casual Combination",
          occasion: "Casual",
          items: shoes.length > 0
            ? [top, bottom, shoes[0]]
            : [top, bottom],
        });
      });
    });

    // Match dresses with shoes
    dresses.forEach(dress => {
      results.push({
        name: "Dress Combination",
        occasion: "Casual",
        items: shoes.length > 0
          ? [dress, shoes[0]]
          : [dress],
      });
    });

    setSuggestions(results.slice(0, 20));

    if (results.length === 0) {
      setMessage(
        "No matching outfits found. Please check that your wardrobe contains at least one Top and one Bottom, or one Dress."
      );
    } else {
      setMessage("");
    }
  };

  const saveOutfit = async (suggestion, index) => {
    try {
      setSaving(index);

      const token = localStorage.getItem("styleMateToken");

      const response = await fetch(OUTFIT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: suggestion.name,
          occasion: suggestion.occasion,
          items: suggestion.items.map(item => item._id),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not save outfit.");
      }

      alert("Outfit saved successfully! ❤️");

    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(null);
    }
  };

  if (loading) {
    return (
      <div className="ai-page">
        Loading your wardrobe...
      </div>
    );
  }

  return (
    <div className="ai-page">

      <nav className="ai-navbar">
        <h2>StyleMate.</h2>
        <Link to="/dashboard">← Dashboard</Link>
      </nav>

      <section className="ai-heading">
        <h1>✨ AI Outfit Suggestions</h1>
        <p>
          Discover outfit combinations using the clothes in your wardrobe.
        </p>
      </section>

      <section className="ai-results">

        {message && (
          <p className="ai-message">{message}</p>
        )}

        {suggestions.map((suggestion, index) => (
          <div className="suggestion-card" key={index}>

            <h2>{suggestion.name}</h2>
            <p>{suggestion.occasion} look</p>

            <div className="suggestion-items">

              {suggestion.items.map(item => (
                <div className="suggestion-item" key={item._id}>

                  {item.image ? (
                    <img
                      src={getImageUrl(item.image)}
                      alt={item.name}
                    />
                  ) : (
                    <div className="no-image">👕</div>
                  )}

                  <h4>{item.name}</h4>
                  <p>{item.category}</p>

                  {item.color && (
                    <p>{item.color}</p>
                  )}

                </div>
              ))}

            </div>

            <button
              onClick={() => saveOutfit(suggestion, index)}
              disabled={saving !== null}
            >
              {saving === index
                ? "Saving..."
                : "❤️ Save Outfit"}
            </button>

          </div>
        ))}

      </section>

    </div>
  );
}

export default AISuggestions;
