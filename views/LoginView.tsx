import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from '../hooks/useTranslation';
import MicrophoneMascot from '../components/MicrophoneMascot';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const LoginView: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isGuestLoading, setIsGuestLoading] = useState(false);
    const { login } = useAuth();
    const { t } = useTranslation();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        const success = await login(username);
        if (!success) {
            setError(t('Invalid credentials. Please try again.'));
        }
        setIsLoading(false);
    };

    const handleGuestLogin = async () => {
        setIsGuestLoading(true);
        setError('');
        await login('roberto');
        // No need to set loading to false as the component will unmount on success
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-theme-bg-dark p-4">
            <div className="w-full max-w-md text-center">
                <header className="mb-8">
                    <h1 className="text-6xl font-display font-bold text-theme-text-light">
                        RELATOR <span className="text-theme-accent">69</span>
                    </h1>
                    <p className="text-theme-text-light/80">{t('Event Management Super App')}</p>
                </header>

                <div className="bg-theme-bg-light p-8 border-4 border-theme-text-dark shadow-retro text-theme-text-dark">
                    <div className="flex items-start space-x-4 mb-6">
                        <div className="flex-shrink-0">
                            <MicrophoneMascot isSpeaking={true} />
                        </div>
                        <div className="bg-white p-4 border-2 border-theme-text-dark text-left relative">
                            <div className="absolute -left-4 top-4 w-0 h-0 
                                border-t-8 border-t-transparent
                                border-r-8 border-r-white
                                border-b-8 border-b-transparent">
                            </div>
                            <p className="font-bold text-lg">{t('Hello, Roberto!')}</p>
                            <p className="text-sm">{t('Login prompt')}</p>
                        </div>
                    </div>
                    
                    <form onSubmit={handleLogin} className="space-y-4">
                        <Input
                            label={t('Username')}
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            autoComplete="username"
                        />
                        <Input
                            label={t('Password')}
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                        />
                        {error && <p className="text-red-500 text-sm">{error}</p>}
                        <Button type="submit" className="w-full" disabled={isLoading || isGuestLoading}>
                            {isLoading ? t('Logging in...') : t('Login')}
                        </Button>
                    </form>

                    <div className="mt-6 text-center">
                        <Button 
                            type="button" 
                            variant="default" 
                            className="w-full" 
                            onClick={handleGuestLogin}
                            disabled={isGuestLoading || isLoading}
                        >
                            {isGuestLoading ? t('Logging in...') : t('Continue Editing')}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginView;