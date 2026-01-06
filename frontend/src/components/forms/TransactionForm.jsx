import { useState, useEffect } from 'react';
import { DollarSign, Calendar, FileText, Tag } from 'lucide-react';
import { Button, Input, Select, Modal } from '../ui';
import toast from 'react-hot-toast';
import PropTypes from 'prop-types';

const TransactionForm = ({
    isOpen,
    onClose,
    onSubmit,
    transaction = null,
    isLoading = false
}) => {
    const [formData, setFormData] = useState({
        type: 'EXPENSE',
        amount: '',
        category: '',
        description: '',
        date: new Date().toISOString().split('T')[0]
    });

    const [errors, setErrors] = useState({});

    const categories = {
        INCOME: [
            { value: 'Salary', label: 'Salary' },
            { value: 'Freelance', label: 'Freelance' },
            { value: 'Investment', label: 'Investment' },
            { value: 'Business', label: 'Business' },
            { value: 'Other', label: 'Other' }
        ],
        EXPENSE: [
            { value: 'Food', label: 'Food' },
            { value: 'Bills', label: 'Bills' },
            { value: 'Travel', label: 'Travel' },
            { value: 'Entertainment', label: 'Entertainment' },
            { value: 'Shopping', label: 'Shopping' },
            { value: 'Healthcare', label: 'Healthcare' },
            { value: 'Education', label: 'Education' },
            { value: 'Other', label: 'Other' }
        ]
    };

    const typeOptions = [
        { value: 'INCOME', label: 'Income' },
        { value: 'EXPENSE', label: 'Expense' }
    ];

    useEffect(() => {
        if (transaction) {
            setFormData({
                type: transaction.type,
                amount: transaction.amount.toString(),
                category: transaction.category,
                description: transaction.description,
                date: transaction.date
            });
        } else {
            setFormData({
                type: 'EXPENSE',
                amount: '',
                category: '',
                description: '',
                date: new Date().toISOString().split('T')[0]
            });
        }
        setErrors({});
    }, [transaction, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
            // Reset category when type changes
            ...(name === 'type' && { category: '' })
        }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.amount || parseFloat(formData.amount) <= 0) {
            newErrors.amount = 'Amount must be greater than 0';
        }

        if (!formData.category) {
            newErrors.category = 'Category is required';
        }

        if (!formData.description.trim()) {
            newErrors.description = 'Description is required';
        }

        if (!formData.date) {
            newErrors.date = 'Date is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            toast.error('Please fix the errors below');
            return;
        }

        const transactionData = {
            ...formData,
            amount: parseFloat(formData.amount),
            id: transaction?.id
        };

        try {
            await onSubmit(transactionData);
            toast.success(transaction ? 'Transaction updated successfully' : 'Transaction added successfully');
            onClose();
        } catch (error) {
            toast.error('Failed to save transaction');
        }
    };

    const handleClose = () => {
        setFormData({
            type: 'EXPENSE',
            amount: '',
            category: '',
            description: '',
            date: new Date().toISOString().split('T')[0]
        });
        setErrors({});
        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleClose}
            title={transaction ? 'Edit Transaction' : 'Add New Transaction'}
            size="md"
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Transaction Type */}
                <Select
                    label="Transaction Type"
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    options={typeOptions}
                    error={errors.type}
                />

                {/* Amount */}
                <Input
                    label="Amount"
                    name="amount"
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.amount}
                    onChange={handleChange}
                    placeholder="0.00"
                    leftIcon={<DollarSign className="h-4 w-4 text-gray-400" />}
                    error={errors.amount}
                />

                {/* Category */}
                <Select
                    label="Category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    options={categories[formData.type]}
                    placeholder="Select a category"
                    error={errors.category}
                />

                {/* Description */}
                <Input
                    label="Description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter transaction description"
                    leftIcon={<FileText className="h-4 w-4 text-gray-400" />}
                    error={errors.description}
                />

                {/* Date */}
                <Input
                    label="Date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    leftIcon={<Calendar className="h-4 w-4 text-gray-400" />}
                    error={errors.date}
                />

                {/* Form Actions */}
                <div className="flex space-x-3 pt-4">
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={handleClose}
                        className="flex-1"
                        disabled={isLoading}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        variant="primary"
                        loading={isLoading}
                        className="flex-1"
                    >
                        {transaction ? 'Update Transaction' : 'Add Transaction'}
                    </Button>
                </div>
            </form>
        </Modal>
    );
};

TransactionForm.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onSubmit: PropTypes.func.isRequired,
    transaction: PropTypes.object,
    isLoading: PropTypes.bool
};

export default TransactionForm;