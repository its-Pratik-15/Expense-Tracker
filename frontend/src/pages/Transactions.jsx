import { useState } from 'react';
import {
    Plus,
    Search,
    Filter,
    Edit,
    Trash2,
    ArrowUpRight,
    ArrowDownRight,
    Calendar,
    DollarSign
} from 'lucide-react';
import toast from 'react-hot-toast';

const Transactions = () => {
    const [transactions, setTransactions] = useState([
        {
            id: 1,
            type: 'EXPENSE',
            amount: 45.50,
            category: 'Food',
            description: 'Lunch at restaurant',
            date: '2024-01-15',
            createdAt: '2024-01-15T12:30:00Z'
        },
        {
            id: 2,
            type: 'INCOME',
            amount: 2500.00,
            category: 'Salary',
            description: 'Monthly salary',
            date: '2024-01-15',
            createdAt: '2024-01-15T09:00:00Z'
        },
        {
            id: 3,
            type: 'EXPENSE',
            amount: 120.00,
            category: 'Bills',
            description: 'Electricity bill',
            date: '2024-01-14',
            createdAt: '2024-01-14T16:45:00Z'
        },
        {
            id: 4,
            type: 'EXPENSE',
            amount: 85.30,
            category: 'Travel',
            description: 'Gas station',
            date: '2024-01-14',
            createdAt: '2024-01-14T14:20:00Z'
        },
        {
            id: 5,
            type: 'INCOME',
            amount: 500.00,
            category: 'Freelance',
            description: 'Web design project',
            date: '2024-01-13',
            createdAt: '2024-01-13T18:30:00Z'
        }
    ]);

    const [filters, setFilters] = useState({
        search: '',
        type: 'ALL',
        category: 'ALL',
        dateFrom: '',
        dateTo: ''
    });

    const [showAddModal, setShowAddModal] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState(null);

    const categories = {
        INCOME: ['Salary', 'Freelance', 'Investment', 'Business', 'Other'],
        EXPENSE: ['Food', 'Bills', 'Travel', 'Entertainment', 'Shopping', 'Healthcare', 'Education', 'Other']
    };

    const filteredTransactions = transactions.filter(transaction => {
        const matchesSearch = transaction.description.toLowerCase().includes(filters.search.toLowerCase()) ||
            transaction.category.toLowerCase().includes(filters.search.toLowerCase());
        const matchesType = filters.type === 'ALL' || transaction.type === filters.type;
        const matchesCategory = filters.category === 'ALL' || transaction.category === filters.category;

        return matchesSearch && matchesType && matchesCategory;
    });

    const handleDeleteTransaction = (id) => {
        if (window.confirm('Are you sure you want to delete this transaction?')) {
            setTransactions(prev => prev.filter(t => t.id !== id));
            toast.success('Transaction deleted successfully');
        }
    };

    const handleEditTransaction = (transaction) => {
        setEditingTransaction(transaction);
        setShowAddModal(true);
    };

    const totalIncome = transactions
        .filter(t => t.type === 'INCOME')
        .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
        .filter(t => t.type === 'EXPENSE')
        .reduce((sum, t) => sum + t.amount, 0);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Transactions</h1>
                    <p className="text-gray-600 mt-1">Manage your income and expense transactions</p>
                </div>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="btn-primary flex items-center space-x-2"
                >
                    <Plus className="h-4 w-4" />
                    <span>Add Transaction</span>
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Total Income</p>
                            <p className="text-2xl font-bold text-green-600">${totalIncome.toLocaleString()}</p>
                        </div>
                        <div className="p-3 bg-green-100 rounded-full">
                            <ArrowUpRight className="h-6 w-6 text-green-600" />
                        </div>
                    </div>
                </div>

                <div className="card p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Total Expenses</p>
                            <p className="text-2xl font-bold text-red-600">${totalExpenses.toLocaleString()}</p>
                        </div>
                        <div className="p-3 bg-red-100 rounded-full">
                            <ArrowDownRight className="h-6 w-6 text-red-600" />
                        </div>
                    </div>
                </div>

                <div className="card p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Net Balance</p>
                            <p className={`text-2xl font-bold ${totalIncome - totalExpenses >= 0 ? 'text-green-600' : 'text-red-600'
                                }`}>
                                ${(totalIncome - totalExpenses).toLocaleString()}
                            </p>
                        </div>
                        <div className="p-3 bg-blue-100 rounded-full">
                            <DollarSign className="h-6 w-6 text-blue-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="card">
                <div className="card-content">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search transactions..."
                                value={filters.search}
                                onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                                className="input pl-10"
                            />
                        </div>

                        {/* Type Filter */}
                        <select
                            value={filters.type}
                            onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
                            className="input"
                        >
                            <option value="ALL">All Types</option>
                            <option value="INCOME">Income</option>
                            <option value="EXPENSE">Expense</option>
                        </select>

                        {/* Category Filter */}
                        <select
                            value={filters.category}
                            onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
                            className="input"
                        >
                            <option value="ALL">All Categories</option>
                            {[...categories.INCOME, ...categories.EXPENSE].map(category => (
                                <option key={category} value={category}>{category}</option>
                            ))}
                        </select>

                        {/* Clear Filters */}
                        <button
                            onClick={() => setFilters({ search: '', type: 'ALL', category: 'ALL', dateFrom: '', dateTo: '' })}
                            className="btn-secondary flex items-center justify-center space-x-2"
                        >
                            <Filter className="h-4 w-4" />
                            <span>Clear Filters</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Transactions List */}
            <div className="card">
                <div className="card-header">
                    <h3 className="text-lg font-semibold">Recent Transactions</h3>
                    <p className="text-sm text-gray-600">
                        Showing {filteredTransactions.length} of {transactions.length} transactions
                    </p>
                </div>
                <div className="card-content">
                    {filteredTransactions.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                <DollarSign className="h-12 w-12 text-gray-400" />
                            </div>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No transactions found</h3>
                            <p className="text-gray-600 mb-4">
                                {filters.search || filters.type !== 'ALL' || filters.category !== 'ALL'
                                    ? 'Try adjusting your filters or search terms'
                                    : 'Start by adding your first transaction'
                                }
                            </p>
                            <button
                                onClick={() => setShowAddModal(true)}
                                className="btn-primary"
                            >
                                Add Transaction
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {filteredTransactions.map((transaction) => (
                                <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                    <div className="flex items-center space-x-4">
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
                                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                                                <span>{transaction.category}</span>
                                                <span>•</span>
                                                <div className="flex items-center space-x-1">
                                                    <Calendar className="h-3 w-3" />
                                                    <span>{transaction.date}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-4">
                                        <div className={`font-semibold text-lg ${transaction.type === 'INCOME' ? 'text-green-600' : 'text-red-600'
                                            }`}>
                                            {transaction.type === 'INCOME' ? '+' : '-'}${transaction.amount.toLocaleString()}
                                        </div>

                                        <div className="flex items-center space-x-2">
                                            <button
                                                onClick={() => handleEditTransaction(transaction)}
                                                className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                                            >
                                                <Edit className="h-4 w-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteTransaction(transaction.id)}
                                                className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Add/Edit Transaction Modal Placeholder */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md">
                        <h3 className="text-lg font-semibold mb-4">
                            {editingTransaction ? 'Edit Transaction' : 'Add New Transaction'}
                        </h3>
                        <p className="text-gray-600 mb-4">Transaction form will be implemented here.</p>
                        <div className="flex space-x-3">
                            <button
                                onClick={() => {
                                    setShowAddModal(false);
                                    setEditingTransaction(null);
                                }}
                                className="btn-secondary flex-1"
                            >
                                Cancel
                            </button>
                            <button className="btn-primary flex-1">
                                {editingTransaction ? 'Update' : 'Add'} Transaction
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Transactions;