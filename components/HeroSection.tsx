import React, { useState, useEffect } from 'react';
import { generateTaglines } from '../services/geminiService';
import EditableText from './EditableText';
import { useSharedContent } from '../context/domain/SharedContentContext';

const HeroSection: React.FC = () => {
    const { hero, updateHero } = useSharedContent();
    const [taglines, setTaglines] = useState<string[]>([]);
    const [currentTagline, setCurrentTagline] = useState<string>('Loading creativity...');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchTaglines = async () => {
            setIsLoading(true);
            const fetchedTaglines = await generateTaglines();
            setTaglines(fetchedTaglines);
            if (fetchedTaglines.length > 0) {
                setCurrentTagline(fetchedTaglines[0]);
            } else {
                setCurrentTagline("An experience beyond definition."); // Fallback
            }
            setIsLoading(false);
        };
        fetchTaglines();
    }, []);

    useEffect(() => {
        if (taglines.length > 1) {
            const intervalId = setInterval(() => {
                setCurrentTagline(prev => {
                    const currentIndex = taglines.indexOf(prev);
                    const nextIndex = (currentIndex + 1) % taglines.length;
                    return taglines[nextIndex];
                });
            }, 5000); // Change tagline every 5 seconds

            return () => clearInterval(intervalId);
        }
    }, [taglines]);
    
    const heroStyle = {
        backgroundImage: `url('https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
    };

    return (
        <section 
            className="min-h-screen text-white flex flex-col justify-center items-center text-center relative"
            style={heroStyle}
        >
            <div className="absolute inset-0 bg-black opacity-60"></div>
            <div className="relative z-10 p-4">
                 <h1 className="text-8xl md:text-9xl font-display font-black uppercase tracking-tighter mb-4 animate-fade-in-down [text-shadow:2px_2px_8px_rgba(0,0,0,0.8)]">
                    <EditableText as="span" value={hero.title1} onSave={(v) => updateHero('title1', v)} /> <span className="text-theme-accent"><EditableText as="span" value={hero.title2} onSave={(v) => updateHero('title2', v)} /></span>
                </h1>
                <p className="text-xl md:text-2xl font-light tracking-widest animate-fade-in-up transition-opacity duration-1000 [text-shadow:1px_1px_4px_rgba(0,0,0,0.8)]">
                    {currentTagline}
                </p>
            </div>
        </section>
    );
};

export default HeroSection;
