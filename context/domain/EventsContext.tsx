import React, { createContext, useContext, ReactNode } from 'react';
import { useHistory } from '../HistoryContext';
import { Event, IEventsContent } from '../../types';

interface IEventsContext {
    events: IEventsContent;
    updateEvents: (field: keyof IEventsContent, value: IEventsContent[keyof IEventsContent]) => void;
}

const EventsContext = createContext<IEventsContext | undefined>(undefined);

export const EventsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { content, updateContent } = useHistory();

    const value = {
        events: content?.events || { title: '', list: [] },
        updateEvents: (field: keyof IEventsContent, value: IEventsContent[keyof IEventsContent]) => updateContent(`events.${field}`, value),
    };

    return <EventsContext.Provider value={value}>{children}</EventsContext.Provider>;
};

export const useEvents = () => {
    const context = useContext(EventsContext);
    if (context === undefined) {
        throw new Error('useEvents must be used within an EventsProvider');
    }
    return context;
};
