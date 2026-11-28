import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

function LanguageSelector() {
    const { i18n } = useTranslation();
    const lng = i18n.language;

    const changeLanguage = (language) => {
        localStorage.setItem('language', language);
        i18n.changeLanguage(language);
    }

    useEffect(() => {
        document.documentElement.lang = i18n.language;
    }, [i18n.language]);

    return (
        <div>
            <button className={lng === 'en' ? 'lng-button active' : 'lng-button'} onClick={() => changeLanguage('en')}>
                EN
            </button>
            <span>|</span>
            <button className={lng === 'es' ? 'lng-button active' : 'lng-button'} onClick={() => changeLanguage('es')}>
                ES
            </button>
            <span>|</span>
            <button className={lng === 'it' ? 'lng-button active' : 'lng-button'} onClick={() => changeLanguage('it')}>
                IT
            </button>
        </div>
    );
}

export default LanguageSelector;