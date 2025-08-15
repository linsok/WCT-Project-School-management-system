// src/app/settings/page.js
'use client'; // This component has form handling and state

import React, { useState } from 'react';

function SettingsPage() {
  const [email, setEmail] = useState('john.doe@example.com');
  const [password, setPassword] = useState('');
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('light');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Settings Saved!\nEmail: ' + email + '\nLang: ' + language + '\nTheme: ' + theme + (password ? '\nPassword changed' : ''));
    // Implement actual save logic (e.g., API call)
  };

  return (
    <div id="settings-section" className="feature-section">
      <h3 className="section-title">Settings</h3>
      <form className="settings-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="setting-email">Email</label>
          <input
            type="email"
            id="setting-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="setting-password">New Password</label>
          <input
            type="password"
            id="setting-password"
            placeholder="Leave blank to keep current"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label htmlFor="setting-lang">Language</label>
          <select
            id="setting-lang"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="en">English</option>
            <option value="kh">Khmer</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="setting-theme">Theme</label>
          <select
            id="setting-theme"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary">Save Settings</button>
      </form>
    </div>
  );
}

export default SettingsPage;