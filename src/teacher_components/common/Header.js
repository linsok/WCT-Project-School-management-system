// src/components/common/Header.js
import React from 'react';

// Remove default values (e.g., = 'Activity')
function Header({ currentFeatureTitle, currentFeatureSubtitle }) {
  return (
    <header className="top-bar">
      <div className="breadcrumb">
        <span id="current-feature-title">{currentFeatureTitle}</span>{' '}
        <small id="current-feature-subtitle">{currentFeatureSubtitle}</small>
      </div>
      <div className="user-menu">
        <img src="https://ui-avatars.com/api/?name=John+Doe&background=random" alt="User" />
        <span>John Doe</span>
      </div>
    </header>
  );
}

export default Header;