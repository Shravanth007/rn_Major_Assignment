# PocketExpense+

A comprehensive expense tracking application designed to help users manage their daily expenses, track spending patterns, and maintain budgets. Built with React Native for cross-platform mobile experience and Node.js backend with MongoDB database.

## About The Application

PocketExpense+ is a complete expense management solution that allows users to record, categorize, and analyze their spending habits. The app features an intuitive purple and white UI design, real-time expense tracking, visual insights through charts, and intelligent budget monitoring with overspending alerts.

### Key Features

- **User Authentication** - Secure registration and login with JWT tokens and encrypted passwords
- **Expense Management** - Add, edit, delete, and view detailed expense records
- **Smart Categorization** - Organize expenses across 7 categories (Food, Transport, Shopping, Entertainment, Health, Bills, Education)
- **Multiple Payment Methods** - Track spending via Cash, UPI, Card, or Net Banking
- **Time-based Filtering** - View expenses by All, Daily, or Monthly periods
- **Visual Analytics** - Interactive pie charts and bar graphs showing spending patterns
- **Budget Tracking** - Set monthly budgets with progress indicators and overspending alerts
- **Offline Support** - Local data persistence with AsyncStorage
- **Demo Mode** - Full functionality without backend setup for testing

## Project Structure

```
React-Native_Major_assignment/
│
├── backend/                          # Node.js Express Backend
│   ├── middleware/
│   │   └── auth.js                   # JWT authentication middleware
│   ├── models/
│   │   ├── User.js                   # User schema (name, email, password, budget)
│   │   └── Expense.js                # Expense schema (amount, category, payment, date)
│   ├── routes/
│   │   ├── auth.js                   # Authentication routes (register, login, profile, budget)
│   │   ├── expenses.js               # Expense CRUD operations
│   │   └── insights.js               # Analytics and insights routes
│   ├── .env                          # Environment variables
│   ├── .env.example                  # Environment template
│   ├── server.js                     # Main server file and MongoDB connection
│   ├── seed.js                       # Database seeding script
│   └── package.json                  # Backend dependencies
│
└── frontend/                         # React Native Expo Frontend
    ├── assets/
    │   └── favicon.png               # App icon
    ├── src/
    │   ├── context/
    │   │   ├── AuthContext.js        # Authentication state management
    │   │   └── ExpenseContext.js     # Expense data state management
    │   ├── screens/
    │   │   ├── LoginScreen.js        # Login and registration interface
    │   │   ├── HomeScreen.js         # Main expense list with filters and totals
    │   │   ├── AddExpenseScreen.js   # Form to add or edit expenses
    │   │   ├── ExpenseDetailScreen.js # Detailed view with edit and delete options
    │   │   ├── InsightsScreen.js     # Charts and analytics dashboard
    │   │   └── ProfileScreen.js      # User profile and budget management
    │   └── services/
    │       ├── api.js                # Backend API integration with Axios
    │       ├── demoData.js           # Demo mode sample data
    │       └── storage.js            # AsyncStorage utilities for offline mode
    ├── App.js                        # Main app component with navigation
    ├── app.json                      # Expo configuration
    ├── babel.config.js               # Babel configuration
    └── package.json                  # Frontend dependencies
```

## Technology Stack

### Frontend Technologies
- **React Native** - Cross-platform mobile framework
- **Expo ~51.0.0** - Development and build toolchain
- **React Navigation** - Native stack and bottom tab navigation
- **Victory Charts** - Data visualization with pie and bar charts
- **AsyncStorage** - Local data persistence
- **Axios** - HTTP client for API requests
- **React Native Vector Icons** - Material Community Icons
- **React Native Picker** - Dropdown selections

### Backend Technologies
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT (jsonwebtoken)** - Token-based authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management
- **Validator** - Data validation

## File Descriptions

### Backend Files

**server.js** - Main server file that configures Express, connects to MongoDB, registers routes, and handles errors. Includes health check endpoint and connection status monitoring.

**middleware/auth.js** - Authentication middleware that verifies JWT tokens and extracts user ID from requests.

**models/User.js** - Mongoose schema defining user structure with name, email, encrypted password, and monthly budget. Includes password hashing on save.

**models/Expense.js** - Mongoose schema for expense records with user reference, amount, category, payment method, description, and timestamp.

**routes/auth.js** - Handles user registration, login with JWT generation, profile retrieval, and budget updates.

**routes/expenses.js** - Complete CRUD operations for expenses including create, read, update, delete, and filtering by date ranges.

**routes/insights.js** - Analytics endpoints providing category-wise spending, monthly trends, and summary statistics.

**seed.js** - Database seeding utility to populate test users and sample expenses for development.

### Frontend Files

**App.js** - Root component that sets up navigation structure with bottom tabs (Home, Insights, Profile) and stack navigation for detail screens.

**src/context/AuthContext.js** - Global authentication state managing login, registration, logout, token storage, and budget updates with demo mode support.

**src/context/ExpenseContext.js** - Expense data management with functions for fetching, adding, updating, deleting expenses, and local storage fallback.

**src/screens/LoginScreen.js** - Authentication screen with toggle between login and registration forms. Purple background with white form card design.

**src/screens/HomeScreen.js** - Main dashboard displaying expense list, total spending card, filter buttons (All/Daily/Monthly), floating add button, and demo mode banner.

**src/screens/AddExpenseScreen.js** - Form screen for creating new expenses or editing existing ones with amount input, category picker, payment method selector, and description field.

**src/screens/ExpenseDetailScreen.js** - Detailed expense view showing all information with category icons, formatted dates, edit and delete actions.

**src/screens/InsightsScreen.js** - Analytics dashboard with pie chart for category distribution and bar chart for 6-month spending trends.

**src/screens/ProfileScreen.js** - User profile displaying name, email, budget management, spending progress bar, and logout functionality.

**src/services/api.js** - API service layer with Axios instance, JWT token management, and all backend endpoints for auth, expenses, and insights.

**src/services/demoData.js** - Sample expense data for demo mode including 12 expenses across different categories and dates.

**src/services/storage.js** - AsyncStorage wrapper functions for saving and retrieving authentication tokens locally.

## Expense Categories

The app supports 7 predefined categories, each with unique icons:

1. **Food** - Restaurant meals, groceries, snacks
2. **Transport** - Uber, petrol, public transport
3. **Shopping** - Clothing, electronics, household items
4. **Entertainment** - Movies, games, subscriptions
5. **Health** - Medical expenses, pharmacy, fitness
6. **Bills** - Utilities, rent, phone bills
7. **Education** - Books, courses, tuition

## Payment Methods

Track expenses across 4 payment types:
- **Cash** - Physical currency transactions
- **UPI** - Digital UPI payments
- **Card** - Credit or debit card payments
- **Net Banking** - Online banking transfers

## Design & UI

### Color Scheme
- **Primary Purple**: #6200EE
- **Background**: #f5f5f5
- **Cards**: #ffffff
- **Text Primary**: #000000
- **Text Secondary**: #666666
- **Danger Red**: #e74c3c
- **Success Green**: #27ae60

### Screen Flow
1. Login/Register → Authentication
2. Home → Main expense list with filters
3. Add Expense → Create new expense
4. Expense Detail → View/Edit/Delete expense
5. Insights → Visual analytics
6. Profile → Budget and account settings

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or Atlas cloud)
- Expo CLI

### Backend Installation
```bash
cd backend
npm install
```

Create `.env` file with database and JWT configuration, then start the server with `npm start`.

### Frontend Installation
```bash
cd frontend
npm install
```

Run with `npm start` for mobile or `npm run web` for browser version.

### Demo Mode Access
Use credentials `test@pocketexpense.com` and password `test123456` to access demo mode with sample data without backend setup.

## Features In Detail

### Authentication System
Secure JWT-based authentication with encrypted password storage. Tokens persist in AsyncStorage for automatic login. Demo mode bypasses backend authentication.

### Expense Tracking
Complete CRUD operations with form validation. Expenses include amount, category, payment method, description, and timestamp. Supports editing and deletion with confirmation.

### Smart Filtering
View all expenses or filter by daily (last 24 hours) or monthly (last 30 days) periods. Filter buttons highlight active selection.

### Visual Insights
Pie chart displays category-wise expense distribution with color-coded segments. Bar chart shows 6-month spending trends with month labels.

### Budget Management
Set monthly budget in profile. Progress bar shows spending percentage. Alert appears when budget is exceeded. Budget updates work in both online and demo modes.

### Offline Functionality
AsyncStorage caches authentication tokens and can store expenses locally. Demo mode provides full app experience without internet connection.

## API Architecture

### Authentication Endpoints
- Register user with name, email, password
- Login returns JWT token
- Get authenticated user profile
- Update user monthly budget

### Expense Endpoints
- List all user expenses
- Create new expense record
- Update existing expense by ID
- Delete expense by ID with confirmation

### Insights Endpoints
- Category-wise expense aggregation
- Monthly spending trends for 6 months
- Summary statistics with total and category breakdown

## Data Models

### User Model
- Name (String, required)
- Email (String, unique, validated)
- Password (String, hashed with bcrypt)
- Monthly Budget (Number, default 10000)
- Created timestamp

### Expense Model
- User ID (Reference to User)
- Amount (Number, required)
- Category (String, enum of 7 categories)
- Payment Method (String, enum of 4 methods)
- Description (String, optional)
- Date (Date, default current)
- Created timestamp

## Security Features
- Password hashing with bcryptjs
- JWT token authentication
- Protected routes with middleware
- Input validation
- Error handling
- CORS configuration


