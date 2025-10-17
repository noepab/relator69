import React, { createContext, useContext, ReactNode } from 'react';
import { useHistory } from '../HistoryContext';
import { IPlannerContent } from '../../types';

interface IPlannerContext {
    planner: IPlannerContent;
    updatePlanner: (field: keyof IPlannerContent, value: string) => void;
}

const PlannerContext = createContext<IPlannerContext | undefined>(undefined);

export const PlannerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { content, updateContent: globalUpdate } = useHistory();

    const value = {
        planner: content?.planner || { title: '', subtitle: '', description: '' },
        updatePlanner: (field: keyof IPlannerContent, value: string) => {
            globalUpdate(`planner.${field}`, value);
        },
    };

    return <PlannerContext.Provider value={value}>{children}</PlannerContext.Provider>;
};

export const usePlanner = () => {
    const context = useContext(PlannerContext);
    if (context === undefined) {
        throw new Error('usePlanner must be used within a PlannerProvider');
    }
    return context;
};
