// Demo data for offline/demo mode
export const DEMO_EXPENSES = [
  {
    _id: 'demo-exp-1',
    amount: 450,
    category: 'Food',
    paymentMethod: 'UPI',
    description: 'Lunch at restaurant',
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    _id: 'demo-exp-2',
    amount: 200,
    category: 'Transport',
    paymentMethod: 'Card',
    description: 'Uber to office',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    _id: 'demo-exp-3',
    amount: 1200,
    category: 'Shopping',
    paymentMethod: 'Card',
    description: 'Groceries for the week',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    _id: 'demo-exp-4',
    amount: 800,
    category: 'Entertainment',
    paymentMethod: 'UPI',
    description: 'Movie tickets',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    _id: 'demo-exp-5',
    amount: 300,
    category: 'Food',
    paymentMethod: 'Cash',
    description: 'Dinner with friends',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    _id: 'demo-exp-6',
    amount: 150,
    category: 'Transport',
    paymentMethod: 'UPI',
    description: 'Auto fare',
    date: new Date().toISOString(),
    createdAt: new Date().toISOString()
  },
  {
    _id: 'demo-exp-7',
    amount: 2500,
    category: 'Bills',
    paymentMethod: 'Net Banking',
    description: 'Electricity bill',
    date: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    _id: 'demo-exp-8',
    amount: 600,
    category: 'Health',
    paymentMethod: 'Card',
    description: 'Pharmacy - medicines',
    date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    _id: 'demo-exp-9',
    amount: 350,
    category: 'Food',
    paymentMethod: 'UPI',
    description: 'Coffee and snacks',
    date: new Date().toISOString(),
    createdAt: new Date().toISOString()
  },
  {
    _id: 'demo-exp-10',
    amount: 1000,
    category: 'Education',
    paymentMethod: 'Net Banking',
    description: 'Online course subscription',
    date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export const DEMO_INSIGHTS = {
  currentMonth: {
    total: 7550,
    categoryBreakdown: {
      Food: 1100,
      Transport: 350,
      Shopping: 1200,
      Entertainment: 800,
      Health: 600,
      Bills: 2500,
      Education: 1000
    }
  },
  lastMonth: {
    total: 6200,
    categoryBreakdown: {
      Food: 900,
      Transport: 400,
      Shopping: 1500,
      Entertainment: 600,
      Health: 800,
      Bills: 2000
    }
  },
  monthOverMonthChange: '21.8',
  topCategory: {
    name: 'Bills',
    amount: 2500,
    percentage: '33.1'
  },
  budgetInsight: {
    budget: 10000,
    spent: 7550,
    remaining: 2450,
    percentageUsed: '75.5',
    isOverBudget: false
  },
  insights: [
    {
      category: 'Food',
      message: 'You spent 22.2% more on Food this month',
      change: 22.2,
      currentAmount: 1100,
      lastAmount: 900
    },
    {
      category: 'Bills',
      message: 'You spent 25.0% more on Bills this month',
      change: 25,
      currentAmount: 2500,
      lastAmount: 2000
    }
  ]
};
