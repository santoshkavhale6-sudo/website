const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);

// Basic Route
app.get('/', (req, res) => {
    res.send('LUMIÈRE API is running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
