import React, { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { MapPoint } from '../types';
import { useMap } from '../context/domain/MapContext';
import EditableText from './EditableText';

const InteractiveMap: React.FC = () => {
    const { t } = useTranslation();
    const { map, updateMap } = useMap();
    const [selectedPoint, setSelectedPoint] = useState<MapPoint | null>(null);

    const handleCloseModal = () => {
        setSelectedPoint(null);
    };
    
    const handleDetailChange = (pointIndex: number, field: keyof MapPoint, value: string) => {
        const newMapPoints = [...map.points];
        newMapPoints[pointIndex] = { ...newMapPoints[pointIndex], [field]: value };
        updateMap('points', newMapPoints);
    };

    return (
        <section id="map" className="py-20 bg-theme-bg-light text-theme-text-dark">
            <div className="container mx-auto px-4">
                <EditableText as="h2" className="text-6xl font-display text-center mb-4" value={map.title} onSave={(v) => updateMap('title', v)} />
                <EditableText as="p" className="text-lg text-center text-theme-text-dark/80 mb-12" value={map.subtitle} onSave={(v) => updateMap('subtitle', v)} />

                <div className="relative w-full max-w-4xl mx-auto border-8 border-theme-text-dark rounded-none shadow-retro overflow-hidden">
                    <img src="https://placehold.co/1024x768/FDF4DC/422800?text=Festival+Map+Layout" alt="Festival Map" className="w-full h-auto" />

                    {map.points.map(point => (
                        <button
                            key={point.id}
                            className="absolute transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-theme-accent rounded-full border-2 border-theme-text-dark flex items-center justify-center animate-pulse hover:animate-none focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-theme-bg-light focus:ring-theme-text-dark"
                            style={{ top: point.position.top, left: point.position.left }}
                            onClick={() => setSelectedPoint(point)}
                            aria-label={`Show details for ${point.title}`}
                        >
                            <span className="text-sm font-bold text-theme-text-dark">{point.id}</span>
                        </button>
                    ))}
                </div>
            </div>

            {selectedPoint && (
                <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50" onClick={handleCloseModal}>
                    <div className="bg-theme-bg-light rounded-none shadow-retro border-4 border-theme-text-dark max-w-lg w-full m-4 overflow-hidden" onClick={(e) => e.stopPropagation()}>
                        <img src={selectedPoint.image} alt={selectedPoint.title} className="w-full h-64 object-cover" />
                        <div className="p-6 text-theme-text-dark">
                             <EditableText as="h3" className="text-3xl font-display mb-2" value={selectedPoint.title} onSave={(value) => handleDetailChange(map.points.indexOf(selectedPoint), 'title', value)} />
                             <EditableText as="p" className="text-theme-text-dark/80 mb-4" value={selectedPoint.details} onSave={(value) => handleDetailChange(map.points.indexOf(selectedPoint), 'details', value)} />
                            {selectedPoint.date && (
                                 <EditableText as="p" className="text-theme-secondary font-semibold" value={selectedPoint.date} onSave={(value) => handleDetailChange(map.points.indexOf(selectedPoint), 'date', value)} />
                            )}
                            <button onClick={handleCloseModal} className="mt-6 bg-theme-accent hover:bg-opacity-80 text-theme-text-dark font-bold py-2 px-4 rounded-full w-full border-2 border-theme-text-dark shadow-retro">
                                {t('Close')}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default InteractiveMap;
