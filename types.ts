export type View = 'home' | 'organizer' | 'planner' | 'portal' | 'artist-portal' | 'crm' | 'event-detail';

export interface User {
    name: string;
}

export interface MapPoint {
    id: number;
    position: {
        top: string;
        left: string;
    };
    title: string;
    image: string;
    details: string;
    date?: string;
}

export interface FeaturedItem {
    id: number;
    image: string;
    title: string;
    type: string;
    description: string;
    author: string;
}

export interface Event {
    id: number;
    name: string;
    date: string;
    location: string;
    description: string;
    status: 'Published' | 'Draft' | 'Completed';
}

export interface ChatMessage {
    sender: 'ai' | 'user';
    text: string;
}

export interface ArtistProfile {
    name: string;
    genre: string;
    bio: string;
    socials: {
        spotify: string;
        instagram: string;
        youtube: string;
    };
    pressPhotos: string[];
    technicalRider: {
        sound: string;
        lighting: string;
        stage: string;
    };
    itinerary: {
        time: string;
        event: string;
    }[];
}

export interface Attendee {
    id: number;
    name: string;
    email: string;
    ticketType: 'VIP' | 'General';
}

export interface TourStep {
    element: string;
    titleKey: string;
    contentKey: string;
}

// Sub-interfaces for nested content structure
export interface IHeroContent {
    title1: string;
    title2: string;
}

export interface IFeaturedContent {
    title: string;
    items: FeaturedItem[];
}

export interface IMapContent {
    title: string;
    subtitle: string;
    points: MapPoint[];
}

export interface IEventsContent {
    title: string;
    list: Event[];
}

export interface IPlannerContent {
    title: string;
    subtitle: string;
    description: string;
}

export interface IPortalCardContent {
    title: string;
    description: string;
    button: string;
}

export interface IPortalContent {
    title: string;
    description: string;
    organizer: IPortalCardContent;
    planner: IPortalCardContent;
    artists: IPortalCardContent;
    crm: IPortalCardContent;
}

export interface IArtistPortalContent {
    title: string;
    profile: ArtistProfile;
}

export interface ICrmContent {
    title: string;
    campaign: {
        title: string;
        subtitle: string;
        targetLabel: string;
        channelLabel: string;
        messageLabel: string;
        sendButton: string;
    };
    attendees: Attendee[];
}

export interface IContent {
    hero: IHeroContent;
    featured: IFeaturedContent;
    map: IMapContent;
    ai: { title: string };
    events: IEventsContent;
    planner: IPlannerContent;
    portal: IPortalContent;
    artistPortal: IArtistPortalContent;
    crm: ICrmContent;
    guide: { steps: TourStep[] };
    [key: string]: any; 
}
