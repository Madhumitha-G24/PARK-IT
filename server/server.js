import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";  // <-- import cors

dotenv.config();
const app = express();
app.use(express.json()); // parse JSON request bodies

// 1️⃣ Enable CORS
app.use(cors({
    origin: "http://localhost:3000"  // allow only your React frontend
}));

// 2️⃣ Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected to PARK"))
    .catch(err => console.error("MongoDB connection error:", err.message));

// 3️⃣ Booking Schema & Model
const bookingSchema = new mongoose.Schema({
    slotNumber: Number,
    vehicleNumber: String,
    userName: String,
    bookingTime: { type: Date, default: Date.now }
});

const Booking = mongoose.model("Booking", bookingSchema);

// 4️⃣ Routes
app.get("/", (req, res) => {
    res.send("Park It server running!");
});

app.post("/book", async (req, res) => {
    try {
        const { slotNumber, vehicleNumber, userName } = req.body;
        const newBooking = new Booking({ slotNumber, vehicleNumber, userName });
        await newBooking.save();
        res.status(201).json({ message: "Booking saved ✅", booking: newBooking });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get("/bookings", async (req, res) => {
    try {
        const bookings = await Booking.find();
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 5️⃣ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
