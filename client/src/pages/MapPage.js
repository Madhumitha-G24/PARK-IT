import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { useNavigate } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.7/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

function LocationMarker({ onSelectLocation }) {
  const [position, setPosition] = useState(null);

  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      onSelectLocation(e.latlng);
    }
  });

  return position ? <Marker position={position} icon={markerIcon} /> : null;
}

export default function MapPage() {
  const [selectedAddress, setSelectedAddress] = useState("");
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookingDetails, setBookingDetails] = useState({
    name: "",
    vehicle: "",
    address: "",
    phone: "",
    date: "",
    startTime: "",
    endTime: "",
  });
  const navigate = useNavigate();

  const handleSelectLocation = async (latlng) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${latlng.lat}&lon=${latlng.lng}&format=json`
      );
      const data = await response.json();
      const address = data.display_name;
      setSelectedAddress(address);

      // Generate parking slots for the selected location
      setAvailableSlots([
        { id: 1, name: `${address} - Parking Slot 1` },
        { id: 2, name: `${address} - Parking Slot 2` },
        { id: 3, name: `${address} - Parking Slot 3` }
      ]);
    } catch (error) {
      console.error("Error fetching address:", error);
    }
  };

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
    setBookingDetails({
      name: "",
      vehicle: "",
      address: "",
      phone: "",
      date: "",
      startTime: "",
      endTime: "",
    });
  };

  const handleInputChange = (e) => {
    setBookingDetails({ ...bookingDetails, [e.target.name]: e.target.value });
  };

  const handleConfirmBooking = () => {
    // Calculate duration from start and end time
    const startTime = new Date(`2000-01-01T${bookingDetails.startTime}`);
    const endTime = new Date(`2000-01-01T${bookingDetails.endTime}`);
    const durationHours = (endTime - startTime) / (1000 * 60 * 60);
    
    const bookingDataToSend = {
      ...bookingDetails,
      city: selectedAddress.split(',')[0], // Extract city from address
      slot: selectedSlot.name,
      duration: Math.max(1, Math.round(durationHours * 10) / 10), // Round to 1 decimal place, minimum 1 hour
      amount: Math.max(1, Math.round(durationHours * 10) / 10) * 50,
      paymentStatus: "pending",
    };
    navigate("/payment", { state: bookingDataToSend });
  };

  return (
    <div>
      <h2>Select Location on Map</h2>
      <MapContainer
        center={[13.0827, 80.2707]}
        zoom={13}
        style={{ height: "400px", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        <LocationMarker onSelectLocation={handleSelectLocation} />
      </MapContainer>

      {selectedAddress && !selectedSlot && (
        <div style={{ marginTop: "20px" }}>
          <p><strong>Selected Address:</strong> {selectedAddress}</p>
          <h3>Available Parking Slots:</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {availableSlots.map((slot) => (
              <div key={slot.id} style={{ 
                padding: "15px", 
                border: "1px solid #ddd", 
                borderRadius: "8px",
                backgroundColor: "#f9f9f9"
              }}>
                <p style={{ margin: "0 0 10px 0", fontWeight: "bold" }}>{slot.name}</p>
                <button
                  onClick={() => handleSlotSelect(slot)}
                  style={{
                    padding: "8px 16px",
                    backgroundColor: "#28A745",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }}
                >
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedSlot && (
        <div style={{ marginTop: "20px", padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
          <h3>Booking for {selectedSlot.name}</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={bookingDetails.name}
              onChange={handleInputChange}
              style={{ padding: "10px", border: "1px solid #ddd", borderRadius: "4px" }}
            />
            <input
              type="text"
              name="vehicle"
              placeholder="Vehicle Number"
              value={bookingDetails.vehicle}
              onChange={handleInputChange}
              style={{ padding: "10px", border: "1px solid #ddd", borderRadius: "4px" }}
            />
            <input
              type="text"
              name="address"
              placeholder="Address"
              value={bookingDetails.address}
              onChange={handleInputChange}
              style={{ padding: "10px", border: "1px solid #ddd", borderRadius: "4px" }}
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={bookingDetails.phone}
              onChange={handleInputChange}
              style={{ padding: "10px", border: "1px solid #ddd", borderRadius: "4px" }}
            />
            <input
              type="date"
              name="date"
              value={bookingDetails.date}
              onChange={handleInputChange}
              style={{ padding: "10px", border: "1px solid #ddd", borderRadius: "4px" }}
            />
            <input
              type="time"
              name="startTime"
              value={bookingDetails.startTime}
              onChange={handleInputChange}
              style={{ padding: "10px", border: "1px solid #ddd", borderRadius: "4px" }}
            />
            <input
              type="time"
              name="endTime"
              value={bookingDetails.endTime}
              onChange={handleInputChange}
              style={{ padding: "10px", border: "1px solid #ddd", borderRadius: "4px" }}
            />
            {bookingDetails.startTime && bookingDetails.endTime && (
              <div style={{ padding: "10px", backgroundColor: "#f0f8ff", borderRadius: "4px", border: "1px solid #ddd" }}>
                <p style={{ margin: "0", fontWeight: "bold" }}>
                  ⏱️ Duration: {(() => {
                    const start = new Date(`2000-01-01T${bookingDetails.startTime}`);
                    const end = new Date(`2000-01-01T${bookingDetails.endTime}`);
                    const hours = (end - start) / (1000 * 60 * 60);
                    return hours > 0 ? `${Math.round(hours * 10) / 10} hours` : "Invalid time range";
                  })()}
                </p>
                <p style={{ margin: "5px 0 0 0", color: "#28A745", fontWeight: "bold" }}>
                  💰 Estimated Payment: ₹{(() => {
                    const start = new Date(`2000-01-01T${bookingDetails.startTime}`);
                    const end = new Date(`2000-01-01T${bookingDetails.endTime}`);
                    const hours = (end - start) / (1000 * 60 * 60);
                    return hours > 0 ? Math.round(hours * 50) : 0;
                  })()}
                </p>
              </div>
            )}
            <button
              onClick={handleConfirmBooking}
              style={{
                padding: "12px 24px",
                backgroundColor: "#007BFF",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "16px"
              }}
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
