import React, { createContext, useContext, ReactNode } from 'react';
import { useHistory } from '../HistoryContext';
import { IHeroContent } from '../../types';

interface ISharedContentContext {
    hero: IHeroContent;
    ai: { title: string };
    guide: { steps: any[] };
    updateHero: (field: keyof IHeroContent, value: string) => void;
    updateAi: (field: 'title', value: string) => void;
}

const SharedContentContext = createContext<ISharedContentContext | undefined>(undefined);

export const SharedContentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { content, updateContent } = useHistory();

    const value = {
        hero: content?.hero || { title1: '', title2: '' },
        ai: content?.ai || { title: '' },
        guide: content?.guide || { steps: [] },
        updateHero: (field: keyof IHeroContent, value: string) => updateContent(`hero.${field}`, value),
        updateAi: (field: 'title', value: string) => updateContent(`ai.${field}`, value),
    };

    return <SharedContentContext.Provider value={value}>{children}</SharedContentContext.Provider>;
};

export const useSharedContent = () => {
    const context = useContext(SharedContentContext);
    if (context === undefined) {
        throw new Error('useSharedContent must be used within a SharedContentProvider');
    }
    return context;
};
