import { useState, useEffect } from 'react';
import { View } from '../types';

interface Route {
    view: View;
    param?: string;
}

const parseHash = (): Route => {
    const hash = window.location.hash.replace('#/', '');
    const [path, param] = hash.split('/');

    switch (path) {
        case 'organizer':
            return { view: 'organizer' };
        case 'planner':
            return { view: 'planner' };
        case 'portal':
            return { view: 'portal' };
        case 'artist-portal':
            return { view: 'artist-portal' };
        case 'crm':
            return { view: 'crm' };
        case 'event':
            return { view: 'event-detail', param };
        default:
            return { view: 'home' };
    }
};

export const useRouter = () => {
    const [route, setRoute] = useState<Route>(parseHash());

    useEffect(() => {
        const handleHashChange = () => {
            setRoute(parseHash());
        };

        window.addEventListener('hashchange', handleHashChange);
        return () => {
            window.removeEventListener('hashchange', handleHashChange);
        };
    }, []);

    const navigate = (path: string) => {
        window.location.hash = path;
    };

    return { route, navigate };
};
