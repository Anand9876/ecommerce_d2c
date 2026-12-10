import React from 'react';
import GlassSurface from '../components/common/GlassSurface';
import Lanyard from '../components/profile/Lanyard';
export default function ProfilePage() { const profile = { name: 'Alex Morgan', tier: 'Gold', points: 2480 }; return <main className="profile-page"><div className="profile-copy"><span className="eyebrow">Your GetIt profile</span><h1>Keep the good<br /><em>things close.</em></h1><p>Track your collection, rewards, and the pieces that make your space feel like yours.</p><GlassSurface className="profile-stats"><strong>{profile.points}</strong><span>reward points</span><strong>08</strong><span>orders placed</span></GlassSurface></div><Lanyard profile={profile} /></main>; }
