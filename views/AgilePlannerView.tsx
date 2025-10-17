import React from 'react';
import EditableText from '../components/EditableText';
import { usePlanner } from '../context/domain/PlannerContext';

const AgilePlannerView: React.FC = () => {
    const { planner, updatePlanner } = usePlanner();

    return (
        <div className="container mx-auto p-8 text-theme-text-dark flex flex-col justify-center items-center text-center bg-theme-bg-light flex-grow">
            <EditableText as="h1" className="text-7xl font-display mb-4" value={planner.title} onSave={(v) => updatePlanner('title', v)} />
            <EditableText as="p" className="text-3xl text-theme-accent mb-2 font-display" value={planner.subtitle} onSave={(v) => updatePlanner('subtitle', v)} />
            <EditableText as="p" className="text-lg text-theme-text-dark/80" value={planner.description} onSave={(v) => updatePlanner('description', v)} />
        </div>
    );
};

export default AgilePlannerView;
