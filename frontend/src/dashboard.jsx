
import React from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">

      <nav className="dashboard-navbar">
        <h2>StyleMate.</h2>

        <div>
          <Link to="/">Home</Link>
          <Link to="/login">Logout</Link>
        </div>
      </nav>

      <section className="dashboard-welcome">
        <h1>Welcome to StyleMate! 👋</h1>
        <p>Your personal wardrobe and outfit planner.</p>
      </section>

      <section className="dashboard-content">
        <h2>Your Dashboard</h2>
        <p className="dashboard-subtitle">
          Manage your wardrobe and discover your style.
        </p>

        <div className="dashboard-cards">

          <div className="dashboard-card">
            <span>👚</span>
            <h3>My Wardrobe</h3>
            <p>View and organize all your clothes.</p>
            <Link to="/wardrobe">View Wardrobe →</Link>
          </div>

          <div className="dashboard-card">
            <span>➕</span>
            <h3>Add Clothes</h3>
            <p>Add new clothing items to your collection.</p>
            <Link to="/add-clothes">Add Now →</Link>
          </div>

          <div className="dashboard-card">
            <span>✨</span>
            <h3>Create Outfit</h3>
            <p>Mix and match clothes to create outfits.</p>
            <Link to="/create-outfit">Create Now →</Link>
          </div>

          <div className="dashboard-card">
            <span>❤️</span>
            <h3>Saved Outfits</h3>
            <p>See your favourite outfit combinations.</p>
            <Link to="/saved-outfits">View Outfits →</Link>
          </div>

          <div className="dashboard-card">
            <span>🤖</span>
            <h3>AI Outfit Suggestions</h3>
            <p>Discover matching outfits automatically using your wardrobe.</p>
            <Link to="/ai-suggestions">Get Suggestions →</Link>
          </div>

        </div>
      </section>

      <footer className="dashboard-footer">
        <p>© 2026 StyleMate. Find your style, every day.</p>
      </footer>

    </div>
  );
}

export default Dashboard;
