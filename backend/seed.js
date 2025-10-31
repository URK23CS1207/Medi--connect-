const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Medicine = require('./models/Medicine'); // adjust path if needed
const connectDB = require('./config/db');

dotenv.config();
connectDB(process.env.MONGO_URI);

const medicines = [
  {
    name: "Paracetamol 500mg",
    category: "Pain Relief",
    price: 5.99,
    pharmacyName: "HealthPlus Pharmacy",
    pharmacyAddress: "123 Main St, Downtown",
    stock: 150,
    status: "In Stock",
    description: "Used for pain relief and fever reduction."
  },
  {
    name: "Amoxicillin 250mg",
    category: "Antibiotics",
    price: 12.99,
    pharmacyName: "MediCare Center",
    pharmacyAddress: "456 Oak Ave, Midtown",
    stock: 75,
    status: "In Stock",
    description: "Antibiotic for bacterial infections."
  },
  {
    name: "Ibuprofen 400mg",
    category: "Pain Relief",
    price: 7.49,
    pharmacyName: "City Pharmacy",
    pharmacyAddress: "789 Elm St, Uptown",
    stock: 0,
    status: "Out of Stock",
    description: "Reduces pain, inflammation, and fever."
  },
  {
    name: "Cetirizine 10mg",
    category: "Allergy",
    price: 8.99,
    pharmacyName: "Green Cross",
    pharmacyAddress: "321 Pine Rd, Suburbs",
    stock: 200,
    status: "In Stock",
    description: "Used for allergy symptom relief."
  },
  {
    name: "Omeprazole 20mg",
    category: "Digestive",
    price: 15.99,
    pharmacyName: "HealthPlus Pharmacy",
    pharmacyAddress: "123 Main St, Downtown",
    stock: 30,
    status: "Low Stock",
    description: "Used to treat acid reflux and ulcers."
  },
  {
    name: "Aspirin 100mg",
    category: "Pain Relief",
    price: 4.99,
    pharmacyName: "Wellness Pharmacy",
    pharmacyAddress: "654 Maple Dr, Eastside",
    stock: 180,
    status: "In Stock",
    description: "Used for pain relief and heart health."
  },
  {
    name: "Metformin 500mg",
    category: "Diabetes",
    price: 18.99,
    pharmacyName: "MediCare Center",
    pharmacyAddress: "456 Oak Ave, Midtown",
    stock: 95,
    status: "In Stock",
    description: "Used to control blood sugar levels in diabetes."
  },
  {
    name: "Losartan 50mg",
    category: "Blood Pressure",
    price: 22.99,
    pharmacyName: "City Pharmacy",
    pharmacyAddress: "789 Elm St, Uptown",
    stock: 25,
    status: "Low Stock",
    description: "Used to treat high blood pressure."
  }
];

const seedData = async () => {
  try {
    await Medicine.deleteMany(); // clear old data
    await Medicine.insertMany(medicines);
    console.log('✅ Medicine data seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
