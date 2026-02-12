import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Users, PlusCircle, MessageCircle, User } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const navItems = [
    { path: '/home', icon: Home, label: 'nav.home' },
    { path: '/community', icon: Users, label: 'nav.community' },
    { path: '/add-product', icon: PlusCircle, label: 'nav.add', isCenter: true },
    { path: '/chat', icon: MessageCircle, label: 'nav.chat' },
    { path: '/profile', icon: User, label: 'nav.profile' },
];

export default function BottomNav() {
    const location = useLocation();
    const navigate = useNavigate();
    const { t } = useLanguage();

    const hiddenPaths = ['/language-select', '/signup', '/login', '/verification', '/onboarding'];
    if (hiddenPaths.some(p => location.pathname.startsWith(p))) return null;
    // Also hide in chat room
    if (/^\/chat\//.test(location.pathname)) return null;

    return (
        <nav style={{
            position: 'fixed',
            bottom: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            width: '100%',
            maxWidth: 430,
            background: 'rgba(255,255,255,0.92)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderTop: '1px solid rgba(226,232,240,0.6)',
            display: 'flex',
            justifyContent: 'space-around',
            alignItems: 'center',
            padding: '4px 0 6px',
            paddingBottom: 'max(6px, env(safe-area-inset-bottom))',
            zIndex: 100,
        }}>
            {navItems.map(item => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                    <button
                        key={item.path}
                        onClick={() => navigate(item.path)}
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: 2,
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: '4px 14px',
                            position: 'relative',
                            transition: 'transform 0.15s',
                        }}
                    >
                        {item.isCenter ? (
                            <div style={{
                                width: 44,
                                height: 44,
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, #10b981, #059669)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginTop: -16,
                                boxShadow: '0 4px 14px rgba(16, 185, 129, 0.4)',
                                transition: 'transform 0.15s, box-shadow 0.15s',
                            }}>
                                <Icon size={22} color="white" strokeWidth={2.2} />
                            </div>
                        ) : (
                            <Icon
                                size={21}
                                color={isActive ? '#10b981' : '#94a3b8'}
                                strokeWidth={isActive ? 2.3 : 1.8}
                                style={{ transition: 'color 0.2s' }}
                            />
                        )}
                        <span style={{
                            fontSize: 10,
                            fontWeight: isActive ? 700 : 400,
                            color: isActive ? '#10b981' : '#94a3b8',
                            letterSpacing: '-0.01em',
                            transition: 'color 0.2s',
                        }}>
                            {t(item.label)}
                        </span>
                        {isActive && !item.isCenter && (
                            <div style={{
                                position: 'absolute',
                                top: -1,
                                width: 4,
                                height: 4,
                                borderRadius: '50%',
                                background: '#10b981',
                            }} />
                        )}
                    </button>
                );
            })}
        </nav>
    );
}
