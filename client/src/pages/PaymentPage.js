// src/pages/PaymentPage.jsx
import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state;

  if (!bookingData) {
    navigate("/booking");
    return null;
  }

  // QR Code URL (simulated payment)
  const qrCodeURL = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=Pay ₹${bookingData.duration * 50}`;

  const handlePaymentComplete = async () => {
    // Add payment status & amount
    const fullBooking = {
      ...bookingData,
      paymentStatus: "success",
      amount: bookingData.duration * 50,
    };

    // Save to MongoDB silently
    let res;
    try {
      res = await axios.post("http://localhost:5000/api/bookings", fullBooking, {
        headers: { "Content-Type": "application/json" },
      });
    } catch (err) {
      const serverMsg = err?.response?.data?.error || err?.response?.data?.message || err.message;
      console.error("Error saving booking:", err?.response?.data || err.message);
      alert(`Failed to save booking to server. ${serverMsg || "Check that the backend is running and MongoDB is connected."}`);
    }

    // Persist booking details for SuccessPage consumption
    const savedBooking = res?.data?.booking || fullBooking;
    try {
      localStorage.setItem("bookingData", JSON.stringify(savedBooking));
    } catch (e) {
      // ignore storage errors
    }

    // Navigate to SuccessPage with expected key
    navigate("/success", { state: { bookingData: savedBooking } });
  };

  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <h2>Scan QR Code to Pay</h2>
      <img src={qrCodeURL} alt="QR Code Payment" style={{ margin: "20px 0" }} />
      <br />
      <button
        onClick={handlePaymentComplete}
        style={{
          padding: "10px 25px",
          background: "green",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        ✅ Payment Completed
      </button>
    </div>
  );
};

export default PaymentPage;
