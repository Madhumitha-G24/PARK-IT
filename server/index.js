import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST"],
  credentials: true
}));

// MongoDB Connection (use DB name: PARK)
mongoose.connect("mongodb://127.0.0.1:27017/PARK", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Error:", err));

// Booking Schema aligned with client SuccessPage
const bookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  vehicle: { type: String, required: true },
  address: { type: String },
  phone: { type: String, required: true },
  city: { type: String, required: true },
  slot: { type: String, required: true },
  date: { type: String, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  duration: { type: Number, required: true },
  amount: { type: Number, required: true },
  paymentStatus: { type: String, default: "pending" }
}, { timestamps: true });

const Booking = mongoose.model("Booking", bookingSchema);

// Slot Schema for owner-managed parking slots
const slotSchema = new mongoose.Schema({
  city: { type: String, required: true, index: true },
  name: { type: String, required: true },
  address: { type: String, default: "" },
  pricePerHour: { type: Number, required: true },
  capacity: { type: Number, default: 10 },
  latitude: { type: Number },
  longitude: { type: Number },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

const Slot = mongoose.model("Slot", slotSchema);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

// Bookings endpoints
app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post("/api/bookings", async (req, res) => {
  try {
    console.log("📥 Incoming booking:", req.body);
    const booking = new Booking(req.body);
    await booking.save();
    console.log("💾 Saved booking _id:", booking._id.toString());
    res.json({ success: true, booking });
  } catch (err) {
    console.error("❌ Failed to save booking:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Slots endpoints (Owner)
app.get("/api/slots", async (req, res) => {
  try {
    const { city } = req.query;
    const query = city ? { city: new RegExp(`^${city}$`, "i"), isActive: true } : { isActive: true };
    const slots = await Slot.find(query).sort({ createdAt: -1 });
    res.json({ success: true, slots });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post("/api/slots", async (req, res) => {
  try {
    const { city, name, address, pricePerHour, capacity, latitude, longitude, isActive } = req.body;
    if (!city || !name || !pricePerHour) {
      return res.status(400).json({ success: false, error: "city, name and pricePerHour are required" });
    }
    const slot = new Slot({ city, name, address, pricePerHour, capacity, latitude, longitude, isActive });
    await slot.save();
    res.status(201).json({ success: true, slot });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
