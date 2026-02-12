import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { Language } from '../types';
import { t as translate } from '../i18n';
import * as storage from '../lib/storage';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLang] = useState<Language>(() => storage.getSelectedLanguage() as Language);

    const setLanguage = useCallback((lang: Language) => {
        storage.setSelectedLanguage(lang);
        setLang(lang);
    }, []);

    const t = useCallback((key: string) => translate(key, language), [language]);

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
    return ctx;
}
