import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { ChatMessage } from '../types';
import { getAIAssistantResponse } from '../services/geminiService';
import EditableText from './EditableText';
import { useSharedContent } from '../context/domain/SharedContentContext';

const AIAssistant: React.FC = () => {
    const { t } = useTranslation();
    const { ai, updateAi } = useSharedContent();
    const [messages, setMessages] = useState<ChatMessage[]>([
        { sender: 'ai', text: t('Welcome Message') }
    ]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setMessages([{ sender: 'ai', text: t('Welcome Message') }]);
    }, [t]);

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = async () => {
        if (!userInput.trim() || isLoading) return;

        const newMessages: ChatMessage[] = [...messages, { sender: 'user', text: userInput }];
        setMessages(newMessages);
        setUserInput('');
        setIsLoading(true);

        const aiResponse = await getAIAssistantResponse(userInput);

        setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
        setIsLoading(false);
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <section id="ai-assistant" className="py-20 bg-theme-bg-light text-theme-text-dark">
            <div className="container mx-auto px-4 max-w-2xl">
                <EditableText as="h2" className="text-6xl font-display text-center mb-12" value={ai.title} onSave={(v) => updateAi('title', v)} />
                
                <div className="bg-theme-bg-light rounded-none shadow-retro border-4 border-theme-text-dark overflow-hidden">
                    <div ref={chatContainerRef} className="h-96 overflow-y-auto p-6 space-y-4">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                                    msg.sender === 'user' 
                                    ? 'bg-theme-secondary text-theme-text-light' 
                                    : 'bg-theme-bg-dark text-theme-text-light'
                                }`}>
                                    <p className="text-sm">{msg.text}</p>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="max-w-xs lg:max-w-md px-4 py-2 rounded-lg bg-theme-bg-dark text-theme-text-light">
                                    <p className="text-sm italic animate-pulse">{t('AI is thinking...')}</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="p-4 border-t-4 border-theme-text-dark flex items-center space-x-2">
                        <input
                            type="text"
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder={t('Ask about events, artists, or locations...')}
                            className="flex-grow p-2 bg-white text-black border-2 border-theme-text-dark focus:outline-none focus:ring-2 focus:ring-theme-accent"
                            disabled={isLoading}
                        />
                        <button 
                            onClick={handleSendMessage}
                            disabled={isLoading}
                            className="bg-theme-accent hover:bg-opacity-80 text-theme-text-dark font-bold py-2 px-6 border-2 border-theme-text-dark shadow-retro disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {t('Send')}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AIAssistant;
