const express = require('express');
const path = require('path');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB(process.env.MONGO_URI);

// Middlewares
app.use(cors());
app.use(express.json()); // parse json bodies
app.use(express.urlencoded({ extended: true })); // parse form data

// Serve uploads folder as static
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/medicines', require('./routes/medicines'));
app.use('/api/pharmacies', require('./routes/pharmacies'));

// basic root
app.get('/', (req, res) => res.send('MediConnect API running'));

// create uploads folder if not exists
const fs = require('fs');
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
