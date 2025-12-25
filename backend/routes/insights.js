const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense');
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

// Get spending insights
router.get('/', async (req, res) => {
  try {
    const now = new Date();
    const currentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);

    // Current month expenses
    const currentMonthExpenses = await Expense.find({
      userId: req.userId,
      date: { $gte: currentMonth }
    });

    // Last month expenses
    const lastMonthExpenses = await Expense.find({
      userId: req.userId,
      date: { $gte: lastMonth, $lte: lastMonthEnd }
    });

    // Calculate category-wise breakdown for current month
    const categoryBreakdown = {};
    let currentMonthTotal = 0;

    currentMonthExpenses.forEach(expense => {
      if (!categoryBreakdown[expense.category]) {
        categoryBreakdown[expense.category] = 0;
      }
      categoryBreakdown[expense.category] += expense.amount;
      currentMonthTotal += expense.amount;
    });

    // Calculate last month category totals
    const lastMonthCategoryTotals = {};
    let lastMonthTotal = 0;

    lastMonthExpenses.forEach(expense => {
      if (!lastMonthCategoryTotals[expense.category]) {
        lastMonthCategoryTotals[expense.category] = 0;
      }
      lastMonthCategoryTotals[expense.category] += expense.amount;
      lastMonthTotal += expense.amount;
    });

    // Calculate percentage changes
    const insights = [];
    
    for (const category in categoryBreakdown) {
      const currentAmount = categoryBreakdown[category];
      const lastAmount = lastMonthCategoryTotals[category] || 0;
      
      if (lastAmount > 0) {
        const percentageChange = ((currentAmount - lastAmount) / lastAmount) * 100;
        
        if (Math.abs(percentageChange) >= 10) {
          insights.push({
            category,
            message: percentageChange > 0 
              ? `You spent ${Math.abs(percentageChange).toFixed(1)}% more on ${category} this month`
              : `You spent ${Math.abs(percentageChange).toFixed(1)}% less on ${category} this month`,
            change: percentageChange,
            currentAmount,
            lastAmount
          });
        }
      }
    }

    // Check budget
    const user = await User.findById(req.userId);
    let budgetInsight = null;
    
    if (user.monthlyBudget > 0) {
      const percentageUsed = (currentMonthTotal / user.monthlyBudget) * 100;
      budgetInsight = {
        budget: user.monthlyBudget,
        spent: currentMonthTotal,
        remaining: user.monthlyBudget - currentMonthTotal,
        percentageUsed: percentageUsed.toFixed(1),
        isOverBudget: currentMonthTotal > user.monthlyBudget
      };

      if (percentageUsed >= 90) {
        insights.unshift({
          category: 'Budget',
          message: currentMonthTotal > user.monthlyBudget 
            ? `You have exceeded your monthly budget by ₹${(currentMonthTotal - user.monthlyBudget).toFixed(2)}`
            : `You are approaching your monthly budget limit (${percentageUsed.toFixed(1)}% used)`,
          change: percentageUsed,
          currentAmount: currentMonthTotal,
          lastAmount: user.monthlyBudget
        });
      }
    }

    // Top spending category
    let topCategory = null;
    let maxAmount = 0;
    for (const category in categoryBreakdown) {
      if (categoryBreakdown[category] > maxAmount) {
        maxAmount = categoryBreakdown[category];
        topCategory = category;
      }
    }

    res.json({
      currentMonth: {
        total: currentMonthTotal,
        categoryBreakdown
      },
      lastMonth: {
        total: lastMonthTotal,
        categoryBreakdown: lastMonthCategoryTotals
      },
      monthOverMonthChange: lastMonthTotal > 0 
        ? ((currentMonthTotal - lastMonthTotal) / lastMonthTotal * 100).toFixed(1) 
        : 0,
      topCategory: topCategory ? {
        name: topCategory,
        amount: maxAmount,
        percentage: ((maxAmount / currentMonthTotal) * 100).toFixed(1)
      } : null,
      budgetInsight,
      insights
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get category-wise summary
router.get('/categories', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    let dateFilter = { userId: req.userId };
    
    if (startDate && endDate) {
      dateFilter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const categoryStats = await Expense.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' },
          count: { $sum: 1 },
          avgExpense: { $avg: '$amount' }
        }
      },
      { $sort: { total: -1 } }
    ]);

    res.json({ categories: categoryStats });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
