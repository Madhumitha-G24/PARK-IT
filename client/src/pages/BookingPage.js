import React, { useState } from "react";
import ManualBooking from "./ManualBooking";
import MapPage from "./MapPage";

export default function BookingPage() {
  const [selectedOption, setSelectedOption] = useState(null);

  const tileStyle = {
    width: "220px",
    padding: "15px",
    margin: "10px auto",
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    border: "1px solid #ddd",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
    cursor: "pointer",
    textAlign: "center",
    fontSize: "16px",
    fontWeight: "500",
    transition: "0.3s",
  };

  const tileHover = {
    transform: "scale(1.05)",
    backgroundColor: "rgba(245, 245, 245, 0.95)",
  };

  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage: "url('https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1600&q=80')", // Parking lot image
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    padding: "20px",
  };

  return (
    <div style={containerStyle}>
      {!selectedOption && (
        <>
          <h1 style={{ marginBottom: "10px", color: "white", textShadow: "2px 2px 4px rgba(0,0,0,0.6)" }}>
            Book Your Parking
          </h1>
          <p style={{ color: "#f1f1f1", marginBottom: "20px" }}>Select a booking method:</p>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div
              style={tileStyle}
              onClick={() => setSelectedOption("manual")}
              onMouseOver={(e) => Object.assign(e.currentTarget.style, tileHover)}
              onMouseOut={(e) => Object.assign(e.currentTarget.style, tileStyle)}
            >
              Enter Address Manually
            </div>
            <div
              style={tileStyle}
              onClick={() => setSelectedOption("map")}
              onMouseOver={(e) => Object.assign(e.currentTarget.style, tileHover)}
              onMouseOut={(e) => Object.assign(e.currentTarget.style, tileStyle)}
            >
              Choose on Map
            </div>
          </div>
        </>
      )}

      {selectedOption === "manual" && <ManualBooking />}
      {selectedOption === "map" && <MapPage />}
    </div>
  );
}
