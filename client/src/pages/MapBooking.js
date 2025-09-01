// BookingPage.js
import React, { useState } from "react";
import MapPage from "./MapPage";

const BookingPage = () => {
  const [mode, setMode] = useState(""); // "manual" or "map"
  const [city, setCity] = useState("");
  const [availableSlots, setAvailableSlots] = useState([]);

  const handleManualSearch = () => {
    if (!city.trim()) {
      alert("Please enter a city or district name.");
      return;
    }

    // Mock slot data - Replace with API call
    const mockSlots = {
      Chennai: ["Slot A", "Slot B", "Slot C"],
      Coimbatore: ["Slot X", "Slot Y"],
      Madurai: ["Slot P", "Slot Q", "Slot R"],
    };

    const slots = mockSlots[city] || [];
    setAvailableSlots(slots);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Book Your Parking</h1>

      {!mode && (
        <div style={{ display: "flex", gap: "20px" }}>
          <button onClick={() => setMode("manual")}>Enter Address</button>
          <button onClick={() => setMode("map")}>Choose on Map</button>
        </div>
      )}

      {mode === "manual" && (
        <div style={{ marginTop: "20px" }}>
          <input
            type="text"
            placeholder="Enter City or District"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button onClick={handleManualSearch}>Search Slots</button>

          {availableSlots.length > 0 ? (
            <div style={{ marginTop: "10px" }}>
              <h3>Available Slots in {city}</h3>
              <ul>
                {availableSlots.map((slot, index) => (
                  <li key={index}>{slot}</li>
                ))}
              </ul>
            </div>
          ) : (
            city && <p>No slots available in {city}</p>
          )}
        </div>
      )}

      {mode === "map" && (
        <div style={{ marginTop: "20px" }}>
          <MapPage />
        </div>
      )}
    </div>
  );
};

export default BookingPage;
