const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Pharmacy = require('./models/Pharmacy'); // adjust path if needed
const connectDB = require('./config/db');

dotenv.config();
connectDB(process.env.MONGO_URI);

const pharmacies = [
  {
    name: "HealthPlus Pharmacy",
    address: "123 Main St, Downtown",
    phone: "+1 234-567-8901",
    distance: 0.5,
    medicinesAvailable: 150,
    stockStatus: "High Stock",
    status: "Active"
  },
  {
    name: "MediCare Center",
    address: "456 Oak Ave, Midtown",
    phone: "+1 234-567-8902",
    distance: 1.2,
    medicinesAvailable: 75,
    stockStatus: "Medium Stock",
    status: "Active"
  },
  {
    name: "City Pharmacy",
    address: "789 Elm St, Uptown",
    phone: "+1 234-567-8903",
    distance: 2.3,
    medicinesAvailable: 45,
    stockStatus: "Low Stock",
    status: "Inactive"
  },
  {
    name: "Wellness Pharmacy",
    address: "654 Maple Dr, Eastside",
    phone: "+1 234-567-8905",
    distance: 3.0,
    medicinesAvailable: 200,
    stockStatus: "High Stock",
    status: "Active"
  }
];

const seedPharmacies = async () => {
  try {
    await Pharmacy.deleteMany(); // clear old pharmacies
    await Pharmacy.insertMany(pharmacies);
    console.log('✅ Pharmacy data seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Error seeding pharmacy data:', error);
    process.exit(1);
  }
};

seedPharmacies();
