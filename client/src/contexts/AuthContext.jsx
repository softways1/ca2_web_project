import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuthStatus();
    }, []);

    useEffect(() => {
        // Auto-logout when browser tab/window is closed
        const handleBeforeUnload = () => {
            if (isAdmin) {
                // Use fetch with keepalive for reliable logout on page unload
                // This ensures logout happens even if the page is closed abruptly
                fetch('http://localhost:3000/api/admin/logout', {
                    method: 'GET',
                    credentials: 'include',
                    keepalive: true
                }).catch(() => {
                    // Ignore errors during unload
                });
            }
        };

        window.addEventListener('beforeunload', handleBeforeUnload);

        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, [isAdmin]);

    const checkAuthStatus = async () => {
        try {
            const response = await authAPI.getStatus();
            setIsAdmin(response.data.isAdmin);
        } catch (error) {
            console.error('Auth check failed:', error);
            setIsAdmin(false);
        } finally {
            setLoading(false);
        }
    };

    const login = async (username, password) => {
        try {
            const response = await authAPI.login(username, password);
            if (response.data.success) {
                setIsAdmin(true);
                return { success: true };
            }
            return { success: false, message: 'Login failed' };
        } catch (error) {
            return { success: false, message: error.response?.data?.message || 'Login failed' };
        }
    };

    const logout = async () => {
        try {
            await authAPI.logout();
            setIsAdmin(false);
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    return (
        <AuthContext.Provider value={{ isAdmin, loading, login, logout, checkAuthStatus }}>
            {children}
        </AuthContext.Provider>
    );
};




