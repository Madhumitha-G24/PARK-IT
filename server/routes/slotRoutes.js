const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const slotRoutes = require('./routes/slotRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/park-it', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => console.log('❌ MongoDB Error:', err));

// Routes
app.use('/slots', slotRoutes);

// Test route
app.get('/test', (req, res) => {
    res.send('Backend is working!');
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
