// src/pages/ManualBooking.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ManualBooking.css";
import parkingData from "../data/parkingData";

const ManualBooking = () => {
  const [city, setCity] = useState("");
  const [lots, setLots] = useState([]);
  const [selectedLot, setSelectedLot] = useState(null);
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

  const handleSearch = () => {
    const key = city.trim().toLowerCase();
    if (parkingData[key]) setLots(parkingData[key]);
    else setLots([]);
  };

  const handleLotSelect = (lot) => {
    setSelectedLot(lot);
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
      city,
      slot: selectedLot.name,
      duration: Math.max(1, Math.round(durationHours * 10) / 10), // Round to 1 decimal place, minimum 1 hour
      amount: Math.max(1, Math.round(durationHours * 10) / 10) * 50,
      paymentStatus: "pending",
    };
    navigate("/payment", { state: bookingDataToSend });
  };

  return (
    <div className="manual-booking-container">
      {!selectedLot ? (
        <>
          <h2>Enter City to Search Parking Lots</h2>
          <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Enter city..." />
          <button onClick={handleSearch}>Search</button>

          {lots.length > 0 &&
            lots.map((lot, idx) => (
              <div key={idx} className="slot-card">
                <p>{lot.name}</p>
                <button onClick={() => handleLotSelect(lot)}>Book Now</button>
              </div>
            ))}
        </>
      ) : (
        <div className="booking-form">
          <h2>Booking for {selectedLot.name}</h2>
          <input type="text" name="name" placeholder="Your Name" value={bookingDetails.name} onChange={handleInputChange} />
          <input type="text" name="vehicle" placeholder="Vehicle Number" value={bookingDetails.vehicle} onChange={handleInputChange} />
          <input type="text" name="address" placeholder="Address" value={bookingDetails.address} onChange={handleInputChange} />
          <input type="text" name="phone" placeholder="Phone Number" value={bookingDetails.phone} onChange={handleInputChange} />
          <input type="date" name="date" value={bookingDetails.date} onChange={handleInputChange} />
          <input type="time" name="startTime" value={bookingDetails.startTime} onChange={handleInputChange} />
          <input type="time" name="endTime" value={bookingDetails.endTime} onChange={handleInputChange} />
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
          <button onClick={handleConfirmBooking}>Proceed to Payment</button>
        </div>
      )}
    </div>
  );
};

export default ManualBooking;
