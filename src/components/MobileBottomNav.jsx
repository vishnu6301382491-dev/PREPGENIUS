import React from 'react';
import { mobileNavItems } from './navigationConfig';

export default function MobileBottomNav({ activeTab, onNavigate }) {
  return (
    <nav className="mobile-bottom-nav glass" aria-label="Mobile navigation">
      {mobileNavItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            type="button"
            className={`mobile-bottom-nav-item ${isActive ? 'is-active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <Icon size={18} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
