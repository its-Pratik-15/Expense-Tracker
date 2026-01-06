import { useState } from 'react';
import {
    TrendingUp,
    TrendingDown,
    Calendar,
    Download,
    Filter,
    BarChart3,
    PieChart as PieChartIcon,
    LineChart as LineChartIcon
} from 'lucide-react';
import {
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    Area,
    AreaChart
} from 'recharts';

const Analytics = () => {
    const [selectedPeriod, setSelectedPeriod] = useState('6months');
    const [selectedChart, setSelectedChart] = useState('overview');

    // Mock data
    const monthlyData = [
        { month: 'Aug', income: 3800, expenses: 2400, savings: 1400 },
        { month: 'Sep', income: 4200, expenses: 2800, savings: 1400 },
        { month: 'Oct', income: 4200, expenses: 2800, savings: 1400 },
        { month: 'Nov', income: 4800, expenses: 3200, savings: 1600 },
        { month: 'Dec', income: 5200, expenses: 3600, savings: 1600 },
        { month: 'Jan', income: 5420, expenses: 3240, savings: 2180 }
    ];

    const categoryExpenses = [
        { name: 'Food', value: 850, color: '#FF6B6B', percentage: 26.2 },
        { name: 'Bills', value: 1200, color: '#4ECDC4', percentage: 37.0 },
        { name: 'Travel', value: 650, color: '#45B7D1', percentage: 20.1 },
        { name: 'Entertainment', value: 340, color: '#96CEB4', percentage: 10.5 },
        { name: 'Shopping', value: 200, color: '#FFEAA7', percentage: 6.2 }
    ];

    const dailySpending = [
        { date: '01/10', amount: 45 },
        { date: '01/11', amount: 120 },
        { date: '01/12', amount: 85 },
        { date: '01/13', amount: 200 },
        { date: '01/14', amount: 65 },
        { date: '01/15', amount: 180 },
        { date: '01/16', amount: 95 }
    ];

    const incomeBreakdown = [
        { source: 'Salary', amount: 4500, percentage: 83.0, color: '#10B981' },
        { source: 'Freelance', amount: 700, percentage: 12.9, color: '#3B82F6' },
        { source: 'Investment', amount: 220, percentage: 4.1, color: '#8B5CF6' }
    ];

    const totalIncome = monthlyData[monthlyData.length - 1]?.income || 0;
    const totalExpenses = monthlyData[monthlyData.length - 1]?.expenses || 0;
    const totalSavings = totalIncome - totalExpenses;
    const savingsRate = ((totalSavings / totalIncome) * 100).toFixed(1);

    const averageMonthlyIncome = monthlyData.reduce((sum, month) => sum + month.income, 0) / monthlyData.length;
    const averageMonthlyExpenses = monthlyData.reduce((sum, month) => sum + month.expenses, 0) / monthlyData.length;

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
                    <p className="font-medium">{label}</p>
                    {payload.map((entry, index) => (
                        <p key={index} style={{ color: entry.color }}>
                            {entry.name}: ${entry.value?.toLocaleString()}
                        </p>
                    ))}
                </div>
            );
        }
        return null;
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
                    <p className="text-gray-600 mt-1">Insights into your financial patterns and trends</p>
                </div>
                <div className="flex items-center space-x-3">
                    <select
                        value={selectedPeriod}
                        onChange={(e) => setSelectedPeriod(e.target.value)}
                        className="input"
                    >
                        <option value="3months">Last 3 Months</option>
                        <option value="6months">Last 6 Months</option>
                        <option value="1year">Last Year</option>
                    </select>
                    <button className="btn-secondary flex items-center space-x-2">
                        <Download className="h-4 w-4" />
                        <span>Export</span>
                    </button>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="card p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Savings Rate</p>
                            <p className="text-2xl font-bold text-green-600">{savingsRate}%</p>
                            <p className="text-xs text-gray-500 mt-1">This month</p>
                        </div>
                        <div className="p-3 bg-green-100 rounded-full">
                            <TrendingUp className="h-6 w-6 text-green-600" />
                        </div>
                    </div>
                </div>

                <div className="card p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Avg. Monthly Income</p>
                            <p className="text-2xl font-bold text-blue-600">${averageMonthlyIncome.toLocaleString()}</p>
                            <p className="text-xs text-gray-500 mt-1">6 month average</p>
                        </div>
                        <div className="p-3 bg-blue-100 rounded-full">
                            <TrendingUp className="h-6 w-6 text-blue-600" />
                        </div>
                    </div>
                </div>

                <div className="card p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Avg. Monthly Expenses</p>
                            <p className="text-2xl font-bold text-red-600">${averageMonthlyExpenses.toLocaleString()}</p>
                            <p className="text-xs text-gray-500 mt-1">6 month average</p>
                        </div>
                        <div className="p-3 bg-red-100 rounded-full">
                            <TrendingDown className="h-6 w-6 text-red-600" />
                        </div>
                    </div>
                </div>

                <div className="card p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Total Savings</p>
                            <p className="text-2xl font-bold text-purple-600">${totalSavings.toLocaleString()}</p>
                            <p className="text-xs text-gray-500 mt-1">This month</p>
                        </div>
                        <div className="p-3 bg-purple-100 rounded-full">
                            <Calendar className="h-6 w-6 text-purple-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Chart Selection */}
            <div className="card">
                <div className="card-header">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">Financial Overview</h3>
                        <div className="flex items-center space-x-2">
                            <button
                                onClick={() => setSelectedChart('overview')}
                                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${selectedChart === 'overview'
                                        ? 'bg-blue-100 text-blue-700'
                                        : 'text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                <BarChart3 className="h-4 w-4" />
                                <span>Overview</span>
                            </button>
                            <button
                                onClick={() => setSelectedChart('trends')}
                                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${selectedChart === 'trends'
                                        ? 'bg-blue-100 text-blue-700'
                                        : 'text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                <LineChartIcon className="h-4 w-4" />
                                <span>Trends</span>
                            </button>
                        </div>
                    </div>
                </div>
                <div className="card-content">
                    <ResponsiveContainer width="100%" height={400}>
                        {selectedChart === 'overview' ? (
                            <BarChart data={monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip content={<CustomTooltip />} />
                                <Bar dataKey="income" fill="#10B981" name="Income" />
                                <Bar dataKey="expenses" fill="#EF4444" name="Expenses" />
                                <Bar dataKey="savings" fill="#3B82F6" name="Savings" />
                            </BarChart>
                        ) : (
                            <AreaChart data={monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip content={<CustomTooltip />} />
                                <Area
                                    type="monotone"
                                    dataKey="income"
                                    stackId="1"
                                    stroke="#10B981"
                                    fill="#10B981"
                                    fillOpacity={0.6}
                                    name="Income"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="expenses"
                                    stackId="2"
                                    stroke="#EF4444"
                                    fill="#EF4444"
                                    fillOpacity={0.6}
                                    name="Expenses"
                                />
                            </AreaChart>
                        )}
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Category Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Expense Breakdown */}
                <div className="card">
                    <div className="card-header">
                        <h3 className="text-lg font-semibold">Expense Breakdown</h3>
                        <p className="text-sm text-gray-600">Current month spending by category</p>
                    </div>
                    <div className="card-content">
                        <div className="flex flex-col lg:flex-row items-center">
                            <div className="w-full lg:w-1/2">
                                <ResponsiveContainer width="100%" height={250}>
                                    <PieChart>
                                        <Pie
                                            data={categoryExpenses}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={100}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {categoryExpenses.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip formatter={(value) => [`$${value}`, 'Amount']} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="w-full lg:w-1/2 space-y-3">
                                {categoryExpenses.map((category) => (
                                    <div key={category.name} className="flex items-center justify-between">
                                        <div className="flex items-center space-x-3">
                                            <div
                                                className="w-4 h-4 rounded-full"
                                                style={{ backgroundColor: category.color }}
                                            ></div>
                                            <span className="text-sm font-medium">{category.name}</span>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-medium">${category.value}</div>
                                            <div className="text-xs text-gray-500">{category.percentage}%</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Income Sources */}
                <div className="card">
                    <div className="card-header">
                        <h3 className="text-lg font-semibold">Income Sources</h3>
                        <p className="text-sm text-gray-600">Current month income breakdown</p>
                    </div>
                    <div className="card-content">
                        <div className="space-y-4">
                            {incomeBreakdown.map((source) => (
                                <div key={source.source} className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium">{source.source}</span>
                                        <div className="text-right">
                                            <div className="text-sm font-medium">${source.amount.toLocaleString()}</div>
                                            <div className="text-xs text-gray-500">{source.percentage}%</div>
                                        </div>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className="h-2 rounded-full transition-all duration-300"
                                            style={{
                                                width: `${source.percentage}%`,
                                                backgroundColor: source.color
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Daily Spending Trend */}
            <div className="card">
                <div className="card-header">
                    <h3 className="text-lg font-semibold">Daily Spending Trend</h3>
                    <p className="text-sm text-gray-600">Last 7 days spending pattern</p>
                </div>
                <div className="card-content">
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={dailySpending}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip formatter={(value) => [`$${value}`, 'Amount']} />
                            <Line
                                type="monotone"
                                dataKey="amount"
                                stroke="#3B82F6"
                                strokeWidth={3}
                                dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                                activeDot={{ r: 6 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Financial Insights */}
            <div className="card">
                <div className="card-header">
                    <h3 className="text-lg font-semibold">Financial Insights</h3>
                </div>
                <div className="card-content">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="p-4 bg-green-50 rounded-lg">
                            <h4 className="font-medium text-green-900 mb-2">Great Savings Rate!</h4>
                            <p className="text-sm text-green-700">
                                Your {savingsRate}% savings rate is above the recommended 20%. Keep it up!
                            </p>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-lg">
                            <h4 className="font-medium text-blue-900 mb-2">Consistent Income</h4>
                            <p className="text-sm text-blue-700">
                                Your income has been steadily increasing over the past 6 months.
                            </p>
                        </div>
                        <div className="p-4 bg-yellow-50 rounded-lg">
                            <h4 className="font-medium text-yellow-900 mb-2">Bills Category</h4>
                            <p className="text-sm text-yellow-700">
                                Bills make up 37% of your expenses. Consider reviewing subscriptions.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;