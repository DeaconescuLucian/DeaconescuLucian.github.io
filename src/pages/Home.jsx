import React from "react";
import { useTheme } from "../contexts/ThemeContext";
import { Link } from "react-router-dom";

export default function Home() {
  const { bg } = useTheme();

  return (
    <div className="dashboard">
      <div className="welcome-card">
        <h1 >Welcome to the App</h1>
        <p>
          Experience the depth effect with our theme system
        </p>
        <Link
          to="/theme"
          className="element settings-link"
          style={{
            color: bg.fontColor,
            borderColor: bg.fontColor,
          }}
        >
          Customize Appearance
        </Link>
      </div>

      <div className="stats-container">
        <h2>Dashboard Stats</h2>
        <div className="stats-grid">
          {[1, 2, 3, 4,5,6,7,8,9].map((item) => (
            <div key={item} className="element stat-card">
              <h3>Stat {item}</h3>
              <p>Value: {item * 25}%</p>
              <div key={item} className="element stat-card">
                <h3>Stat {item}</h3>
                <p>Value: {item * 25}%</p>
                <div key={item} className="element stat-card">
                  <h3>Stat {item}</h3>
                  <p>Value: {item * 25}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
