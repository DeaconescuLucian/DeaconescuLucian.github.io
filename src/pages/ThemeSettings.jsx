import React from "react";
import { useTheme } from "../contexts/ThemeContext";
import ColorSwatch from "../components/ColorSwatch";

export default function ThemeSettings() {
  const { themes, updateTheme, updateBg, bgs } = useTheme();

  return (
    <div className="theme-settings">
      <div className="settings-card">
        <h1>Appearance Settings</h1>
        <p>Choose a background color</p>
        <div className="theme-grid">
          {bgs.map((bg) => (
            <ColorSwatch
              key={bg.name}
              color={bg}
              onClick={() => updateBg(bg)}
            />
          ))}
        </div>
        <p>Choose a theme color</p>

        <div className="theme-grid">
          {themes.map((theme) => (
            <ColorSwatch
              key={theme.name}
              color={theme}
              onClick={() => updateTheme(theme.value)}
            />
          ))}
        </div>
      </div>

      <div className="preview-section">
        <h2>Preview</h2>
        <div className="stack-preview">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="element preview-element">
              <h3>Container {i + 1}</h3>
              <p>Sample content with theme color</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
