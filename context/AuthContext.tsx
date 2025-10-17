import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { User } from '../types';

interface IAuthContext {
    isAuthenticated: boolean;
    user: User | null;
    isFirstLogin: boolean;
    login: (username: string) => Promise<boolean>;
    logout: () => void;
}

const AuthContext = createContext<IAuthContext | undefined>(undefined);

const FAKE_USER: User = { name: 'Roberto' };

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isFirstLogin, setIsFirstLogin] = useState(false);

    useEffect(() => {
        // Check for persisted session on initial load
        const storedUser = localStorage.getItem('sige-user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = async (username: string): Promise<boolean> => {
        return new Promise(resolve => {
            setTimeout(() => { // Simulate network delay
                if (username.toLowerCase() === 'roberto') {
                    const firstLogin = !localStorage.getItem('sige-has-logged-in');
                    
                    setUser(FAKE_USER);
                    localStorage.setItem('sige-user', JSON.stringify(FAKE_USER));
                    
                    if (firstLogin) {
                        setIsFirstLogin(true);
                        localStorage.setItem('sige-has-logged-in', 'true');
                    }
                    resolve(true);
                } else {
                    resolve(false);
                }
            }, 500);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('sige-user');
        // Note: 'sige-has-logged-in' is kept to prevent the tour from re-appearing
    };

    const value = {
        isAuthenticated: !!user,
        user,
        isFirstLogin,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
