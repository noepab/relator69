import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useEvents } from '../context/domain/EventsContext';
import { useEditMode } from '../context/EditContext';
import { Event } from '../types';
import EditableText from '../components/EditableText';
import Button from '../components/ui/Button';

interface EventDetailViewProps {
    eventId: number;
}

const EventDetailView: React.FC<EventDetailViewProps> = ({ eventId }) => {
    const { t } = useTranslation();
    const { events, updateEvents } = useEvents();
    const { isEditing } = useEditMode();
    
    const eventIndex = events.list.findIndex((e: Event) => e.id === eventId);
    const event = events.list[eventIndex];

    const handleEventUpdate = (field: keyof Event, value: string | Event['status']) => {
        const newEventsList = [...events.list];
        newEventsList[eventIndex] = { ...newEventsList[eventIndex], [field]: value };
        updateEvents('list', newEventsList);
    };
    
    if (!event) {
        return (
            <div className="container mx-auto p-8 text-theme-text-dark bg-theme-bg-light">
                <h1 className="text-4xl font-display">Event not found</h1>
                <a href="#/organizer">
                    <Button variant="secondary" className="mt-4">
                        Back to Dashboard
                    </Button>
                </a>
            </div>
        );
    }
    
    const statusOptions: Event['status'][] = ['Published', 'Draft', 'Completed'];

    return (
        <div className="container mx-auto p-8 text-theme-text-dark bg-theme-bg-light">
            <div className="flex justify-between items-start mb-8">
                <div>
                    <EditableText as="h1" className="text-6xl font-display" value={event.name} onSave={(v) => handleEventUpdate('name', v)} />
                    <p className="text-theme-text-dark/70">Event Details</p>
                </div>
                <a href="#/organizer">
                    <Button variant="secondary">
                        &larr; {t('Organizer Dashboard')}
                    </Button>
                </a>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 p-6 bg-theme-bg-light rounded-none shadow-retro border-4 border-theme-text-dark">
                    <h2 className="text-3xl font-display border-b-2 border-theme-accent pb-2 mb-4">Description</h2>
                    <EditableText as="p" className="text-theme-text-dark/80" value={event.description} onSave={(v) => handleEventUpdate('description', v)} />
                </div>

                <div className="md:col-span-1 p-6 bg-theme-bg-light rounded-none shadow-retro border-4 border-theme-text-dark space-y-4">
                     <h2 className="text-3xl font-display border-b-2 border-theme-accent pb-2 mb-4">Info</h2>
                     <div>
                         <h3 className="font-bold text-sm uppercase text-theme-text-dark/60">{t('Date')} &amp; {t('Time')}</h3>
                         <EditableText as="p" className="text-lg" value={event.date} onSave={(v) => handleEventUpdate('date', v)} />
                     </div>
                      <div>
                         <h3 className="font-bold text-sm uppercase text-theme-text-dark/60">{t('Location')}</h3>
                         <EditableText as="p" className="text-lg" value={event.location} onSave={(v) => handleEventUpdate('location', v)} />
                     </div>
                     <div>
                        <h3 className="font-bold text-sm uppercase text-theme-text-dark/60">{t('Status')}</h3>
                        {isEditing ? (
                            <select
                                value={event.status}
                                onChange={(e) => handleEventUpdate('status', e.target.value as Event['status'])}
                                className="w-full p-2 bg-white border-2 border-theme-accent text-theme-text-dark"
                            >
                                {statusOptions.map(option => (
                                    <option key={option} value={option}>{t(option)}</option>
                                ))}
                            </select>
                        ) : (
                             <p className="text-lg font-semibold">{t(event.status)}</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetailView;
