const mongoose = require('mongoose');
const User = require('./models/User');
const Expense = require('./models/Expense');
require('dotenv').config();

// Test user credentials
const testUser = {
  name: 'Test User',
  email: 'test@pocketexpense.com',
  password: 'test123456',
  monthlyBudget: 10000
};

// Sample expenses for testing
const sampleExpenses = [
  { amount: 450, category: 'Food', paymentMethod: 'UPI', description: 'Lunch at restaurant', date: new Date('2024-12-20') },
  { amount: 200, category: 'Transport', paymentMethod: 'Card', description: 'Uber to office', date: new Date('2024-12-21') },
  { amount: 1200, category: 'Shopping', paymentMethod: 'Card', description: 'Groceries', date: new Date('2024-12-22') },
  { amount: 800, category: 'Entertainment', paymentMethod: 'UPI', description: 'Movie tickets', date: new Date('2024-12-23') },
  { amount: 300, category: 'Food', paymentMethod: 'Cash', description: 'Dinner', date: new Date('2024-12-23') },
  { amount: 150, category: 'Transport', paymentMethod: 'UPI', description: 'Auto fare', date: new Date('2024-12-24') },
  { amount: 2500, category: 'Bills', paymentMethod: 'Net Banking', description: 'Electricity bill', date: new Date('2024-12-15') },
  { amount: 600, category: 'Health', paymentMethod: 'Card', description: 'Medicines', date: new Date('2024-12-18') },
  { amount: 350, category: 'Food', paymentMethod: 'UPI', description: 'Coffee and snacks', date: new Date('2024-12-24') },
  { amount: 1000, category: 'Education', paymentMethod: 'Net Banking', description: 'Online course', date: new Date('2024-12-10') }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pocketexpense');
    console.log('✓ Connected to MongoDB');

    // Check if test user already exists
    const existingUser = await User.findOne({ email: testUser.email });
    
    if (existingUser) {
      console.log('⚠️  Test user already exists!');
      console.log('\n📧 Test User Credentials:');
      console.log('   Email: test@pocketexpense.com');
      console.log('   Password: test123456');
      console.log('\n✓ You can login with these credentials\n');
      
      // Update expenses for existing user
      await Expense.deleteMany({ userId: existingUser._id });
      const expenses = sampleExpenses.map(exp => ({
        ...exp,
        userId: existingUser._id
      }));
      await Expense.insertMany(expenses);
      console.log(`✓ Added ${expenses.length} sample expenses for test user`);
      
      mongoose.connection.close();
      return;
    }

    // Create test user
    const user = new User(testUser);
    await user.save();
    console.log('✓ Test user created successfully!');

    // Create sample expenses for the test user
    const expenses = sampleExpenses.map(exp => ({
      ...exp,
      userId: user._id
    }));
    await Expense.insertMany(expenses);
    console.log(`✓ Added ${expenses.length} sample expenses`);

    console.log('\n═══════════════════════════════════════');
    console.log('   ✅ DATABASE SEEDED SUCCESSFULLY!');
    console.log('═══════════════════════════════════════');
    console.log('\n📧 Test User Credentials:');
    console.log('   Email: test@pocketexpense.com');
    console.log('   Password: test123456');
    console.log('\n💰 Monthly Budget: ₹10,000');
    console.log(`📊 Sample Expenses: ${expenses.length} transactions`);
    console.log('\n✓ You can now login and test the app!\n');

    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
