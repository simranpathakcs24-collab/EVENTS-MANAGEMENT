import React from "react";
import { Link } from "react-router-dom";
import { getUser } from "../utils/auth";

export default function Hero() {
  const user = getUser();

  
  return (
    <div className="hero-container">
      <div className="hero-overlay">
        <div className="hero-content animate-fadeIn">
          <h2 className="hero-title">
            WELCOME TO EVENTS MANAGEMENT SYSTEM
          </h2>

          <p className="hero-subtitle">
            Discover, Create & Manage Events Seamlessly
          </p>

          <div className="hero-buttons">
            <Link
              to="/Home"
              className="hero-btn primary"
            >
             EXPLORE EVENTS
            </Link>

            {user?.role === "manager" && (
              <Link
                to="/create"
                className="hero-btn secondary"
              >
                CREATE EVENT
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
