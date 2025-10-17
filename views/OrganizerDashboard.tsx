import React, { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useEvents } from '../context/domain/EventsContext';
import { useToasts } from '../context/ToastContext';
import { Event } from '../types';
import EditableText from '../components/EditableText';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { getAIAssistantResponse } from '../services/geminiService';
import { useRouter } from '../hooks/useRouter';

const OrganizerDashboard: React.FC = () => {
    const { t } = useTranslation();
    const { events, updateEvents } = useEvents();
    const { addToast } = useToasts();
    const { navigate } = useRouter();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSuggesting, setIsSuggesting] = useState(false);
    const [deletingEventId, setDeletingEventId] = useState<number | null>(null);

    const [newEvent, setNewEvent] = useState<Omit<Event, 'id'>>({
        name: '', date: '', location: '', description: '', status: 'Draft',
    });
    const [formErrors, setFormErrors] = useState({
        name: '', date: '', location: '', description: '',
    });
    const [isFormValid, setIsFormValid] = useState(false);

    useEffect(() => {
        const validateForm = () => {
            const errors = { name: '', date: '', location: '', description: '' };
            let isValid = true;
            if (!newEvent.name.trim()) { errors.name = t('Event name is required'); isValid = false; }
            if (!newEvent.date) { errors.date = t('Date is required'); isValid = false; }
            if (!newEvent.location.trim()) { errors.location = t('Location is required'); isValid = false; }
            if (!newEvent.description.trim()) { errors.description = t('Description is required'); isValid = false; }
            setFormErrors(errors);
            setIsFormValid(isValid);
        };
        if (isModalOpen) validateForm();
    }, [newEvent, isModalOpen, t]);

    const getStatusColor = (status: Event['status']) => {
        switch (status) {
            case 'Published': return 'text-green-500';
            case 'Draft': return 'text-yellow-500';
            case 'Completed': return 'text-gray-500';
            default: return 'text-theme-text-dark';
        }
    };

    const handleOpenModal = async () => {
        setIsSuggesting(true);
        const prompt = 'Suggest a new event for a festival like RELATOR 69, including name, date, location, description, and status, formatted as a JSON string. Provide a realistic date and location relevant to a festival setting.';
        try {
            const aiResponse = await getAIAssistantResponse(prompt);
            const suggestedEvent = JSON.parse(aiResponse);
            if (suggestedEvent.name && suggestedEvent.date && suggestedEvent.location && suggestedEvent.description && suggestedEvent.status) {
                setNewEvent({ ...suggestedEvent });
            } else { throw new Error("Invalid event structure from AI"); }
        } catch (error) {
            console.log("Failed to parse AI suggestion:", error);
            addToast(t('AI suggestion failed'), 'error');
            setNewEvent({ name: '', date: '', location: '', description: '', status: 'Draft' });
        } finally {
            setIsSuggesting(false);
            setIsModalOpen(true);
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setNewEvent({ name: '', date: '', location: '', description: '', status: 'Draft' });
        setFormErrors({ name: '', date: '', location: '', description: '' });
    };

    const handleCreateEvent = (e: React.FormEvent) => {
        e.preventDefault();
        if (!isFormValid) return;
        const newId = Math.max(...events.list.map((e: Event) => e.id), 0) + 1;
        const updatedEvents = [...events.list, { id: newId, ...newEvent }];
        updateEvents('list', updatedEvents);
        addToast(t('Event created successfully!'), 'success');
        handleCloseModal();
    };

    const handleDeleteEvent = (id: number) => {
        const updatedEvents = events.list.filter(event => event.id !== id);
        updateEvents('list', updatedEvents);
        setDeletingEventId(null);
        addToast(t('Event deleted.'), 'success');
    };

    return (
        <div className="container mx-auto p-8 text-theme-text-dark bg-theme-bg-light">
            <div className="flex justify-between items-center mb-8">
                <EditableText
                    as="h1"
                    className="text-6xl font-display"
                    value={events.title}
                    onSave={(v) => updateEvents('title', v)}
                />
                <Button onClick={handleOpenModal} disabled={isSuggesting}>
                    {isSuggesting ? t('Suggesting event...') : t('Create New Event')}
                </Button>
            </div>

            <div className="bg-theme-bg-light rounded-none shadow-retro border-4 border-theme-text-dark overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-theme-secondary text-theme-text-light">
                        <tr>
                            <th className="p-4 font-bold tracking-wider uppercase">{t('Event Name')}</th>
                            <th className="p-4 font-bold tracking-wider uppercase">{t('Date')}</th>
                            <th className="p-4 font-bold tracking-wider uppercase">{t('Location')}</th>
                            <th className="p-4 font-bold tracking-wider uppercase">{t('Status')}</th>
                            <th className="p-4 font-bold tracking-wider uppercase">{t('Actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.list.map((event: Event) => (
                            <tr key={event.id} className="border-t-2 border-theme-text-dark hover:bg-theme-accent/20">
                                <td className="p-4 font-semibold">{event.name}</td>
                                <td className="p-4">{new Date(event.date).toLocaleString()}</td>
                                <td className="p-4">{event.location}</td>
                                <td className={`p-4 font-bold ${getStatusColor(event.status)}`}>{t(event.status)}</td>
                                <td className="p-4">
                                    <button onClick={() => navigate(`/event/${event.id}`)} className="font-bold hover:underline mr-4 text-theme-secondary">{t('Edit')}</button>
                                    <button onClick={() => setDeletingEventId(event.id)} className="font-bold hover:underline text-red-700">{t('Delete')}</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={t('New Event Details')}>
                <form onSubmit={handleCreateEvent} className="space-y-4">
                    <Input label={t('Event Name')} type="text" value={newEvent.name} onChange={(e) => setNewEvent({ ...newEvent, name: e.target.value })} error={formErrors.name} />
                    <Input label={t('Date')} type="datetime-local" value={newEvent.date} onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })} error={formErrors.date} />
                    <Input label={t('Location')} type="text" value={newEvent.location} onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })} error={formErrors.location} />
                    <div>
                        <label className="block text-sm font-bold mb-1">{t('Description')}</label>
                        <textarea value={newEvent.description} onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })} rows={3} className={`w-full p-2 bg-white border-2 ${formErrors.description ? 'border-red-500' : 'border-theme-text-dark'} text-theme-text-dark`}></textarea>
                        {formErrors.description && <p className="text-red-500 text-xs mt-1">{formErrors.description}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-bold mb-1">{t('Status')}</label>
                        <select value={newEvent.status} onChange={(e) => setNewEvent({ ...newEvent, status: e.target.value as Event['status'] })} className="w-full p-2 bg-white border-2 border-theme-text-dark text-theme-text-dark">
                            <option value="Draft">{t('Draft')}</option>
                            <option value="Published">{t('Published')}</option>
                            <option value="Completed">{t('Completed')}</option>
                        </select>
                    </div>
                    <div className="mt-8 flex justify-end space-x-4">
                        <Button type="button" variant="default" onClick={handleCloseModal}>{t('Cancel')}</Button>
                        <Button type="submit" disabled={!isFormValid}>{t('Save')}</Button>
                    </div>
                </form>
            </Modal>

            <Modal isOpen={deletingEventId !== null} onClose={() => setDeletingEventId(null)} title={t('Confirm Deletion')}>
                <p>{t('Are you sure you want to delete this event? This action cannot be undone.')}</p>
                <div className="mt-8 flex justify-end space-x-4">
                    <Button type="button" variant="default" onClick={() => setDeletingEventId(null)}>{t('Cancel')}</Button>
                    <Button type="button" variant="danger" onClick={() => handleDeleteEvent(deletingEventId!)}>{t('Delete')}</Button>
                </div>
            </Modal>
        </div>
    );
};

export default OrganizerDashboard;
