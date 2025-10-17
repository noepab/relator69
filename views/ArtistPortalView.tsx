import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useArtist } from '../context/domain/ArtistContext';
import EditableText from '../components/EditableText';

const ArtistPortalView: React.FC = () => {
    const { t } = useTranslation();
    const { artistPortal, updateArtist } = useArtist();
    
    if (!artistPortal.profile) return null;
    const { profile } = artistPortal;

    return (
        <div className="container mx-auto p-8 text-theme-text-dark bg-theme-bg-light">
            <EditableText as="h1" className="text-6xl font-display mb-8 text-center" value={artistPortal.title} onSave={(v) => updateArtist('title', v)} />

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column: Profile & Socials */}
                <div className="lg:col-span-1 space-y-8">
                    <div className="p-6 bg-theme-bg-light rounded-none shadow-retro border-4 border-theme-text-dark">
                        <h2 className="text-3xl font-display border-b-2 border-theme-accent pb-2 mb-4">{t('Artist Profile')}</h2>
                        <EditableText as="h3" className="text-2xl font-bold" value={profile.name} onSave={(v) => updateArtist('profile.name', v)} />
                        <EditableText as="p" className="text-theme-secondary italic mb-4" value={profile.genre} onSave={(v) => updateArtist('profile.genre', v)} />
                        <h4 className="font-bold mt-4 mb-2">{t('Bio')}</h4>
                        <EditableText as="p" className="text-sm text-theme-text-dark/80" value={profile.bio} onSave={(v) => updateArtist('profile.bio', v)} />
                    </div>
                    <div className="p-6 bg-theme-bg-light rounded-none shadow-retro border-4 border-theme-text-dark">
                         <h3 className="text-2xl font-display border-b-2 border-theme-accent pb-2 mb-4">{t('Social Links')}</h3>
                         <div className="space-y-2 text-sm">
                            <EditableText as="p" value={profile.socials.spotify} onSave={(v) => updateArtist('profile.socials.spotify', v)} />
                            <EditableText as="p" value={profile.socials.instagram} onSave={(v) => updateArtist('profile.socials.instagram', v)} />
                            <EditableText as="p" value={profile.socials.youtube} onSave={(v) => updateArtist('profile.socials.youtube', v)} />
                         </div>
                    </div>
                </div>

                {/* Middle Column: Rider & Itinerary */}
                <div className="lg:col-span-1 space-y-8">
                    <div className="p-6 bg-theme-bg-light rounded-none shadow-retro border-4 border-theme-text-dark">
                        <h2 className="text-3xl font-display border-b-2 border-theme-accent pb-2 mb-4">{t('Technical Rider')}</h2>
                        <h4 className="font-bold mt-4 mb-2">{t('Sound Requirements')}</h4>
                        <EditableText as="p" className="text-sm text-theme-text-dark/80" value={profile.technicalRider.sound} onSave={(v) => updateArtist('profile.technicalRider.sound', v)} />
                        <h4 className="font-bold mt-4 mb-2">{t('Lighting Requirements')}</h4>
                        <EditableText as="p" className="text-sm text-theme-text-dark/80" value={profile.technicalRider.lighting} onSave={(v) => updateArtist('profile.technicalRider.lighting', v)} />
                        <h4 className="font-bold mt-4 mb-2">{t('Stage Requirements')}</h4>
                        <EditableText as="p" className="text-sm text-theme-text-dark/80" value={profile.technicalRider.stage} onSave={(v) => updateArtist('profile.technicalRider.stage', v)} />
                    </div>
                     <div className="p-6 bg-theme-bg-light rounded-none shadow-retro border-4 border-theme-text-dark">
                        <h2 className="text-3xl font-display border-b-2 border-theme-accent pb-2 mb-4">{t('Itinerary')}</h2>
                        <ul className="space-y-2">
                           {profile.itinerary.map((item, index) => (
                               <li key={index} className="text-sm">
                                   <span className="font-bold">{item.time}:</span> {item.event}
                               </li>
                           ))}
                        </ul>
                    </div>
                </div>

                {/* Right Column: Press Photos */}
                <div className="lg:col-span-1 p-6 bg-theme-bg-light rounded-none shadow-retro border-4 border-theme-text-dark">
                     <h2 className="text-3xl font-display border-b-2 border-theme-accent pb-2 mb-4">{t('Press Photos')}</h2>
                     <div className="space-y-4">
                        {profile.pressPhotos.map((photo, index) => (
                            <img key={index} src={photo} alt={`Press photo ${index + 1}`} className="w-full h-auto rounded-none border-2 border-theme-text-dark" />
                        ))}
                     </div>
                </div>
            </div>
        </div>
    );
};

export default ArtistPortalView;
