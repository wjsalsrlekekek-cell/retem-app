import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Bell, Search, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import * as storage from '../../lib/storage';

interface HeaderProps {
    title?: string;
    showBack?: boolean;
    showSearch?: boolean;
    showNotification?: boolean;
    onSearch?: (query: string) => void;
}

export default function Header({ title, showBack, showSearch, showNotification = true, onSearch }: HeaderProps) {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuth();
    const unreadCount = user ? storage.getUnreadNotificationCount(user.id) : 0;

    const hiddenPaths = ['/language-select', '/signup', '/login', '/verification', '/onboarding'];
    if (hiddenPaths.some(p => location.pathname.startsWith(p))) return null;

    return (
        <header style={{
            position: 'sticky',
            top: 0,
            zIndex: 50,
            background: 'rgba(255,255,255,0.92)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(241,245,249,0.8)',
            padding: '10px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
        }}>
            {showBack && (
                <button onClick={() => navigate(-1)} style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    padding: 6, borderRadius: 10, display: 'flex',
                    transition: 'background 0.15s',
                }}
                    onMouseDown={e => (e.currentTarget.style.background = '#f1f5f9')}
                    onMouseUp={e => (e.currentTarget.style.background = 'none')}
                >
                    <ArrowLeft size={22} color="#334155" strokeWidth={2.2} />
                </button>
            )}

            {title ? (
                <h1 style={{ flex: 1, fontSize: 17, fontWeight: 700, color: '#0f172a', letterSpacing: '-0.02em' }}>{title}</h1>
            ) : (
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{
                        fontSize: 19, fontWeight: 800, color: '#10b981',
                        letterSpacing: '-0.03em',
                    }}>Re;Tem</span>
                    {showSearch && (
                        <div style={{ flex: 1, position: 'relative', marginLeft: 6 }}>
                            <Search size={15} color="#94a3b8" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
                            <input
                                type="text"
                                placeholder="Search..."
                                onChange={e => onSearch?.(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '7px 10px 7px 32px',
                                    borderRadius: 12,
                                    border: '1px solid #e2e8f0',
                                    background: '#f8fafc',
                                    fontSize: 13,
                                    outline: 'none',
                                    color: '#334155',
                                    transition: 'border-color 0.2s',
                                }}
                                onFocus={e => (e.currentTarget.style.borderColor = '#10b981')}
                                onBlur={e => (e.currentTarget.style.borderColor = '#e2e8f0')}
                            />
                        </div>
                    )}
                </div>
            )}

            {showNotification && (
                <button
                    onClick={() => navigate('/notifications')}
                    style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        padding: 6, position: 'relative', borderRadius: 10, display: 'flex',
                        transition: 'background 0.15s',
                    }}
                    onMouseDown={e => (e.currentTarget.style.background = '#f1f5f9')}
                    onMouseUp={e => (e.currentTarget.style.background = 'none')}
                >
                    <Bell size={21} color="#334155" strokeWidth={2} />
                    {unreadCount > 0 && (
                        <span style={{
                            position: 'absolute',
                            top: 2,
                            right: 1,
                            background: '#ef4444',
                            color: 'white',
                            borderRadius: '50%',
                            width: 16,
                            height: 16,
                            fontSize: 9,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            border: '2px solid white',
                        }}>
                            {unreadCount > 9 ? '9+' : unreadCount}
                        </span>
                    )}
                </button>
            )}
        </header>
    );
}
