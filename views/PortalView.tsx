import React from 'react';
import EditableText from '../components/EditableText';
import { usePortal } from '../context/domain/PortalContext';
import Button from '../components/ui/Button';

const PortalView: React.FC = () => {
    const { portal, updatePortal } = usePortal();

    return (
        <div className="container mx-auto p-8 text-theme-text-dark bg-theme-bg-light">
            <header className="text-center my-12">
                <EditableText as="h1" className="text-7xl font-display mb-4" value={portal.title} onSave={(v) => updatePortal('title', v)} />
                <EditableText as="p" className="text-lg text-theme-text-dark/80" value={portal.description} onSave={(v) => updatePortal('description', v)} />
            </header>

            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                {/* Event Management */}
                <div className="bg-theme-bg-light text-theme-text-dark rounded-none shadow-retro border-4 border-theme-text-dark p-8 flex flex-col items-center text-center">
                    <EditableText as="h2" className="text-4xl font-display mb-4" value={portal.organizer.title} onSave={(v) => updatePortal('organizer.title', v)} />
                    <EditableText as="p" className="text-theme-text-dark/80 mb-6 flex-grow" value={portal.organizer.description} onSave={(v) => updatePortal('organizer.description', v)} />
                    <Button href="#/organizer" className="w-full">
                       <EditableText as="span" value={portal.organizer.button} onSave={(v) => updatePortal('organizer.button', v)} />
                    </Button>
                </div>

                {/* Agile Planner */}
                <div className="bg-theme-bg-light text-theme-text-dark rounded-none shadow-retro border-4 border-theme-text-dark p-8 flex flex-col items-center text-center">
                    <EditableText as="h2" className="text-4xl font-display mb-4" value={portal.planner.title} onSave={(v) => updatePortal('planner.title', v)} />
                    <EditableText as="p" className="text-theme-text-dark/80 mb-6 flex-grow" value={portal.planner.description} onSave={(v) => updatePortal('planner.description', v)} />
                    <Button href="#/planner" variant="secondary" className="w-full">
                       <EditableText as="span" value={portal.planner.button} onSave={(v) => updatePortal('planner.button', v)} />
                    </Button>
                </div>

                {/* Artist Management */}
                <div className="bg-theme-bg-light text-theme-text-dark rounded-none shadow-retro border-4 border-theme-text-dark p-8 flex flex-col items-center text-center">
                    <EditableText as="h2" className="text-4xl font-display mb-4" value={portal.artists.title} onSave={(v) => updatePortal('artists.title', v)} />
                    <EditableText as="p" className="text-theme-text-dark/80 mb-6 flex-grow" value={portal.artists.description} onSave={(v) => updatePortal('artists.description', v)} />
                    <Button href="#/artist-portal" className="w-full">
                       <EditableText as="span" value={portal.artists.button} onSave={(v) => updatePortal('artists.button', v)} />
                    </Button>
                </div>

                {/* Client CRM */}
                <div className="bg-theme-bg-light text-theme-text-dark rounded-none shadow-retro border-4 border-theme-text-dark p-8 flex flex-col items-center text-center">
                    <EditableText as="h2" className="text-4xl font-display mb-4" value={portal.crm.title} onSave={(v) => updatePortal('crm.title', v)} />
                    <EditableText as="p" className="text-theme-text-dark/80 mb-6 flex-grow" value={portal.crm.description} onSave={(v) => updatePortal('crm.description', v)} />
                    <Button href="#/crm" variant="secondary" className="w-full">
                        <EditableText as="span" value={portal.crm.button} onSave={(v) => updatePortal('crm.button', v)} />
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default PortalView;