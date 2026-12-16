import { NavLink, Route, Routes } from 'react-router-dom';

import {
  Home,
  Users,
  MessageCircle,
  UserRound,
  Settings
} from 'lucide-react';

import FeedPage from './features/feed/FeedPage.jsx';
import DiscussionsPage from './features/discussions/DiscussionsPage.jsx';

import DriverNetwork from './pages/DriverNetwork';
import DriverProfile from './pages/DriverProfile';


const modules = [
  { to: '/', label: 'Dashboard', icon: Home },
  { to: '/community/feed', label: 'Driver Feed', icon: Users },
  { to: '/community/network', label: 'Driver Network', icon: UserRound },
  { to: '/community/discussions', label: 'Discussions', icon: MessageCircle },
  { to: '/profile', label: 'Profile', icon: UserRound },
  { to: '/settings', label: 'Preferences', icon: Settings },
];

function Dashboard() {
  return (
    <section>
      <p className="eyebrow">DRIVER COMMUNITY</p>

      <h1>Welcome to DriveNut</h1>

      <p className="muted">
        Connect with drivers, share experiences and exchange useful information.
      </p>

      <div className="tiles">
        {modules.slice(1, 4).map(({ to, label, icon: Icon }) => (
          <NavLink className="tile" to={to} key={to}>
            <Icon size={22} />
            <h2>{label}</h2>
            <span>Open module →</span>
          </NavLink>
        ))}
      </div>

      <div className="panel">
        <h2>Weather</h2>
        <p className="muted">
          Weather information powered by Open-Meteo will appear here.
        </p>
      </div>
    </section>
  );
}

function Placeholder({ title, description }) {
  return (
    <section>
      <p className="eyebrow">DRIVENUT COMMUNITY</p>
      <h1>{title}</h1>
      <p className="muted">{description}</p>

      <div className="panel">
        <p>
          This module is assigned to its team owner and will be integrated here.
        </p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="shell">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="brand">
          <span className="brand-mark">D</span>

          <span>
            DriveNut
            <small>DRIVER COMMUNITY</small>
          </span>
        </div>

        <nav>
          {modules.map(({ to, label, icon: Icon }) => (
            <NavLink
              end={to === '/'}
              to={to}
              key={to}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-foot">
          CSE-2340 · Software Development 1
        </div>

      </aside>

      {/* Main Content */}
      <main className="main">

        <header className="topbar">
          <span>DriveNut / Community</span>
          <span className="status">Project workspace</span>
        </header>

        <Routes>

          {/* Dashboard */}
          <Route path="/" element={<Dashboard />} />

          {/* Module 1: Driver Feed */}
          <Route
            path="/community/feed"
            element={<FeedPage />}
          />

          {/* Module 2: Driver Network */}
          <Route
            path="/community/network"
            element={<DriverNetwork />}
          />

          {/* Module 2: Driver Profile */}
          <Route
            path="/community/network/:id"
            element={<DriverProfile />}
          />

          {/* Module 3: Discussions */}
          <Route
            path="/community/discussions/*"
            element={<DiscussionsPage />}
          />

          {/* Profile */}
          <Route
            path="/profile"
            element={
              <Placeholder
                title="Driver Profile"
                description="Driver information and user activities."
              />
            }
          />

          {/* Settings */}
          <Route
            path="/settings"
            element={
              <Placeholder
                title="User Preferences"
                description="User preference settings."
              />
            }
          />

        </Routes>

      </main>
    </div>
  );
}