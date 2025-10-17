import React from 'react';
import { FeaturedItem } from '../types';
import { useFeaturedContent } from '../context/domain/FeaturedContentContext';
import EditableText from './EditableText';

const FeaturedCard: React.FC<{ item: FeaturedItem; onUpdate: (id: number, field: keyof FeaturedItem, value: string) => void }> = ({ item, onUpdate }) => (
    <div className="bg-theme-bg-light text-theme-text-dark rounded-none shadow-retro border-4 border-theme-text-dark overflow-hidden transform hover:shadow-none transition-shadow duration-300">
        <img src={item.image} alt={item.title} className="w-full h-48 object-cover border-b-4 border-theme-text-dark"/>
        <div className="p-6">
             <EditableText as="span" className="text-xs font-semibold text-theme-accent uppercase" value={item.type} onSave={(value) => onUpdate(item.id, 'type', value)} />
             <EditableText as="h3" className="text-2xl font-display mt-2 mb-2" value={item.title} onSave={(value) => onUpdate(item.id, 'title', value)} />
             <EditableText as="p" className="text-theme-text-dark/80 text-sm mb-4" value={item.description} onSave={(value) => onUpdate(item.id, 'description', value)} />
             <EditableText as="p" className="text-xs text-theme-text-dark/60" value={item.author} onSave={(value) => onUpdate(item.id, 'author', value)} />
        </div>
    </div>
);

const FeaturedContent: React.FC = () => {
    const { featured, updateFeatured } = useFeaturedContent();

    const handleItemUpdate = (id: number, field: keyof FeaturedItem, value: string) => {
        const newItems = featured.items.map(item => {
            if (item.id === id) {
                return { ...item, [field]: value };
            }
            return item;
        });
        updateFeatured('items', newItems);
    };

    return (
        <section id="featured" className="py-20 bg-theme-bg-dark text-theme-text-light">
            <div className="container mx-auto px-4">
                <EditableText as="h2" className="text-6xl font-display text-center mb-12" value={featured.title} onSave={(v) => updateFeatured('title', v)} />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featured.items.map(item => (
                        <FeaturedCard key={item.id} item={item} onUpdate={handleItemUpdate} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedContent;
