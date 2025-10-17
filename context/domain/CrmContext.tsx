import React, { createContext, useContext, ReactNode } from 'react';
import { useHistory } from '../HistoryContext';
import { ICrmContent } from '../../types';

interface ICrmContext {
    crm: ICrmContent;
    updateCrm: (path: string, value: any) => void;
}

const CrmContext = createContext<ICrmContext | undefined>(undefined);

export const CrmProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { content, updateContent } = useHistory();

    const value = {
        // FIX: Provide a complete default object for the 'campaign' property to match the ICrmContent type.
        crm: content?.crm || { title: '', campaign: { title: '', subtitle: '', targetLabel: '', channelLabel: '', messageLabel: '', sendButton: '' }, attendees: [] },
        updateCrm: (path: string, value: any) => updateContent(`crm.${path}`, value),
    };

    return <CrmContext.Provider value={value}>{children}</CrmContext.Provider>;
};

export const useCrm = () => {
    const context = useContext(CrmContext);
    if (context === undefined) {
        throw new Error('useCrm must be used within a CrmProvider');
    }
    return context;
};
