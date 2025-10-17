import React, { createContext, useContext, ReactNode } from 'react';
import { useHistory } from '../HistoryContext';
import { IFeaturedContent } from '../../types';

interface IFeaturedContentContext {
    featured: IFeaturedContent;
    updateFeatured: (field: keyof IFeaturedContent, value: IFeaturedContent[keyof IFeaturedContent]) => void;
}

const FeaturedContentContext = createContext<IFeaturedContentContext | undefined>(undefined);

export const FeaturedContentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { content, updateContent } = useHistory();

    const value = {
        featured: content?.featured || { title: '', items: [] },
        updateFeatured: (field: keyof IFeaturedContent, value: IFeaturedContent[keyof IFeaturedContent]) => updateContent(`featured.${field}`, value),
    };

    return <FeaturedContentContext.Provider value={value}>{children}</FeaturedContentContext.Provider>;
};

export const useFeaturedContent = () => {
    const context = useContext(FeaturedContentContext);
    if (context === undefined) {
        throw new Error('useFeaturedContent must be used within a FeaturedContentProvider');
    }
    return context;
};
