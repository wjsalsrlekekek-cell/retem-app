import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronDown, ChevronUp, ShieldCheck, Truck, RefreshCcw, HelpCircle, Mail, MessageSquare, Info } from 'lucide-react';
import BottomNav from '../components/layout/BottomNav';
import { useLanguage } from '../contexts/LanguageContext';

interface FAQItem {
    icon: React.ElementType;
    question: string;
    answer: string;
}

export default function HelpPage() {
    const { t } = useLanguage();
    const navigate = useNavigate();
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs: FAQItem[] = [
        { icon: ShieldCheck, question: t('help.faq1_q'), answer: t('help.faq1_a') },
        { icon: Truck, question: t('help.faq2_q'), answer: t('help.faq2_a') },
        { icon: RefreshCcw, question: t('help.faq3_q'), answer: t('help.faq3_a') },
        { icon: ShieldCheck, question: t('help.faq4_q'), answer: t('help.faq4_a') },
        { icon: HelpCircle, question: t('help.faq5_q'), answer: t('help.faq5_a') },
        { icon: ShieldCheck, question: t('help.faq6_q'), answer: t('help.faq6_a') },
    ];

    return (
        <div className="app-container">
            <div className="page-content" style={{ padding: 0 }}>
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 16px 12px', borderBottom: '1px solid #f1f5f9' }}>
                    <button onClick={() => navigate('/profile')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                        <ArrowLeft size={22} color="#334155" />
                    </button>
                    <h1 style={{ fontSize: 18, fontWeight: 700 }}>{t('profile.help')}</h1>
                </div>

                <div style={{ padding: 16 }}>
                    {/* FAQ Section */}
                    <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginBottom: 12 }}>{t('help.faq_title')}</h3>
                    <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 20 }}>
                        {faqs.map((faq, i) => {
                            const Icon = faq.icon;
                            const isOpen = openIndex === i;
                            return (
                                <div key={i} style={{ borderBottom: i < faqs.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                                    <button
                                        onClick={() => setOpenIndex(isOpen ? null : i)}
                                        style={{
                                            width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                                            padding: '14px 16px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
                                        }}
                                    >
                                        <div style={{ width: 32, height: 32, borderRadius: 8, background: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                            <Icon size={16} color="#10b981" />
                                        </div>
                                        <span style={{ flex: 1, fontSize: 13, fontWeight: 600, color: '#334155' }}>{faq.question}</span>
                                        {isOpen ? <ChevronUp size={18} color="#94a3b8" /> : <ChevronDown size={18} color="#94a3b8" />}
                                    </button>
                                    {isOpen && (
                                        <div style={{
                                            padding: '0 16px 14px 58px',
                                            fontSize: 13, color: '#64748b', lineHeight: 1.6,
                                            animation: 'fadeIn 0.2s ease',
                                        }}>
                                            {faq.answer}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Contact */}
                    <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginBottom: 12 }}>{t('help.contact_title')}</h3>
                    <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 20 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px', borderBottom: '1px solid #f1f5f9' }}>
                            <div style={{ width: 36, height: 36, borderRadius: 10, background: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Mail size={18} color="#10b981" />
                            </div>
                            <div>
                                <p style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>{t('help.email')}</p>
                                <p style={{ fontSize: 12, color: '#64748b' }}>support@retem.app</p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px' }}>
                            <div style={{ width: 36, height: 36, borderRadius: 10, background: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <MessageSquare size={18} color="#10b981" />
                            </div>
                            <div>
                                <p style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>{t('help.kakao')}</p>
                                <p style={{ fontSize: 12, color: '#64748b' }}>@retem_support</p>
                            </div>
                        </div>
                    </div>

                    {/* App Info */}
                    <div className="card" style={{ padding: 20, textAlign: 'center', background: '#f8fafc' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 8 }}>
                            <Info size={16} color="#94a3b8" />
                            <span style={{ fontSize: 13, fontWeight: 600, color: '#94a3b8' }}>{t('help.app_info')}</span>
                        </div>
                        <p style={{ fontSize: 22, fontWeight: 800, color: '#10b981', marginBottom: 4 }}>Re;Tem</p>
                        <p style={{ fontSize: 12, color: '#94a3b8' }}>Version 1.0.0 (MVP)</p>
                        <p style={{ fontSize: 11, color: '#cbd5e1', marginTop: 4 }}>© 2025 Re;Tem. All rights reserved.</p>
                    </div>
                </div>
            </div>
            <BottomNav />

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-4px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
}
