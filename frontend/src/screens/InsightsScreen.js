import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { VictoryPie, VictoryBar, VictoryChart, VictoryTheme, VictoryAxis } from 'victory';
import { useExpenses } from '../context/ExpenseContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const { width } = Dimensions.get('window');

export default function InsightsScreen() {
  const { expenses } = useExpenses();
  const { user } = useAuth();
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInsights();
  }, [expenses]);

  const fetchInsights = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/api/insights', {
        headers: { Authorization: `Bearer ${user?.token}` }
      });
      setInsights(response.data);
    } catch (error) {
      generateLocalInsights();
    }
    setLoading(false);
  };

  const generateLocalInsights = () => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const currentMonthExpenses = expenses.filter(exp => {
      const expDate = new Date(exp.date);
      return expDate.getMonth() === currentMonth && expDate.getFullYear() === currentYear;
    });

    const categoryTotals = currentMonthExpenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {});

    const total = currentMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const budget = user?.monthlyBudget || 10000;

    setInsights({
      currentMonth: {
        total,
        categoryBreakdown: categoryTotals,
      },
      budgetInsight: {
        budget,
        spent: total,
        remaining: budget - total,
        percentageUsed: ((total / budget) * 100).toFixed(1),
        isOverBudget: total > budget,
      }
    });
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0f3460" />
      </View>
    );
  }

  const getCategoryData = () => {
    const categories = insights?.currentMonth?.categoryBreakdown || {};
    return Object.keys(categories).map(category => ({
      x: category,
      y: categories[category],
      label: `₹${categories[category]}`
    }));
  };

  const getMonthlyData = () => {
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const now = new Date();
    const data = [];
    
    for (let i = 5; i >= 0; i--) {
      const month = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthExpenses = expenses.filter(exp => {
        const expDate = new Date(exp.date);
        return expDate.getMonth() === month.getMonth() && 
               expDate.getFullYear() === month.getFullYear();
      });
      
      const total = monthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
      data.push({
        month: monthNames[month.getMonth()],
        amount: total
      });
    }
    
    return data;
  };

  const categoryData = getCategoryData();
  const monthlyData = getMonthlyData();
  const budgetData = insights?.budgetInsight;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Insights</Text>
        <Text style={styles.headerSubtitle}>Your spending analysis</Text>
      </View>

      {budgetData && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Budget Status</Text>
          <View style={styles.budgetRow}>
            <View style={styles.budgetItem}>
              <Text style={styles.budgetLabel}>Budget</Text>
              <Text style={styles.budgetValue}>₹{budgetData.budget.toFixed(0)}</Text>
            </View>
            <View style={styles.budgetItem}>
              <Text style={styles.budgetLabel}>Spent</Text>
              <Text style={[styles.budgetValue, budgetData.isOverBudget && styles.overBudget]}>
                ₹{budgetData.spent.toFixed(0)}
              </Text>
            </View>
            <View style={styles.budgetItem}>
              <Text style={styles.budgetLabel}>Remaining</Text>
              <Text style={styles.budgetValue}>₹{budgetData.remaining.toFixed(0)}</Text>
            </View>
          </View>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${Math.min(budgetData.percentageUsed, 100)}%` },
                budgetData.isOverBudget && styles.progressOverBudget
              ]} 
            />
          </View>
          <Text style={styles.progressText}>
            {budgetData.percentageUsed}% of budget used
          </Text>
        </View>
      )}

      {categoryData.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Category Breakdown</Text>
          <VictoryPie
            data={categoryData}
            width={width - 40}
            height={250}
            colorScale={['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#34495e', '#e67e22']}
            style={{
              labels: { fill: '#000', fontSize: 12, fontWeight: '600' }
            }}
          />
        </View>
      )}

      {monthlyData.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>6 Month Trend</Text>
          <VictoryChart
            width={width - 40}
            height={250}
            theme={VictoryTheme.material}
            domainPadding={{ x: 20 }}
          >
            <VictoryAxis
              style={{
                axis: { stroke: '#ddd' },
                tickLabels: { fill: '#666', fontSize: 10 }
              }}
            />
            <VictoryAxis
              dependentAxis
              style={{
                axis: { stroke: '#ddd' },
                tickLabels: { fill: '#666', fontSize: 10 }
              }}
            />
            <VictoryBar
              data={monthlyData}
              x="month"
              y="amount"
              style={{
                data: { fill: '#6200EE' }
              }}
            />
          </VictoryChart>
        </View>
      )}

      {categoryData.length === 0 && (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No expense data available</Text>
          <Text style={styles.emptySubtext}>Start adding expenses to see insights</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    paddingTop: 40,
    backgroundColor: '#6200EE',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#E8DEF8',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#fff',
    margin: 15,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 15,
  },
  budgetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  budgetItem: {
    alignItems: 'center',
  },
  budgetLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  budgetValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  overBudget: {
    color: '#e74c3c',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#6200EE',
  },
  progressOverBudget: {
    backgroundColor: '#e74c3c',
  },
  progressText: {
    fontSize: 12,
    color: '#aaa',
    marginTop: 8,
    textAlign: 'center',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666',
  },
});
