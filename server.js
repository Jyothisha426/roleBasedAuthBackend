require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth');

const app = express();
app.use(express.json());
app.use(cors({ origin: true, credentials: true }));

const PORT = process.env.PORT || 4000;

app.use('/auth', authRoutes);

async function start(){
  try {
    if(!process.env.MONGODB_URI) {
      console.warn('MONGODB_URI not set. Backend will start but DB connection will fail until configured.');
    }
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/fs-assignment');
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
  }
  app.listen(PORT, ()=>console.log('Server running on port', PORT));
}

start();
