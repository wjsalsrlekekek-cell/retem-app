import { en } from './en';
import { ko } from './ko';
import { ja } from './ja';
import { zh } from './zh';
import { vi } from './vi';
import { th } from './th';
import { tl } from './tl';
import { id } from './id';

const translations: Record<string, Record<string, string>> = { en, ko, ja, zh, vi, th, tl, id };

const supportedLanguages = ['en', 'ko', 'ja', 'zh', 'vi', 'th', 'tl', 'id'];

export const languageNames: Record<string, string> = {
    en: 'English',
    ko: '한국어',
    ja: '日本語',
    zh: '中文',
    vi: 'Tiếng Việt',
    th: 'ไทย',
    tl: 'Filipino/Tagalog',
    id: 'Bahasa Indonesia',
};

export const languageFlags: Record<string, string> = {
    en: '🇬🇧',
    ko: '🇰🇷',
    ja: '🇯🇵',
    zh: '🇨🇳',
    vi: '🇻🇳',
    th: '🇹🇭',
    tl: '🇵🇭',
    id: '🇮🇩',
};

export function t(key: string, lang: string = 'en'): string {
    const langTranslations = translations[lang] || translations['en'];
    return langTranslations[key] || translations['en'][key] || key;
}

export { supportedLanguages };

