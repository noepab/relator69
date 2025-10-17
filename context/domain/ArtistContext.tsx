import React, { createContext, useContext, ReactNode } from 'react';
import { useHistory } from '../HistoryContext';
import { IArtistPortalContent } from '../../types';

interface IArtistContext {
    artistPortal: IArtistPortalContent;
    updateArtist: (path: string, value: any) => void;
}

const ArtistContext = createContext<IArtistContext | undefined>(undefined);

export const ArtistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { content, updateContent } = useHistory();

    const value = {
        artistPortal: content?.artistPortal || { title: '', profile: null },
        updateArtist: (path: string, value: any) => updateContent(`artistPortal.${path}`, value),
    };

    return <ArtistContext.Provider value={value}>{children}</ArtistContext.Provider>;
};

export const useArtist = () => {
    const context = useContext(ArtistContext);
    if (context === undefined) {
        throw new Error('useArtist must be used within an ArtistProvider');
    }
    return context;
};
