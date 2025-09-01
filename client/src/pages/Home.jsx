// src/pages/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import parkingBg from "../images/Parking.png"; // Import your local image

const Home = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        backgroundImage: `url(${parkingBg})`, // Use the imported image
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.15)",
          backdropFilter: "blur(10px)",
          padding: "40px 60px",
          borderRadius: "20px",
          textAlign: "center",
          color: "#fff",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
        }}
      >
        <h1 style={{ marginBottom: "10px", fontSize: "2.5rem" }}>
          🚗 Welcome to <span style={{ color: "#00f2fe" }}>Park IT</span>
        </h1>
        <p style={{ marginBottom: "25px", fontSize: "1.2rem" }}>
          Find the best parking spots near you instantly!
        </p>

        <button
          onClick={() => navigate("/booking")}
          style={{
            padding: "12px 30px",
            fontSize: "1rem",
            fontWeight: "600",
            background: "linear-gradient(90deg, #6a11cb, #2575fc)",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.opacity = 0.9)}
          onMouseOut={(e) => (e.target.style.opacity = 1)}
        >
          Book Now
        </button>
      </div>
    </div>
  );
};

export default Home;
