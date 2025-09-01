// src/pages/SuccessPage.jsx
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";

const SuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [confettiPlayed, setConfettiPlayed] = useState(false);

  // ✅ Use location.state or localStorage
  const bookingData = location.state?.bookingData || JSON.parse(localStorage.getItem("bookingData"));

  useEffect(() => {
    if (!confettiPlayed && bookingData) {
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
      setConfettiPlayed(true);
    }
  }, [confettiPlayed, bookingData]);

  if (!bookingData) {
    return (
      <div style={containerStyle}>
        <div style={cardStyle}>
          <h2>No Booking Data Found!</h2>
          <button style={buttonStyle} onClick={() => navigate("/")}>Go Home</button>
        </div>
      </div>
    );
  }

  const bookingId = bookingData?._id || bookingData?.id || "N/A";
  const createdAt = bookingData?.createdAt ? new Date(bookingData.createdAt).toLocaleString() : null;

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={{ color: "#28a745", marginBottom: "6px" }}>🎉 Booking Confirmed</h2>
        <p style={{ marginTop: 0, color: "#555" }}>Your parking has been successfully reserved.</p>
        <div style={{
          background: "#f6ffed",
          border: "1px solid #b7eb8f",
          color: "#389e0d",
          padding: "10px 12px",
          borderRadius: "8px",
          textAlign: "left",
          marginTop: "10px"
        }}>
          <p style={{ margin: 0 }}><b>Booking ID:</b> {bookingId}</p>
          {createdAt && <p style={{ margin: 0 }}><b>Confirmed At:</b> {createdAt}</p>}
        </div>
        <div style={detailsStyle}>
          <p><b>Name:</b> {bookingData.name}</p>
          <p><b>Vehicle:</b> {bookingData.vehicle}</p>
          <p><b>Address:</b> {bookingData.address}</p>
          <p><b>Phone:</b> {bookingData.phone}</p>
          <p><b>City:</b> {bookingData.city}</p>
          <p><b>Slot:</b> {bookingData.slot}</p>
          <p><b>Date:</b> {bookingData.date}</p>
          <p><b>Time:</b> {bookingData.startTime} - {bookingData.endTime}</p>
          <p><b>Duration:</b> {bookingData.duration} hr(s)</p>
          <p><b>Amount Paid:</b> ₹{bookingData.amount}</p>
          <p><b>Payment Status:</b> {bookingData.paymentStatus}</p>
        </div>
        <button style={buttonStyle} onClick={() => navigate("/")}>Go Home</button>
      </div>
    </div>
  );
};

const containerStyle = { minHeight: "100vh", background: "url('https://images.unsplash.com/photo-1611977761288-2a866d99db89?auto=format&fit=crop&w=1600&q=80') no-repeat center/cover", display: "flex", justifyContent: "center", alignItems: "center" };
const cardStyle = { background: "white", padding: "30px", borderRadius: "12px", boxShadow: "0 4px 10px rgba(0,0,0,0.3)", width: "400px", textAlign: "center" };
const buttonStyle = { marginTop: "15px", padding: "10px 20px", borderRadius: "8px", background: "#28a745", color: "#fff", border: "none", cursor: "pointer" };
const detailsStyle = { textAlign: "left", marginTop: "15px" };

export default SuccessPage;
