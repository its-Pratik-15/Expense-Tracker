import { createContext, useContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Mock authentication - replace with actual API calls
    useEffect(() => {
        const checkAuth = async () => {
            try {
                // TODO: Replace with actual token validation
                const token = localStorage.getItem('accessToken');
                if (token) {
                    // Mock user data - replace with actual API call
                    setUser({
                        id: 1,
                        name: 'John Doe',
                        email: 'john@example.com'
                    });
                    setIsAuthenticated(true);
                }
            } catch (error) {
                console.error('Auth check failed:', error);
                localStorage.removeItem('accessToken');
                localStorage.removeItem('refreshToken');
            } finally {
                setIsLoading(false);
            }
        };

        checkAuth();
    }, []);

    const login = async (email, password) => {
        try {
            setIsLoading(true);

            // TODO: Replace with actual API call
            await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call

            // Mock successful login
            const mockTokens = {
                accessToken: 'mock-access-token',
                refreshToken: 'mock-refresh-token'
            };

            const mockUser = {
                id: 1,
                name: 'John Doe',
                email: email
            };

            localStorage.setItem('accessToken', mockTokens.accessToken);
            localStorage.setItem('refreshToken', mockTokens.refreshToken);

            setUser(mockUser);
            setIsAuthenticated(true);

            return { success: true };
        } catch (error) {
            console.error('Login failed:', error);
            return { success: false, error: 'Invalid credentials' };
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (name, email, password) => {
        try {
            setIsLoading(true);

            // TODO: Replace with actual API call
            await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call

            // Mock successful registration
            return { success: true };
        } catch (error) {
            console.error('Registration failed:', error);
            return { success: false, error: 'Registration failed' };
        } finally {
            setIsLoading(false);
        }
    };

    const logout = async () => {
        try {
            // TODO: Replace with actual API call to invalidate tokens
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');

            setUser(null);
            setIsAuthenticated(false);
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    const value = {
        user,
        isAuthenticated,
        isLoading,
        login,
        register,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

AuthProvider.propTypes = {
    children: PropTypes.node.isRequired
};