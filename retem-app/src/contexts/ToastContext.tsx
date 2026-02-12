import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';

interface Toast {
    id: string;
    message: string;
    type: 'success' | 'error' | 'language';
    subtitle?: string;
}

interface ToastContextType {
    toasts: Toast[];
    showToast: (message: string, type?: 'success' | 'error' | 'language', subtitle?: string) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const showToast = useCallback((message: string, type: 'success' | 'error' | 'language' = 'success', subtitle?: string) => {
        const id = Date.now().toString();
        setToasts(prev => [...prev, { id, message, type, subtitle }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, type === 'language' ? 4000 : 3000);
    }, []);

    return (
        <ToastContext.Provider value={{ toasts, showToast }}>
            {children}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 9999,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                pointerEvents: 'none',
                padding: '16px',
            }}>
                {toasts.map(toast => (
                    toast.type === 'language' ? (
                        <div
                            key={toast.id}
                            style={{
                                width: '100%',
                                maxWidth: 460,
                                padding: '16px 20px',
                                borderRadius: 16,
                                background: 'linear-gradient(135deg, #059669, #10b981)',
                                color: 'white',
                                fontSize: 15,
                                fontWeight: 600,
                                boxShadow: '0 8px 32px rgba(16, 185, 129, 0.4)',
                                animation: 'slideDown 0.4s ease-out',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 12,
                                pointerEvents: 'auto',
                            }}
                        >
                            <span style={{ fontSize: 28 }}>🌐</span>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>
                                    {toast.message}
                                </div>
                                <div style={{ fontSize: 12, opacity: 0.85, fontWeight: 400 }}>
                                    {toast.subtitle || ''}
                                </div>
                            </div>
                            <span style={{ fontSize: 20 }}>✓</span>
                        </div>
                    ) : (
                        <div
                            key={toast.id}
                            style={{
                                padding: '12px 24px',
                                borderRadius: 12,
                                background: toast.type === 'success'
                                    ? 'linear-gradient(135deg, #059669, #10b981)'
                                    : 'linear-gradient(135deg, #dc2626, #ef4444)',
                                color: 'white',
                                fontSize: 14,
                                fontWeight: 600,
                                boxShadow: toast.type === 'success'
                                    ? '0 4px 20px rgba(16, 185, 129, 0.3)'
                                    : '0 4px 20px rgba(239, 68, 68, 0.3)',
                                animation: 'slideDown 0.3s ease-out',
                                pointerEvents: 'auto',
                                maxWidth: 460,
                            }}
                        >
                            {toast.type === 'success' ? '✅' : '❌'} {toast.message}
                        </div>
                    )
                ))}
            </div>

            <style>{`
                @keyframes slideDown {
                    from { opacity: 0; transform: translateY(-20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error('useToast must be used within ToastProvider');
    return ctx;
}
