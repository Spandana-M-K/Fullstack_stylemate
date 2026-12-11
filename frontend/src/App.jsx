
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Login from "./login";
import Register from "./register";
import Dashboard from "./dashboard";
import Wardrobe from "./wardrobe";
import AddClothes from "./addclothes";
import CreateOutfit from "./createoutfit";
import SavedOutfits from "./savedoutfits";
import OutfitDetails from "./outfitdetails";
import AISuggestions from "./aisuggestions";

import "./App.css";

function Home() {
  return (
    <div className="website">
      <nav className="navbar">
        <h2 className="logo">StyleMate.</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>

          <Link to="/login" className="login-btn">
            Login
          </Link>

          <Link to="/register" className="signup-btn">
            Get Started
          </Link>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">YOUR STYLE, YOUR WARDROBE</p>

          <h1>
            Dress better.
            <br />
            Feel <span>confident.</span>
          </h1>

          <p className="description">
            Organize your wardrobe, create beautiful outfits
            and discover your personal style with StyleMate.
          </p>

          <Link to="/register" className="hero-btn">
            Explore Your Wardrobe →
          </Link>
        </div>

        <div className="hero-image">
          <div className="fashion-card">
            <div className="fashion-icon">👗</div>
            <h3>Your Wardrobe</h3>
            <p>Everything in one place.</p>
          </div>
        </div>
      </section>

      <section className="features" id="features">
        <h2>Everything your style needs</h2>

        <div className="feature-container">
          <div className="feature-card">
            <span>👚</span>
            <h3>Digital Wardrobe</h3>
            <p>Add and organize all your clothes.</p>
          </div>

          <div className="feature-card">
            <span>✨</span>
            <h3>Create Outfits</h3>
            <p>Mix and match your favourite clothes.</p>
          </div>

          <div className="feature-card">
            <span>❤️</span>
            <h3>Save Your Style</h3>
            <p>Keep your favourite outfits together.</p>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 StyleMate. Find your style, every day.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/wardrobe" element={<Wardrobe />} />
        <Route path="/add-clothes" element={<AddClothes />} />
        <Route path="/create-outfit" element={<CreateOutfit />} />
        <Route path="/saved-outfits" element={<SavedOutfits />} />
        <Route path="/outfit-details" element={<OutfitDetails />} />

        <Route
          path="/ai-suggestions"
          element={<AISuggestions />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
