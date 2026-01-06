import { useState, useEffect } from 'react';
import { DollarSign, Tag, Calendar } from 'lucide-react';
import { Button, Input, Select, Modal } from '../ui';
import toast from 'react-hot-toast';
import PropTypes from 'prop-types';

const BudgetForm = ({
    isOpen,
    onClose,
    onSubmit,
    budget = null,
    isLoading = false
}) => {
    const [formData, setFormData] = useState({
        category: '',
        budgetAmount: '',
        month: new Date().toISOString().slice(0, 7) // YYYY-MM format
    });

    const [errors, setErrors] = useState({});

    const categoryOptions = [
        { value: 'Food', label: 'Food' },
        { value: 'Bills', label: 'Bills' },
        { value: 'Travel', label: 'Travel' },
        { value: 'Entertainment', label: 'Entertainment' },
        { value: 'Shopping', label: 'Shopping' },
        { value: 'Healthcare', label: 'Healthcare' },
        { value: 'Education', label: 'Education' },
        { value: 'Other', label: 'Other' }
    ];

    useEffect(() => {
        if (budget) {
            setFormData({
                category: budget.category,
                budgetAmount: budget.budgetAmount.toString(),
                month: budget.month
            });
        } else {
            setFormData({
                category: '',
                budgetAmount: '',
                month: new Date().toISOString().slice(0, 7)
            });
        }
        setErrors({});
    }, [budget, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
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

        if (!formData.category) {
            newErrors.category = 'Category is required';
        }

        if (!formData.budgetAmount || parseFloat(formData.budgetAmount) <= 0) {
            newErrors.budgetAmount = 'Budget amount must be greater than 0';
        }

        if (!formData.month) {
            newErrors.month = 'Month is required';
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

        const budgetData = {
            ...formData,
            budgetAmount: parseFloat(formData.budgetAmount),
            id: budget?.id,
            spentAmount: budget?.spentAmount || 0,
            color: budget?.color || getRandomColor()
        };

        try {
            await onSubmit(budgetData);
            toast.success(budget ? 'Budget updated successfully' : 'Budget created successfully');
            onClose();
        } catch (error) {
            toast.error('Failed to save budget');
        }
    };

    const getRandomColor = () => {
        const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8'];
        return colors[Math.floor(Math.random() * colors.length)];
    };

    const handleClose = () => {
        setFormData({
            category: '',
            budgetAmount: '',
            month: new Date().toISOString().slice(0, 7)
        });
        setErrors({});
        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleClose}
            title={budget ? 'Edit Budget' : 'Create New Budget'}
            size="md"
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Category */}
                <Select
                    label="Category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    options={categoryOptions}
                    placeholder="Select a category"
                    error={errors.category}
                />

                {/* Budget Amount */}
                <Input
                    label="Budget Amount"
                    name="budgetAmount"
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.budgetAmount}
                    onChange={handleChange}
                    placeholder="0.00"
                    leftIcon={<DollarSign className="h-4 w-4 text-gray-400" />}
                    error={errors.budgetAmount}
                    helperText="Set your spending limit for this category"
                />

                {/* Month */}
                <Input
                    label="Month"
                    name="month"
                    type="month"
                    value={formData.month}
                    onChange={handleChange}
                    leftIcon={<Calendar className="h-4 w-4 text-gray-400" />}
                    error={errors.month}
                    helperText="Select the month for this budget"
                />

                {/* Budget Tips */}
                <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="text-sm font-medium text-blue-900 mb-2">Budget Tips</h4>
                    <ul className="text-xs text-blue-700 space-y-1">
                        <li>• Base your budget on previous months' spending</li>
                        <li>• Add 10-15% buffer for unexpected expenses</li>
                        <li>• Review and adjust monthly based on your needs</li>
                    </ul>
                </div>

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
                        {budget ? 'Update Budget' : 'Create Budget'}
                    </Button>
                </div>
            </form>
        </Modal>
    );
};

BudgetForm.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onSubmit: PropTypes.func.isRequired,
    budget: PropTypes.object,
    isLoading: PropTypes.bool
};

export default BudgetForm;