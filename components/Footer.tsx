import React from 'react';
import { useTranslation } from '../hooks/useTranslation';

const Footer: React.FC = () => {
    const { t } = useTranslation();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-theme-bg-dark text-theme-text-light/70 p-4 text-center text-sm border-t-2 border-theme-accent">
            <p>&copy; {currentYear} RELATOR 69. {t('All Rights Reserved.')}</p>
        </footer>
    );
};

export default Footer;
