import { NavLink } from 'react-router-dom';
import { Home, History, TrendingUp, Activity, Settings, Plus } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const navItems = [
    { to: '/', icon: Home, label: 'Dashboard' },
    { to: '/history', icon: History, label: 'History' },
    { to: '/log', icon: Plus, label: 'Log Workout', highlight: true },
    { to: '/progress', icon: TrendingUp, label: 'Progress' },
    { to: '/metrics', icon: Activity, label: 'Metrics' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="sidebar desktop-only">
        <div className="sidebar-logo">
          <h1>APEX</h1>
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink 
              key={item.to} 
              to={item.to} 
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''} ${item.highlight ? 'highlight' : ''}`}
            >
              <item.icon size={24} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="bottom-nav mobile-only">
        {navItems.map((item) => (
          <NavLink 
            key={item.to} 
            to={item.to} 
            className={({ isActive }) => `bottom-nav-link ${isActive ? 'active' : ''} ${item.highlight ? 'highlight' : ''}`}
          >
            <item.icon size={24} />
          </NavLink>
        ))}
      </nav>
    </>
  );
}
