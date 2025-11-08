import React from "react";
import "./App.css";

function App() {
  const inlineStyle = {
    color: "blue",
    backgroundColor: "#f2f2f2",
    padding: "10px",
    borderRadius: "8px",
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2 style={{ color: "purple" }}>React CSS Styling Demo</h2>

      {/* Inline Style */}
      <p style={inlineStyle}>This is styled using Inline CSS.</p>

      {/* External CSS */}
      <p className="externalStyle">This is styled using External CSS (App.css).</p>

      <h5>Created by Pranav Salunkhe</h5>
    </div>
    
  );
}

export default App;
