import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useTheme } from '../context/ThemeContext';
import { useEditMode } from '../context/EditContext';
import { useHistory } from '../context/HistoryContext';

const Header: React.FC = () => {
    const { t, language, setLanguage } = useTranslation();
    const { theme, setTheme, themes } = useTheme();
    const { isEditing, toggleEditing } = useEditMode();
    const { undo, redo, canUndo, canRedo } = useHistory();

    return (
        <header className="bg-theme-bg-dark text-theme-text-light p-4 shadow-lg flex justify-between items-center z-20 border-b-4 border-theme-accent">
            <a href="#/" id="home-link" className="text-2xl font-display font-bold cursor-pointer">
                RELATOR <span className="text-theme-accent">69</span>
            </a>
            <nav className="hidden md:flex items-center space-x-6">
                <a href="#/" className="hover:text-theme-accent transition-colors">{t('Home')}</a>
                <a id="dashboard-nav-button" href="#/portal" className="hover:text-theme-accent transition-colors">{t('Dashboard')}</a>
            </nav>
            <div className="flex items-center space-x-4">
                 {/* Undo/Redo Controls */}
                <div className="flex items-center space-x-2">
                    <button 
                        onClick={undo} 
                        disabled={!canUndo} 
                        className="bg-theme-bg-light text-theme-text-dark px-3 py-1 border-2 border-theme-text-dark disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label={t('Undo')}
                    >
                        {t('Undo')}
                    </button>
                    <button 
                        onClick={redo} 
                        disabled={!canRedo} 
                        className="bg-theme-bg-light text-theme-text-dark px-3 py-1 border-2 border-theme-text-dark disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label={t('Redo')}
                    >
                        {t('Redo')}
                    </button>
                </div>

                 {/* Theme Selector */}
                <select 
                    id="theme-select"
                    value={theme} 
                    onChange={(e) => setTheme(e.target.value)}
                    className="bg-theme-bg-light text-theme-text-dark p-2 border-2 border-theme-text-dark"
                >
                    {Object.keys(themes).map(themeName => (
                        <option key={themeName} value={themeName}>{themeName}</option>
                    ))}
                </select>

                {/* Language Selector */}
                <select
                    id="language-select"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as 'en' | 'es')}
                    className="bg-theme-bg-light text-theme-text-dark p-2 border-2 border-theme-text-dark"
                >
                    <option value="en">English</option>
                    <option value="es">Español</option>
                </select>

                {/* Edit Mode Toggle */}
                <div id="edit-mode-toggle" className="flex items-center space-x-2">
                    <span className="text-sm font-bold">Edit</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={isEditing} onChange={toggleEditing} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-400 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-theme-accent"></div>
                    </label>
                </div>
            </div>
        </header>
    );
};

export default Header;