import React, { createContext, useContext, ReactNode } from 'react';
import { useHistory } from '../HistoryContext';
import { IPortalContent } from '../../types';

interface IPortalContext {
    portal: IPortalContent;
    updatePortal: (path: string, value: string) => void;
}

const PortalContext = createContext<IPortalContext | undefined>(undefined);

export const PortalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { content, updateContent } = useHistory();

    const value = {
        // FIX: Provide a complete default object for portal cards to match the IPortalContent type.
        portal: content?.portal || { title: '', description: '', organizer: { title: '', description: '', button: '' }, planner: { title: '', description: '', button: '' }, artists: { title: '', description: '', button: '' }, crm: { title: '', description: '', button: '' } },
        updatePortal: (path: string, value: string) => updateContent(`portal.${path}`, value),
    };

    return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
};

export const usePortal = () => {
    const context = useContext(PortalContext);
    if (context === undefined) {
        throw new Error('usePortal must be used within a PortalProvider');
    }
    return context;
};
