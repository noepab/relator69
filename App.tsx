import React from 'react';

// Providers
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { EditProvider } from './context/EditContext';
import { ToastProvider } from './context/ToastContext';
import { AppDataProvider } from './context/AppDataProvider';
import { AuthProvider, useAuth } from './context/AuthContext';
import { useHistory } from './context/HistoryContext';
import { useRouter } from './hooks/useRouter';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import InteractiveMap from './components/InteractiveMap';
import FeaturedContent from './components/FeaturedContent';
import AIAssistant from './components/AIAssistant';
import AppGuide from './components/AppGuide';

// Views
import OrganizerDashboard from './views/OrganizerDashboard';
import AgilePlannerView from './views/AgilePlannerView';
import PortalView from './views/PortalView';
import ArtistPortalView from './views/ArtistPortalView';
import CrmView from './views/CrmView';
import EventDetailView from './views/EventDetailView';
import LoginView from './views/LoginView';

const MainApp: React.FC = () => {
    const { route } = useRouter();
    const { isLoading } = useHistory();

    const renderView = () => {
        switch (route.view) {
            case 'organizer':
                return <OrganizerDashboard />;
            case 'planner':
                return <AgilePlannerView />;
            case 'portal':
                return <PortalView />;
            case 'artist-portal':
                return <ArtistPortalView />;
            case 'crm':
                return <CrmView />;
            case 'event-detail':
                const eventId = route.param ? parseInt(route.param, 10) : null;
                return eventId ? <EventDetailView eventId={eventId} /> : <OrganizerDashboard />;
            case 'home':
            default:
                return (
                    <>
                        <HeroSection />
                        <FeaturedContent />
                        <InteractiveMap />
                        <AIAssistant />
                    </>
                );
        }
    };
    
    if (isLoading) {
        return (
            <div className="flex-grow flex justify-center items-center">
                <div className="text-4xl font-display text-theme-text-dark animate-pulse">Loading SIGE 2025+...</div>
            </div>
        );
    }

    return (
        <>
            <Header />
            <main className="flex-grow">
                {renderView()}
            </main>
            <Footer />
            <AppGuide />
        </>
    );
};


const AppContent: React.FC = () => {
    const { isAuthenticated } = useAuth();
    
    if (!isAuthenticated) {
        return <LoginView />;
    }

    return (
        <div className="flex flex-col min-h-screen bg-theme-bg-light font-body">
            <MainApp />
        </div>
    );
}


const App: React.FC = () => {
    return (
        <ThemeProvider>
            <LanguageProvider>
                <AuthProvider>
                    <EditProvider>
                        <AppDataProvider>
                            <ToastProvider>
                                <AppContent />
                            </ToastProvider>
                        </AppDataProvider>
                    </EditProvider>
                </AuthProvider>
            </LanguageProvider>
        </ThemeProvider>
    );
};

export default App;
