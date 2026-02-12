import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';
import * as storage from '../lib/storage';

interface AuthContextType {
    user: User | null;
    isLoggedIn: boolean;
    login: (email: string, password: string) => string | null;
    signup: (email: string, password: string, fullName: string) => string | null;
    logout: () => void;
    refreshUser: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const userId = storage.getCurrentUserId();
        if (userId) {
            const u = storage.getUserById(userId);
            if (u) setUser(u);
        }
    }, []);

    const refreshUser = () => {
        const userId = storage.getCurrentUserId();
        if (userId) {
            const u = storage.getUserById(userId);
            if (u) setUser(u);
        }
    };

    const login = (email: string, password: string): string | null => {
        const u = storage.getUserByEmail(email);
        if (!u) return 'error.login_failed';
        if (u.passwordHash !== password) return 'error.login_failed';
        storage.setAuthToken(storage.uuid());
        storage.setCurrentUserId(u.id);
        storage.updateUser(u.id, { lastLoginAt: new Date().toISOString() });
        setUser({ ...u, lastLoginAt: new Date().toISOString() });
        return null;
    };

    const signup = (email: string, password: string, fullName: string): string | null => {
        if (storage.getUserByEmail(email)) return 'error.email_exists';
        const lang = storage.getSelectedLanguage();
        const newUser: User = {
            id: storage.uuid(),
            email,
            passwordHash: password,
            fullName,
            profileImage: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(fullName)}`,
            language: lang as any,
            location: '',
            verified: false,
            verificationStatus: 'none',
            trustScore: 0,
            authProvider: 'email',
            isActive: true,
            lastLoginAt: new Date().toISOString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        storage.addUser(newUser);
        storage.setAuthToken(storage.uuid());
        storage.setCurrentUserId(newUser.id);
        setUser(newUser);
        return null;
    };

    const logout = () => {
        storage.removeAuthToken();
        storage.removeCurrentUserId();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, signup, logout, refreshUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
}
