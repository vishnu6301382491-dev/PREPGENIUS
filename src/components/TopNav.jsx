import React, { useEffect, useRef, useState } from 'react';
import { Bell, ChevronDown, Menu, MoonStar, Search, SunMedium, UserRound } from 'lucide-react';
import { topNavItems } from './navigationConfig';

export default function TopNav({
  activeTab,
  onNavigate,
  theme,
  toggleTheme,
  userProfile,
  onToggleSidebar,
  onLogout,
}) {
  const [profileOpen, setProfileOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const profileName = userProfile?.fullName || 'Vishnu';
  const avatar = (profileName || 'PG')
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const navigateAndClose = (tab) => {
    onNavigate(tab);
    setProfileOpen(false);
  };

  return (
    <header className="app-topbar glass">
      <div className="topbar-left">
        <button
          type="button"
          className="icon-button mobile-only"
          onClick={onToggleSidebar}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>

        <button type="button" className="brand" onClick={() => onNavigate('dashboard')} aria-label="Go to dashboard">
          <span className="brand-badge">PG</span>
          <span className="brand-copy">
            <strong>PrepGenius</strong>
            <small>SaaS-style prep dashboard</small>
          </span>
        </button>

        <nav className="topnav-links" aria-label="Primary">
          {topNavItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`topnav-link ${activeTab === item.id ? 'is-active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="topbar-actions">
        <button type="button" className="icon-button" aria-label="Search">
          <Search size={18} />
        </button>
        <button type="button" className="icon-button notification-button" aria-label="Notifications">
          <Bell size={18} />
          <span className="notification-dot" />
        </button>
        <button
          type="button"
          className="icon-button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <SunMedium size={18} /> : <MoonStar size={18} />}
        </button>

        <div className="profile-menu" ref={menuRef}>
          <button
            type="button"
            className="profile-trigger"
            onClick={() => setProfileOpen((value) => !value)}
            aria-haspopup="menu"
            aria-expanded={profileOpen}
          >
            <span className="profile-avatar">{avatar}</span>
            <span className="profile-copy">
              <strong>{profileName}</strong>
              <small>{userProfile?.targetCompany || 'Candidate'}</small>
            </span>
            <ChevronDown size={16} />
          </button>

          {profileOpen && (
            <div className="profile-dropdown glass" role="menu" aria-label="Profile menu">
              <button type="button" className="profile-item" role="menuitem" onClick={() => navigateAndClose('settings')}>
                <UserRound size={16} />
                <span>Profile</span>
              </button>
              <button type="button" className="profile-item" role="menuitem" onClick={() => navigateAndClose('dashboard')}>
                <span className="profile-item-label">My Progress</span>
              </button>
              <button type="button" className="profile-item" role="menuitem" onClick={() => navigateAndClose('qbank')}>
                <span className="profile-item-label">Bookmarks</span>
              </button>
              <button type="button" className="profile-item" role="menuitem" onClick={() => navigateAndClose('settings')}>
                <span className="profile-item-label">Settings</span>
              </button>
              <button
                type="button"
                className="profile-item"
                role="menuitem"
                onClick={() => {
                  setProfileOpen(false);
                  window.open('mailto:support@prepgenius.app', '_blank', 'noopener,noreferrer');
                }}
              >
                <span className="profile-item-label">Help &amp; Support</span>
              </button>
              <button type="button" className="profile-item profile-item-danger" role="menuitem" onClick={onLogout}>
                <span className="profile-item-label">Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
