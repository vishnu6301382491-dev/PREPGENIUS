import React from 'react';
import { ChevronLeft, ChevronRight, Flame } from 'lucide-react';
import { sidebarItems } from './navigationConfig';

export default function Sidebar({
  activeTab,
  onNavigate,
  userXP,
  userLevel,
  streak,
  collapsed = false,
  onToggleCollapse = () => {},
  mobileOpen = false,
  onCloseMobile = () => {},
}) {
  const nextLevelXP = 500;
  const currentLevelProgress = userXP % nextLevelXP;
  const progressPercent = (currentLevelProgress / nextLevelXP) * 100;

  return (
    <>
      <aside className={`app-sidebar glass ${collapsed ? 'is-collapsed' : ''} ${mobileOpen ? 'is-open' : ''}`}>
        <div className="sidebar-top">
          <div className="sidebar-brand">
            <span className="sidebar-brand-badge">PG</span>
            <div className="sidebar-brand-copy">
              <strong>PrepGenius</strong>
              <small>Interview prep suite</small>
            </div>
          </div>

          <button
            type="button"
            className="sidebar-collapse-button icon-button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        <nav className="sidebar-menu" aria-label="Sidebar navigation">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                type="button"
                className={`sidebar-item ${isActive ? 'is-active' : ''}`}
                onClick={() => {
                  onNavigate(item.id);
                  onCloseMobile();
                }}
                title={collapsed ? item.label : undefined}
              >
                <Icon size={20} />
                <span className="sidebar-label">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-streak">
            <Flame size={16} fill="currentColor" />
            <span className="sidebar-label">{streak} day streak</span>
          </div>

          <div className="sidebar-xp">
            <div className="sidebar-xp-row">
              <span className="sidebar-label">Lvl {userLevel}</span>
              <span>{currentLevelProgress}/{nextLevelXP} XP</span>
            </div>
            <div className="sidebar-progress">
              <span style={{ width: `${progressPercent}%` }} />
            </div>
          </div>

          <div className="sidebar-profile">
            <span className="profile-avatar profile-avatar-sm">{userLevel}</span>
            <div className="sidebar-label">
              <strong>Candidate Profile</strong>
              <small>{userXP} total XP</small>
            </div>
          </div>
        </div>
      </aside>

      <button
        type="button"
        className="app-overlay"
        aria-label="Close sidebar"
        onClick={onCloseMobile}
      />
    </>
  );
}
