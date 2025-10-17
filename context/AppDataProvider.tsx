import React from 'react';
import { HistoryProvider } from './HistoryContext';
import { EventsProvider } from './domain/EventsContext';
import { MapProvider } from './domain/MapContext';
import { FeaturedContentProvider } from './domain/FeaturedContentContext';
import { SharedContentProvider } from './domain/SharedContentContext';
import { ArtistProvider } from './domain/ArtistContext';
import { CrmProvider } from './domain/CrmContext';
import { PortalProvider } from './domain/PortalContext';
import { PlannerProvider } from './domain/PlannerContext';

export const AppDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <HistoryProvider>
            <EventsProvider>
                <MapProvider>
                    <FeaturedContentProvider>
                        <SharedContentProvider>
                            <ArtistProvider>
                                <CrmProvider>
                                    <PortalProvider>
                                        <PlannerProvider>
                                            {children}
                                        </PlannerProvider>
                                    </PortalProvider>
                                </CrmProvider>
                            </ArtistProvider>
                        </SharedContentProvider>
                    </FeaturedContentProvider>
                </MapProvider>
            </EventsProvider>
        </HistoryProvider>
    );
};
