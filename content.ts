import { IContent } from './types';

export const initialContent: IContent = {
    // Hero Section
    hero: {
        title1: 'RELATOR',
        title2: '69',
    },

    // Featured Content
    featured: {
        title: "What's On",
        items: [
            { id: 1, type: 'Live Music', title: 'Cybernetic Serenade', description: 'A fusion of synth-wave and post-rock by the enigmatic duo, Glitch Mob.', author: 'Stage Alpha', image: 'https://placehold.co/600x400/00FFFF/000000?text=Live+Music' },
            { id: 2, type: 'Art Installation', title: 'Echoes of a Digital Ghost', description: 'An interactive light and sound sculpture that responds to the audience\'s movement.', author: 'By Neon Dreamers', image: 'https://placehold.co/600x400/FF00FF/FFFFFF?text=Art' },
            { id: 3, type: 'Workshop', title: 'VR Canvas Painting', description: 'Learn to paint in a virtual reality space with leading digital artists.', author: 'Hosted by The V-Artisans', image: 'https://placehold.co/600x400/E1701A/422800?text=Workshop' },
        ],
    },

    // Interactive Map
    map: {
        title: "Festival Grounds",
        subtitle: "Navigate the nexus of creativity. Click on a point to explore.",
        points: [
            { id: 1, position: { top: '30%', left: '25%' }, title: 'Alpha Stage', image: 'https://placehold.co/800x600/E1701A/FFFFFF?text=Alpha+Stage', details: 'Main stage for headline music acts.', date: 'All weekend' },
            { id: 2, position: { top: '50%', left: '60%' }, title: 'Artisan Alley', image: 'https://placehold.co/800x600/65732F/FFFFFF?text=Artisan+Alley', details: 'Marketplace for unique crafts and merchandise.' },
            { id: 3, position: { top: '75%', left: '40%' }, title: 'The Oculus', image: 'https://placehold.co/800x600/422800/FFFFFF?text=The+Oculus', details: 'Venue for VR experiences and digital art.', date: 'Daily from 12 PM' },
        ],
    },

    // AI Assistant
    ai: {
        title: "Ask The Oracle",
    },

    // Organizer Dashboard
    events: {
        title: "Event Management",
        list: [
            { id: 1, name: 'Opening Ceremony', date: '2024-10-25T18:00', location: 'Alpha Stage', description: 'The grand opening of RELATOR 69, featuring a spectacular light show and a surprise guest performance.', status: 'Published' },
            { id: 2, name: 'Artist Meet & Greet', date: '2024-10-26T14:00', location: 'Artisan Alley', description: 'An exclusive opportunity for VIP ticket holders to meet the artists, get autographs, and ask questions.', status: 'Draft' },
            { id: 3, name: 'Closing DJ Set', date: '2024-10-27T22:00', location: 'Alpha Stage', description: 'A high-energy closing set by a world-renowned DJ to conclude the festival on a high note.', status: 'Published' },
            { id: 4, name: 'Tech Rehearsal', date: '2024-10-24T10:00', location: 'All Stages', description: 'Final technical checks and rehearsals for all main stage performances. Not open to the public.', status: 'Completed' },
        ],
    },

    // Agile Planner
    planner: {
        title: "Coming Soon",
        subtitle: "The Agile Planner is under construction.",
        description: "We're busy orchestrating the chaos. Check back later for a revolutionary way to plan your festival experience.",
    },
    
    // Portal View
    portal: {
        title: "Management Dashboard",
        description: "Select a portal to manage festival operations.",
        organizer: {
            title: "Event Management",
            description: "Oversee all events, schedules, and statuses from one place.",
            button: "Go to Organizer",
        },
        planner: {
            title: "Agile Planner",
            description: "Plan your festival experience with our upcoming agile tool.",
            button: "Go to Planner",
        },
        artists: {
            title: "Artist Management",
            description: "Manage artist profiles, technical riders, and schedules.",
            button: "Go to Artist Portal",
        },
        crm: {
            title: "Client CRM",
            description: "Manage attendee information and marketing campaigns.",
            button: "Go to CRM",
        },
    },

    // Artist Portal
    artistPortal: {
        title: "Artist Portal",
        profile: {
            name: 'EchoVortex',
            genre: 'Ambient Glitch-Hop',
            bio: 'EchoVortex is a sound and visual artist who creates immersive experiences by blending organic textures with digital chaos. Their performances are a journey through surreal soundscapes.',
            socials: {
                spotify: 'https://spotify.com/echovortex',
                instagram: 'https://instagram.com/echovortex',
                youtube: 'https://youtube.com/echovortex',
            },
            pressPhotos: [
                'https://placehold.co/600x400/1a0b2e/ff00a0?text=Press+Photo+1',
                'https://placehold.co/600x400/1a0b2e/00f2ea?text=Press+Photo+2',
            ],
            technicalRider: {
                sound: '1x Pioneer DJM-900NXS2, 2x CDJ-3000, 1x Subwoofer, 2x Monitor Speakers',
                lighting: 'Minimal strobing. Heavy use of blue and magenta fog machines.',
                stage: 'Central 10x10ft platform. Projector screen required at the back.',
            },
            itinerary: [
                { time: '14:00 - 15:00', event: 'Soundcheck @ Alpha Stage' },
                { time: '19:00 - 20:30', event: 'Performance @ Alpha Stage' },
                { time: '21:00 - 21:30', event: 'Press Interview @ Media Tent' },
            ],
        },
    },

    // CRM View
    crm: {
        title: "Attendee CRM",
        campaign: {
            title: "Marketing Campaigns",
            subtitle: "Reach out to your attendees.",
            targetLabel: "Target Audience",
            channelLabel: "Channel",
            messageLabel: "Message",
            sendButton: "Send Campaign",
        },
        attendees: [
            { id: 1, name: 'Alex Ryder', email: 'alex.r@email.com', ticketType: 'VIP' },
            { id: 2, name: 'Jasmine Lee', email: 'j.lee@email.com', ticketType: 'General' },
            { id: 3, name: 'Kenji Tanaka', email: 'kenji.t@email.com', ticketType: 'General' },
            { id: 4, name: 'Samantha Roe', email: 'sam.roe@email.com', ticketType: 'VIP' },
        ],
    },

    // App Guide Tour
    guide: {
        steps: [
            { element: '#home-link', titleKey: 'guide_title_welcome', contentKey: 'guide_content_welcome' },
            { element: '#theme-select', titleKey: 'guide_title_theme', contentKey: 'guide_content_theme' },
            { element: '#language-select', titleKey: 'guide_title_language', contentKey: 'guide_content_language' },
            { element: '#edit-mode-toggle', titleKey: 'guide_title_edit', contentKey: 'guide_content_edit' },
            { element: '#ai-assistant', titleKey: 'guide_title_ai', contentKey: 'guide_content_ai' },
            { element: '#dashboard-nav-button', titleKey: 'guide_title_portal', contentKey: 'guide_content_portal' },
        ],
    }
};
