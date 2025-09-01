import React, { useState } from "react";
import ManualBooking from "./ManualBooking";
import MapPage from "./MapPage";


export default function BookingPage() {
  const [selectedOption, setSelectedOption] = useState(null);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      {!selectedOption && (
        <>
          <h1>Book Your Parking</h1>
          <p>Select a booking method:</p>
          <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "20px" }}>
            <button
              onClick={() => setSelectedOption("manual")}
              style={{
                padding: "15px 25px",
                fontSize: "16px",
                backgroundColor: "#007BFF",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Enter Address Manually
            </button>
            <button
              onClick={() => setSelectedOption("map")}
              style={{
                padding: "15px 25px",
                fontSize: "16px",
                backgroundColor: "#28A745",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Choose on Map
            </button>
          </div>
        </>
      )}

      {selectedOption === "manual" && <ManualBooking />}
      {selectedOption === "map" && <MapPage />}
    </div>
  );
}
