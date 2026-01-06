import { useState, useEffect } from 'react';
import {
    TrendingUp,
    TrendingDown,
    DollarSign,
    PiggyBank,
    Plus,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalIncome: 5420.50,
        totalExpenses: 3240.75,
        savings: 2179.75,
        monthlyBudget: 4000.00
    });

    const [recentTransactions] = useState([
        { id: 1, type: 'EXPENSE', amount: 45.50, category: 'Food', description: 'Lunch at restaurant', date: '2024-01-15' },
        { id: 2, type: 'INCOME', amount: 2500.00, category: 'Salary', description: 'Monthly salary', date: '2024-01-15' },
        { id: 3, type: 'EXPENSE', amount: 120.00, category: 'Bills', description: 'Electricity bill', date: '2024-01-14' },
        { id: 4, type: 'EXPENSE', amount: 85.30, category: 'Travel', description: 'Gas station', date: '2024-01-14' },
        { id: 5, type: 'INCOME', amount: 500.00, category: 'Freelance', description: 'Web design project', date: '2024-01-13' }
    ]);

    const [categoryData] = useState([
        { name: 'Food', value: 850, color: '#FF6B6B' },
        { name: 'Bills', value: 1200, color: '#4ECDC4' },
        { name: 'Travel', value: 650, color: '#45B7D1' },
        { name: 'Entertainment', value: 340, color: '#96CEB4' },
        { name: 'Shopping', value: 200, color: '#FFEAA7' }
    ]);

    const [monthlyData] = useState([
        { month: 'Oct', income: 4200, expenses: 2800 },
        { month: 'Nov', income: 4800, expenses: 3200 },
        { month: 'Dec', income: 5200, expenses: 3600 },
        { month: 'Jan', income: 5420, expenses: 3240 }
    ]);

    const budgetUsed = (stats.totalExpenses / stats.monthlyBudget) * 100;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-600 mt-1">Welcome back! Here's your financial overview.</p>
                </div>
                <button className="btn-primary flex items-center space-x-2">
                    <Plus className="h-4 w-4" />
                    <span>Add Transaction</span>
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="stat-card bg-gradient-to-r from-green-500 to-green-600 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-green-100 text-sm">Total Income</p>
                            <p className="text-2xl font-bold">${stats.totalIncome.toLocaleString()}</p>
                        </div>
                        <TrendingUp className="h-8 w-8 text-green-200" />
                    </div>
                </div>

                <div className="stat-card bg-gradient-to-r from-red-500 to-red-600 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-red-100 text-sm">Total Expenses</p>
                            <p className="text-2xl font-bold">${stats.totalExpenses.toLocaleString()}</p>
                        </div>
                        <TrendingDown className="h-8 w-8 text-red-200" />
                    </div>
                </div>

                <div className="stat-card bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-blue-100 text-sm">Savings</p>
                            <p className="text-2xl font-bold">${stats.savings.toLocaleString()}</p>
                        </div>
                        <PiggyBank className="h-8 w-8 text-blue-200" />
                    </div>
                </div>

                <div className="stat-card bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-purple-100 text-sm">Budget Used</p>
                            <p className="text-2xl font-bold">{budgetUsed.toFixed(1)}%</p>
                        </div>
                        <DollarSign className="h-8 w-8 text-purple-200" />
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Category Breakdown */}
                <div className="card">
                    <div className="card-header">
                        <h3 className="text-lg font-semibold">Expense by Category</h3>
                        <p className="text-sm text-gray-600">This month's spending breakdown</p>
                    </div>
                    <div className="card-content">
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={120}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(value) => [`$${value}`, 'Amount']} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="grid grid-cols-2 gap-2 mt-4">
                            {categoryData.map((category) => (
                                <div key={category.name} className="flex items-center space-x-2">
                                    <div
                                        className="w-3 h-3 rounded-full"
                                        style={{ backgroundColor: category.color }}
                                    ></div>
                                    <span className="text-sm text-gray-600">{category.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Monthly Comparison */}
                <div className="card">
                    <div className="card-header">
                        <h3 className="text-lg font-semibold">Income vs Expenses</h3>
                        <p className="text-sm text-gray-600">Last 4 months comparison</p>
                    </div>
                    <div className="card-content">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip formatter={(value) => [`$${value}`, '']} />
                                <Bar dataKey="income" fill="#10B981" name="Income" />
                                <Bar dataKey="expenses" fill="#EF4444" name="Expenses" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Recent Transactions */}
            <div className="card">
                <div className="card-header">
                    <div className="flex justify-between items-center">
                        <div>
                            <h3 className="text-lg font-semibold">Recent Transactions</h3>
                            <p className="text-sm text-gray-600">Your latest financial activities</p>
                        </div>
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                            View All
                        </button>
                    </div>
                </div>
                <div className="card-content">
                    <div className="space-y-4">
                        {recentTransactions.map((transaction) => (
                            <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                <div className="flex items-center space-x-3">
                                    <div className={`p-2 rounded-full ${transaction.type === 'INCOME'
                                            ? 'bg-green-100 text-green-600'
                                            : 'bg-red-100 text-red-600'
                                        }`}>
                                        {transaction.type === 'INCOME' ? (
                                            <ArrowUpRight className="h-4 w-4" />
                                        ) : (
                                            <ArrowDownRight className="h-4 w-4" />
                                        )}
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">{transaction.description}</p>
                                        <p className="text-sm text-gray-600">{transaction.category} • {transaction.date}</p>
                                    </div>
                                </div>
                                <div className={`font-semibold ${transaction.type === 'INCOME' ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                    {transaction.type === 'INCOME' ? '+' : '-'}${transaction.amount.toLocaleString()}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;