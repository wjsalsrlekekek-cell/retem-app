import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { languageNames, languageFlags, supportedLanguages } from '../i18n';
import { Language } from '../types';

export default function LanguageSelectPage() {
    const [selected, setSelected] = useState<string>('');
    const { setLanguage, t } = useLanguage();
    const navigate = useNavigate();

    const handleContinue = () => {
        if (selected) {
            setLanguage(selected as Language);
            navigate('/signup');
        }
    };

    return (
        <div className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', padding: '40px 24px' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ marginBottom: 32, textAlign: 'center' }}>
                    <h1 style={{ fontSize: 36, fontWeight: 800, color: '#10b981', marginBottom: 8, letterSpacing: '-0.5px' }}>Re;Tem</h1>
                    <p style={{ color: '#64748b', fontSize: 14 }}>{t('auth.language_select.tagline')}</p>
                </div>

                <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8, color: '#0f172a' }}>
                    {t('auth.language_select.title')}
                </h2>
                <p style={{ color: '#64748b', fontSize: 14, marginBottom: 24 }}>
                    {t('auth.language_select.subtitle')}
                </p>

                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {supportedLanguages.map(lang => (
                        <button
                            key={lang}
                            onClick={() => setSelected(lang)}
                            style={{
                                width: '100%',
                                padding: '14px 20px',
                                borderRadius: 12,
                                border: selected === lang ? '2px solid #10b981' : '2px solid #e2e8f0',
                                background: selected === lang ? '#ecfdf5' : 'white',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 12,
                                transition: 'all 0.2s ease',
                                fontSize: 16,
                            }}
                        >
                            <span style={{ fontSize: 24 }}>{languageFlags[lang]}</span>
                            <span style={{ fontWeight: selected === lang ? 600 : 400, color: selected === lang ? '#059669' : '#334155' }}>
                                {languageNames[lang]}
                            </span>
                            {selected === lang && (
                                <span style={{ marginLeft: 'auto', color: '#10b981', fontWeight: 700 }}>✓</span>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ paddingTop: 24 }}>
                <button
                    className="btn-primary"
                    disabled={!selected}
                    onClick={handleContinue}
                >
                    {t('auth.language_select.continue')}
                </button>
            </div>
        </div>
    );
}
