import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Package, MessageSquare, ShieldCheck, Flag, LogOut } from 'lucide-react';

const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/users', icon: Users, label: 'Users' },
    { path: '/products', icon: Package, label: 'Products' },
    { path: '/posts', icon: MessageSquare, label: 'Community' },
    { path: '/verifications', icon: ShieldCheck, label: 'Verifications' },
    { path: '/reports', icon: Flag, label: 'Reports' },
];

export default function Layout() {
    const location = useLocation();

    return (
        <div style={{ display: 'flex' }}>
            <aside className="sidebar">
                <div className="sidebar-logo">
                    <h1>Re;Tem</h1>
                    <span>Admin</span>
                </div>
                <nav className="sidebar-nav">
                    {navItems.map(item => {
                        const Icon = item.icon;
                        const isActive = item.path === '/'
                            ? location.pathname === '/'
                            : location.pathname.startsWith(item.path);
                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={isActive ? 'active' : ''}
                            >
                                <Icon size={18} />
                                {item.label}
                            </NavLink>
                        );
                    })}
                </nav>
                <div style={{ padding: '12px 10px', borderTop: '1px solid var(--border)' }}>
                    <button className="sidebar-nav" style={{ width: '100%' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderRadius: 10, color: 'var(--text-muted)', fontSize: 14 }}>
                            <LogOut size={18} />
                            Sign Out
                        </div>
                    </button>
                </div>
            </aside>
            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
}
