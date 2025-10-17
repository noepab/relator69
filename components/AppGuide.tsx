import React, { useState, useEffect, useRef } from 'react';
import { useSharedContent } from '../context/domain/SharedContentContext';
import { useTranslation } from '../hooks/useTranslation';
import { useAuth } from '../context/AuthContext';
import MicrophoneMascot from './MicrophoneMascot';

const AppGuide: React.FC = () => {
    const { guide } = useSharedContent();
    const { t, language } = useTranslation();
    const { isFirstLogin } = useAuth();
    const [isActive, setIsActive] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const [style, setStyle] = useState({});
    const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

    const tourSteps = guide.steps || [];

    useEffect(() => {
        // Automatically start the tour on first login
        if (isFirstLogin) {
            startTour();
        }
    }, [isFirstLogin]);

    const stopSpeech = () => {
        if (speechSynthesis.speaking) {
            speechSynthesis.cancel();
        }
    };

    const highlightElement = () => {
        if (!isActive || tourSteps.length === 0) {
            setStyle({});
            return;
        }

        const step = tourSteps[currentStep];
        const element = document.querySelector(step.element);

        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            const rect = element.getBoundingClientRect();
            setStyle({
                position: 'fixed',
                left: `${rect.left - 8}px`,
                top: `${rect.top - 8}px`,
                width: `${rect.width + 16}px`,
                height: `${rect.height + 16}px`,
                boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.7)',
                border: '4px solid var(--theme-accent)',
                borderRadius: '8px',
                transition: 'all 0.5s ease-in-out',
                zIndex: 1000,
            });
        }
    };

    useEffect(() => {
        highlightElement();
        window.addEventListener('resize', highlightElement);
        return () => window.removeEventListener('resize', highlightElement);
    }, [isActive, currentStep]);

    useEffect(() => {
        if (isActive && tourSteps.length > 0) {
            stopSpeech();
            const step = tourSteps[currentStep];
            const textToSpeak = t(step.contentKey);
            const utterance = new SpeechSynthesisUtterance(textToSpeak);
            utterance.lang = language === 'es' ? 'es-ES' : 'en-US';
            utterance.onend = () => {
                // Optionally auto-advance
            };
            speechSynthesis.speak(utterance);
            utteranceRef.current = utterance;
        } else {
            stopSpeech();
        }
    }, [isActive, currentStep, language, t]);


    const startTour = () => {
        setCurrentStep(0);
        setIsActive(true);
    };

    const stopTour = () => {
        setIsActive(false);
        stopSpeech();
    };

    const nextStep = () => {
        if (currentStep < tourSteps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            stopTour();
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    if (tourSteps.length === 0) return null;

    return (
        <>
            <button
                onClick={startTour}
                className="fixed bottom-4 right-4 z-50 w-16 h-16 rounded-full bg-theme-accent text-theme-text-dark flex items-center justify-center shadow-retro border-2 border-theme-text-dark hover:scale-110 transition-transform"
                aria-label="Start interactive tour"
            >
                <MicrophoneMascot isSpeaking={isActive} />
            </button>

            {isActive && (
                <>
                    <div style={style} />
                    <div className="fixed bottom-1/4 left-1/2 -translate-x-1/2 z-[1001] bg-theme-bg-dark text-theme-text-light p-6 rounded-none border-4 border-theme-accent shadow-retro w-full max-w-md">
                        <h3 className="text-2xl font-display text-theme-accent mb-2">{t(tourSteps[currentStep].titleKey)}</h3>
                        <p className="mb-4">{t(tourSteps[currentStep].contentKey)}</p>
                        <div className="flex justify-between items-center">
                            <p className="text-sm">{currentStep + 1} / {tourSteps.length}</p>
                            <div className="space-x-2">
                                <button onClick={prevStep} disabled={currentStep === 0} className="font-bold py-1 px-3 rounded disabled:opacity-50">{t('guide_prev')}</button>
                                <button onClick={nextStep} className="font-bold py-1 px-3 rounded bg-theme-accent text-theme-text-dark">{currentStep === tourSteps.length - 1 ? t('guide_done') : t('guide_next')}</button>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </>
    );
};

export default AppGuide;
