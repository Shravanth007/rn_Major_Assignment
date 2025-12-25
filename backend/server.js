const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Track MongoDB connection status
let isMongoConnected = false;

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pocketexpense')
.then(() => {
  isMongoConnected = true;
  console.log('✓ Connected to MongoDB');
})
.catch((err) => {
  isMongoConnected = false;
  console.error('❌ MongoDB connection error:', err.message);
  console.log('\n⚠️  DATABASE NOT CONNECTED!');
  console.log('\n📌 SOLUTIONS:');
  console.log('   1. Use MongoDB Atlas (Cloud - Recommended):');
  console.log('      → https://www.mongodb.com/cloud/atlas');
  console.log('      → Create free cluster');
  console.log('      → Update MONGODB_URI in .env file\n');
  console.log('   2. Install MongoDB locally:');
  console.log('      → https://www.mongodb.com/try/download/community');
  console.log('      → Start service: net start MongoDB\n');
  console.log('⚠️  API will return errors until database is connected!\n');
});

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/expenses', require('./routes/expenses'));
app.use('/api/insights', require('./routes/insights'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: isMongoConnected ? 'ok' : 'warning',
    database: isMongoConnected ? 'connected' : 'disconnected',
    message: isMongoConnected ? 'All systems operational' : 'MongoDB not connected - please check BUG_REPORT_AND_FIXES.md',
    timestamp: new Date() 
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✓ Server running on port ${PORT}`);
});
