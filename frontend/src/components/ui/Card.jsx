import PropTypes from 'prop-types';

const Card = ({ children, className = '', ...props }) => {
    return (
        <div
            className={`rounded-lg border border-gray-200 bg-white text-gray-950 shadow-sm ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};

const CardHeader = ({ children, className = '', ...props }) => {
    return (
        <div
            className={`flex flex-col space-y-1.5 p-6 ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};

const CardContent = ({ children, className = '', ...props }) => {
    return (
        <div
            className={`p-6 pt-0 ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};

const CardFooter = ({ children, className = '', ...props }) => {
    return (
        <div
            className={`flex items-center p-6 pt-0 ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};

Card.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string
};

CardHeader.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string
};

CardContent.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string
};

CardFooter.propTypes = {
    children: PropTypes.node.isRequired,
    className: PropTypes.string
};

Card.Header = CardHeader;
Card.Content = CardContent;
Card.Footer = CardFooter;

export default Card;
export { CardHeader, CardContent, CardFooter };