import React from "react";

export default function ThemeSelector({ theme, setTheme }) {
  return (
    <div style={{ marginTop: "0.5rem" }}>
      <label style={{ marginRight: 8 }}>🎨 Theme:</label>
      <select value={theme} onChange={(e) => setTheme(e.target.value)}>
        <option value="gradient">Gradient</option>
        <option value="image">Image</option>
        <option value="pattern">Pattern</option>
        <option value="dark">Dark</option>
      </select>
    </div>
  );
}