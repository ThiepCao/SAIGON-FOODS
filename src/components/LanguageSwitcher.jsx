import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

const LanguageSwitcher = () => {
    const { i18n } = useTranslation();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    const currentLang = i18n.language || 'vi';

    return (
        <div className="glass-panel" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem',
            borderRadius: '0.75rem'
        }}>
            <Globe size={18} color="#6b7280" style={{ marginLeft: '0.5rem' }} />
            <div style={{ display: 'flex', gap: '0.25rem' }}>
                {[
                    { code: 'vi', label: 'VI' },
                    { code: 'en', label: 'EN' },
                    { code: 'ja', label: 'JP' }
                ].map((lang) => (
                    <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        style={{
                            padding: '0.25rem 0.75rem',
                            borderRadius: '0.5rem',
                            fontSize: '0.85rem',
                            fontWeight: '600',
                            backgroundColor: currentLang.startsWith(lang.code) ? 'var(--primary-color)' : 'transparent',
                            color: currentLang.startsWith(lang.code) ? 'white' : 'var(--text-color)',
                            transition: 'all 0.2s',
                            opacity: currentLang.startsWith(lang.code) ? 1 : 0.7
                        }}
                    >
                        {lang.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default LanguageSwitcher;
