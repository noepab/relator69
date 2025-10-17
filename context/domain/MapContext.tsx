import React, { createContext, useContext, ReactNode } from 'react';
import { useHistory } from '../HistoryContext';
import { IMapContent } from '../../types';

interface IMapContext {
    map: IMapContent;
    updateMap: (field: keyof IMapContent, value: IMapContent[keyof IMapContent]) => void;
}

const MapContext = createContext<IMapContext | undefined>(undefined);

export const MapProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { content, updateContent } = useHistory();

    const value = {
        map: content?.map || { title: '', subtitle: '', points: [] },
        updateMap: (field: keyof IMapContent, value: IMapContent[keyof IMapContent]) => updateContent(`map.${field}`, value),
    };

    return <MapContext.Provider value={value}>{children}</MapContext.Provider>;
};

export const useMap = () => {
    const context = useContext(MapContext);
    if (context === undefined) {
        throw new Error('useMap must be used within a MapProvider');
    }
    return context;
};
