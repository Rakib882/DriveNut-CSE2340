import { NavLink, Route, Routes } from 'react-router-dom';
import { Home, Users, MessageCircle, UserRound, Settings, MapPinned } from 'lucide-react';
import FeedPage from './features/feed/FeedPage.jsx';
import DiscussionsPage from './features/discussions/DiscussionsPage.jsx';
import MapDashboard from './features/map/MapDashboard.jsx';

const modules = [
  { to: '/', label: 'Monitor', icon: MapPinned },
  { to: '/community/feed', label: 'Driver Feed', icon: Users },
  { to: '/community/network', label: 'Driver Network', icon: UserRound },
  { to: '/community/discussions', label: 'Discussions', icon: MessageCircle },
  { to: '/profile', label: 'Profile', icon: UserRound },
  { to: '/settings', label: 'Preferences', icon: Settings },
];

function Placeholder({ title, description }) { return <section><p className="eyebrow">DRIVENUT COMMUNITY</p><h1>{title}</h1><p className="muted">{description}</p><div className="panel"><p>This module is assigned to its team owner and will be integrated here.</p></div></section>; }

export default function App() {
  return <div className="shell"><aside className="sidebar"><div className="brand"><span className="brand-mark">D</span><span>DriveNut<small>DRIVER COMMUNITY</small></span></div><nav>{modules.map(({to,label,icon:Icon}) => <NavLink end={to === '/'} to={to} key={to} className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}><Icon size={18}/>{label}</NavLink>)}</nav><div className="sidebar-foot">CSE-2340 · Software Development 1</div></aside><main className="main"><header className="topbar"><span>DriveNut / Live Monitor</span><span className="status">Community workspace</span></header><Routes><Route path="/" element={<MapDashboard/>}/><Route path="/map" element={<MapDashboard/>}/><Route path="/community/feed" element={<FeedPage/>}/><Route path="/community/network" element={<Placeholder title="Driver Network & Profiles" description="Register, sign in, manage driver profiles, discover drivers, and follow or connect with other drivers."/>}/><Route path="/community/discussions/*" element={<DiscussionsPage/>}/><Route path="/profile" element={<Placeholder title="Driver Profile" description="Driver information and user activities."/>}/><Route path="/settings" element={<Placeholder title="User Preferences" description="User preference settings."/>}/></Routes></main></div>;
}
