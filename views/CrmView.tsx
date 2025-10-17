import React, { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useCrm } from '../context/domain/CrmContext';
import { useToasts } from '../context/ToastContext';
import { Attendee } from '../types';
import EditableText from '../components/EditableText';
import Button from '../components/ui/Button';

const CrmView: React.FC = () => {
    const { t } = useTranslation();
    const { crm, updateCrm } = useCrm();
    const { addToast } = useToasts();
    
    const [campaignMessage, setCampaignMessage] = useState('');
    const [campaignTarget, setCampaignTarget] = useState('all');
    const [campaignChannel, setCampaignChannel] = useState('email');

    const handleAttendeeUpdate = (attendeeIndex: number, field: keyof Attendee, value: string) => {
        const newAttendees = [...crm.attendees];
        newAttendees[attendeeIndex] = { ...newAttendees[attendeeIndex], [field]: value as any };
        updateCrm('attendees', newAttendees);
    };
    
    const handleSendCampaign = (e: React.FormEvent) => {
        e.preventDefault();
        addToast(t('Campaign Sent!'), 'success');
        setCampaignMessage('');
    };

    return (
        <div className="container mx-auto p-8 text-theme-text-dark bg-theme-bg-light">
            <EditableText as="h1" className="text-6xl font-display mb-8 text-center" value={crm.title} onSave={(v) => updateCrm('title', v)} />

            <div className="grid lg:grid-cols-5 gap-8">
                {/* Attendee List */}
                <div className="lg:col-span-3">
                    <h2 className="text-3xl font-display mb-4">{t('Attendee List')}</h2>
                    <div className="bg-theme-bg-light rounded-none shadow-retro border-4 border-theme-text-dark overflow-x-auto">
                        <table className="w-full text-left">
                             <thead>
                                <tr className="bg-theme-secondary text-theme-text-light">
                                    <th className="p-4 font-bold uppercase">{t('Name')}</th>
                                    <th className="p-4 font-bold uppercase">{t('Email')}</th>
                                    <th className="p-4 font-bold uppercase">{t('Ticket Type')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {crm.attendees.map((attendee: Attendee, index: number) => (
                                    <tr key={attendee.id} className="border-t-2 border-theme-text-dark">
                                        <td className="p-4">
                                            <EditableText value={attendee.name} onSave={(v) => handleAttendeeUpdate(index, 'name', v)} />
                                        </td>
                                        <td className="p-4">
                                            <EditableText value={attendee.email} onSave={(v) => handleAttendeeUpdate(index, 'email', v)} />
                                        </td>
                                        <td className="p-4">
                                            <EditableText value={attendee.ticketType} onSave={(v) => handleAttendeeUpdate(index, 'ticketType', v)} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Marketing Campaigns */}
                <div className="lg:col-span-2">
                    <EditableText as="h2" className="text-3xl font-display mb-4" value={crm.campaign.title} onSave={(v) => updateCrm('campaign.title', v)} />
                    <form onSubmit={handleSendCampaign} className="p-6 bg-theme-bg-light rounded-none shadow-retro border-4 border-theme-text-dark space-y-4">
                        <EditableText as="h3" className="text-xl font-bold" value={crm.campaign.subtitle} onSave={(v) => updateCrm('campaign.subtitle', v)} />
                        
                        <div>
                            <label className="block text-sm font-bold mb-1">{crm.campaign.targetLabel}</label>
                            <select value={campaignTarget} onChange={(e) => setCampaignTarget(e.target.value)} className="w-full p-2 bg-white border-2 border-theme-text-dark text-theme-text-dark">
                                <option value="all">{t('All Attendees')}</option>
                                <option value="vip">{t('VIP Only')}</option>
                                <option value="general">{t('General Only')}</option>
                            </select>
                        </div>
                        
                        <div>
                           <label className="block text-sm font-bold mb-1">{crm.campaign.channelLabel}</label>
                            <select value={campaignChannel} onChange={(e) => setCampaignChannel(e.target.value)} className="w-full p-2 bg-white border-2 border-theme-text-dark text-theme-text-dark">
                                <option value="email">Email</option>
                                <option value="push">Push Notification</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-1">{crm.campaign.messageLabel}</label>
                            <textarea value={campaignMessage} onChange={(e) => setCampaignMessage(e.target.value)} rows={4} className="w-full p-2 bg-white border-2 border-theme-text-dark text-theme-text-dark" required></textarea>
                        </div>
                        
                        <Button type="submit" className="w-full">
                            <EditableText as="span" value={crm.campaign.sendButton} onSave={(v) => updateCrm('campaign.sendButton', v)} />
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CrmView;
