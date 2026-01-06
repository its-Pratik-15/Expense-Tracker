import { useState } from 'react';
import {
    PiggyBank,
    TrendingUp,
    AlertTriangle,
    CheckCircle,
    Edit,
    Plus,
    Target,
    Calendar
} from 'lucide-react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const Budget = () => {
    const [budgets, setBudgets] = useState([
        {
            id: 1,
            category: 'Food',
            budgetAmount: 500,
            spentAmount: 320,
            month: '2024-01',
            color: '#FF6B6B'
        },
        {
            id: 2,
            category: 'Bills',
            budgetAmount: 800,
            spentAmount: 750,
            month: '2024-01',
            color: '#4ECDC4'
        },
        {
            id: 3,
            category: 'Travel',
            budgetAmount: 300,
            spentAmount: 450,
            month: '2024-01',
            color: '#45B7D1'
        },
        {
            id: 4,
            category: 'Entertainment',
            budgetAmount: 200,
            spentAmount: 85,
            month: '2024-01',
            color: '#96CEB4'
        },
        {
            id: 5,
            category: 'Shopping',
            budgetAmount: 400,
            spentAmount: 280,
            month: '2024-01',
            color: '#FFEAA7'
        }
    ]);

    const [showAddModal, setShowAddModal] = useState(false);
    const [editingBudget, setEditingBudget] = useState(null);

    const totalBudget = budgets.reduce((sum, budget) => sum + budget.budgetAmount, 0);
    const totalSpent = budgets.reduce((sum, budget) => sum + budget.spentAmount, 0);
    const totalRemaining = totalBudget - totalSpent;
    const overallProgress = (totalSpent / totalBudget) * 100;

    const getBudgetStatus = (budget) => {
        const percentage = (budget.spentAmount / budget.budgetAmount) * 100;
        if (percentage >= 100) return 'exceeded';
        if (percentage >= 80) return 'warning';
        return 'good';
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'exceeded': return 'text-red-600';
            case 'warning': return 'text-yellow-600';
            default: return 'text-green-600';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'exceeded': return <AlertTriangle className="h-5 w-5" />;
            case 'warning': return <AlertTriangle className="h-5 w-5" />;
            default: return <CheckCircle className="h-5 w-5" />;
        }
    };

    const handleEditBudget = (budget) => {
        setEditingBudget(budget);
        setShowAddModal(true);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Budget Management</h1>
                    <p className="text-gray-600 mt-1">Set and track your monthly spending limits</p>
                </div>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="btn-primary flex items-center space-x-2"
                >
                    <Plus className="h-4 w-4" />
                    <span>Add Budget</span>
                </button>
            </div>

            {/* Overall Budget Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1">
                    <div className="card p-6 text-center">
                        <h3 className="text-lg font-semibold mb-4">Overall Progress</h3>
                        <div className="w-32 h-32 mx-auto mb-4">
                            <CircularProgressbar
                                value={overallProgress}
                                text={`${overallProgress.toFixed(1)}%`}
                                styles={buildStyles({
                                    textSize: '16px',
                                    pathColor: overallProgress > 100 ? '#EF4444' : overallProgress > 80 ? '#F59E0B' : '#10B981',
                                    textColor: '#374151',
                                    trailColor: '#F3F4F6',
                                })}
                            />
                        </div>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Budget:</span>
                                <span className="font-medium">${totalBudget.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Spent:</span>
                                <span className="font-medium">${totalSpent.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Remaining:</span>
                                <span className={`font-medium ${totalRemaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    ${Math.abs(totalRemaining).toLocaleString()}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="card p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Total Budget</p>
                                <p className="text-2xl font-bold text-blue-600">${totalBudget.toLocaleString()}</p>
                            </div>
                            <div className="p-3 bg-blue-100 rounded-full">
                                <Target className="h-6 w-6 text-blue-600" />
                            </div>
                        </div>
                    </div>

                    <div className="card p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Total Spent</p>
                                <p className="text-2xl font-bold text-red-600">${totalSpent.toLocaleString()}</p>
                            </div>
                            <div className="p-3 bg-red-100 rounded-full">
                                <TrendingUp className="h-6 w-6 text-red-600" />
                            </div>
                        </div>
                    </div>

                    <div className="card p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Remaining</p>
                                <p className={`text-2xl font-bold ${totalRemaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                    ${Math.abs(totalRemaining).toLocaleString()}
                                </p>
                            </div>
                            <div className={`p-3 rounded-full ${totalRemaining >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
                                <PiggyBank className={`h-6 w-6 ${totalRemaining >= 0 ? 'text-green-600' : 'text-red-600'}`} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Budget Categories */}
            <div className="card">
                <div className="card-header">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-lg font-semibold">Category Budgets</h3>
                            <p className="text-sm text-gray-600">January 2024 budget breakdown</p>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <Calendar className="h-4 w-4" />
                            <span>Current Month</span>
                        </div>
                    </div>
                </div>
                <div className="card-content">
                    <div className="space-y-4">
                        {budgets.map((budget) => {
                            const percentage = (budget.spentAmount / budget.budgetAmount) * 100;
                            const status = getBudgetStatus(budget);
                            const remaining = budget.budgetAmount - budget.spentAmount;

                            return (
                                <div key={budget.id} className="p-4 bg-gray-50 rounded-lg">
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center space-x-3">
                                            <div
                                                className="w-4 h-4 rounded-full"
                                                style={{ backgroundColor: budget.color }}
                                            ></div>
                                            <h4 className="font-medium text-gray-900">{budget.category}</h4>
                                            <div className={`flex items-center space-x-1 ${getStatusColor(status)}`}>
                                                {getStatusIcon(status)}
                                                <span className="text-sm font-medium">
                                                    {status === 'exceeded' ? 'Over Budget' :
                                                        status === 'warning' ? 'Near Limit' : 'On Track'}
                                                </span>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleEditBudget(budget)}
                                            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                                        >
                                            <Edit className="h-4 w-4" />
                                        </button>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">
                                                ${budget.spentAmount.toLocaleString()} of ${budget.budgetAmount.toLocaleString()}
                                            </span>
                                            <span className={`font-medium ${getStatusColor(status)}`}>
                                                {percentage.toFixed(1)}%
                                            </span>
                                        </div>

                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div
                                                className={`h-2 rounded-full transition-all duration-300 ${percentage >= 100 ? 'bg-red-500' :
                                                        percentage >= 80 ? 'bg-yellow-500' : 'bg-green-500'
                                                    }`}
                                                style={{ width: `${Math.min(percentage, 100)}%` }}
                                            ></div>
                                        </div>

                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">
                                                Remaining:
                                                <span className={`ml-1 font-medium ${remaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                    ${Math.abs(remaining).toLocaleString()}
                                                </span>
                                            </span>
                                            {percentage >= 80 && (
                                                <span className={`text-xs px-2 py-1 rounded-full ${percentage >= 100 ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                                                    }`}>
                                                    {percentage >= 100 ? `$${(budget.spentAmount - budget.budgetAmount).toLocaleString()} over` :
                                                        `$${(budget.budgetAmount - budget.spentAmount).toLocaleString()} left`}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Budget Tips */}
            <div className="card">
                <div className="card-header">
                    <h3 className="text-lg font-semibold">Budget Tips</h3>
                </div>
                <div className="card-content">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-blue-50 rounded-lg">
                            <h4 className="font-medium text-blue-900 mb-2">Set Realistic Goals</h4>
                            <p className="text-sm text-blue-700">
                                Base your budget on your actual spending patterns from previous months.
                            </p>
                        </div>
                        <div className="p-4 bg-green-50 rounded-lg">
                            <h4 className="font-medium text-green-900 mb-2">Track Regularly</h4>
                            <p className="text-sm text-green-700">
                                Check your budget progress weekly to stay on track and make adjustments.
                            </p>
                        </div>
                        <div className="p-4 bg-yellow-50 rounded-lg">
                            <h4 className="font-medium text-yellow-900 mb-2">Emergency Buffer</h4>
                            <p className="text-sm text-yellow-700">
                                Keep 10-15% buffer in each category for unexpected expenses.
                            </p>
                        </div>
                        <div className="p-4 bg-purple-50 rounded-lg">
                            <h4 className="font-medium text-purple-900 mb-2">Review Monthly</h4>
                            <p className="text-sm text-purple-700">
                                Adjust your budgets based on changing needs and spending patterns.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add/Edit Budget Modal Placeholder */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md">
                        <h3 className="text-lg font-semibold mb-4">
                            {editingBudget ? 'Edit Budget' : 'Add New Budget'}
                        </h3>
                        <p className="text-gray-600 mb-4">Budget form will be implemented here.</p>
                        <div className="flex space-x-3">
                            <button
                                onClick={() => {
                                    setShowAddModal(false);
                                    setEditingBudget(null);
                                }}
                                className="btn-secondary flex-1"
                            >
                                Cancel
                            </button>
                            <button className="btn-primary flex-1">
                                {editingBudget ? 'Update' : 'Add'} Budget
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Budget;