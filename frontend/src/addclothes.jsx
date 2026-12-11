
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./addclothes.css";

const API_URL = "http://localhost:5000/api/wardrobe";

function AddClothes() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("Tops");
  const [color, setColor] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Handle image selection
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setMessage("Image size must be less than 5 MB.");
        e.target.value = "";
        return;
      }

      setImage(file);
      setPreview(URL.createObjectURL(file));
      setMessage("");
    }
  };

  // Save clothing to MongoDB
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const token = localStorage.getItem("styleMateToken");

    if (!token) {
      setMessage("Please login before adding clothes.");
      return;
    }

    if (!image) {
      setMessage("Please upload a clothing photo.");
      return;
    }

    const formData = new FormData();

    formData.append("name", name.trim());
    formData.append("category", category);
    formData.append("color", color.trim());
    formData.append("image", image);

    try {
      setLoading(true);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add clothing");
      }

      alert("Clothing added successfully!");

      navigate("/wardrobe");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-clothes-page">

      <nav className="add-navbar">
        <h2>StyleMate.</h2>

        <div>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/wardrobe">My Wardrobe</Link>
        </div>
      </nav>

      <section className="add-header">
        <h1>Add New Clothes 👚</h1>
        <p>Add your favourite clothing items to your digital wardrobe.</p>
      </section>

      <div className="add-form-container">
        <form className="clothes-form" onSubmit={handleSubmit}>

          <label>Upload Clothing Photo</label>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleImage}
            required
          />

          {preview && (
            <div className="image-preview">
              <img src={preview} alt="Clothing preview" />
            </div>
          )}

          <label>Clothing Name</label>
          <input
            type="text"
            placeholder="Example: White Shirt"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Tops">Tops</option>
            <option value="Bottoms">Bottoms</option>
            <option value="Dresses">Dresses</option>
            <option value="Shoes">Shoes</option>
          </select>

          <label>Colour</label>
          <input
            type="text"
            placeholder="Example: Black"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            required
          />

          {message && <p>{message}</p>}

          <button
            type="submit"
            className="save-clothes-btn"
            disabled={loading}
          >
            {loading ? "Saving..." : "Add to My Wardrobe"}
          </button>

          <Link to="/wardrobe" className="cancel-link">
            Cancel
          </Link>

        </form>
      </div>

      <footer className="add-footer">
        © 2026 StyleMate. Find your style, every day.
      </footer>

    </div>
  );
}

export default AddClothes;
