import { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';
import PropTypes from 'prop-types';

const Select = forwardRef(({
    label,
    error,
    helperText,
    options = [],
    placeholder = 'Select an option',
    className = '',
    ...props
}, ref) => {
    const selectClasses = `
    flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm 
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 
    focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50
    appearance-none pr-10 ${error ? 'border-red-500 focus-visible:ring-red-500' : ''} ${className}
  `;

    return (
        <div className="space-y-1">
            {label && (
                <label className="block text-sm font-medium text-gray-700">
                    {label}
                </label>
            )}
            <div className="relative">
                <select
                    ref={ref}
                    className={selectClasses}
                    {...props}
                >
                    {placeholder && (
                        <option value="" disabled>
                            {placeholder}
                        </option>
                    )}
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                </div>
            </div>
            {error && (
                <p className="text-sm text-red-600">{error}</p>
            )}
            {helperText && !error && (
                <p className="text-sm text-gray-500">{helperText}</p>
            )}
        </div>
    );
});

Select.displayName = 'Select';

Select.propTypes = {
    label: PropTypes.string,
    error: PropTypes.string,
    helperText: PropTypes.string,
    options: PropTypes.arrayOf(
        PropTypes.shape({
            value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
            label: PropTypes.string.isRequired
        })
    ),
    placeholder: PropTypes.string,
    className: PropTypes.string
};

export default Select;