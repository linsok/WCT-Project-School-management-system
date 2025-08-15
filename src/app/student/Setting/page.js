'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import '../../../student_asset/css/sidebar.css';
import '../../../student_asset/css/Setting.css';

export default function SettingPage() {
  const [activeSetting, setActiveSetting] = useState(null); // null | 'password' | 'email' | 'notification'

  // State for Change Password form
  const [passwordData, setPasswordData] = useState({
    current: '',
    newPassword: '',
    confirm: '',
  });
  const [passwordError, setPasswordError] = useState('');

  // State for Update Email or Phone form
  const [contactData, setContactData] = useState({
    email: '',
    phone: '',
  });
  const [contactError, setContactError] = useState('');

  // Notification preference (simple toggle)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handleContactChange = (e) => {
    setContactData({ ...contactData, [e.target.name]: e.target.value });
  };

  const submitPasswordChange = (e) => {
    e.preventDefault();
    setPasswordError('');
    if (!passwordData.current || !passwordData.newPassword || !passwordData.confirm) {
      setPasswordError('All fields are required.');
      return;
    }
    if (passwordData.newPassword !== passwordData.confirm) {
      setPasswordError('New password and confirmation do not match.');
      return;
    }
    // Here you would call backend API to update password
    alert('Password changed successfully!');
    setActiveSetting(null);
    setPasswordData({ current: '', newPassword: '', confirm: '' });
  };

  const submitContactChange = (e) => {
    e.preventDefault();
    setContactError('');
    if (!contactData.email && !contactData.phone) {
      setContactError('Please enter email or phone to update.');
      return;
    }
    // You can add more validation here (email format, phone format)
    alert('Contact info updated successfully!');
    setActiveSetting(null);
    setContactData({ email: '', phone: '' });
  };

  return (
    <div className="container">
      {/* Sidebar */}
      <div className="sidebar">
        <Image
          src="https://upload.wikimedia.org/wikipedia/km/e/ee/Rupp_logo.png"
          alt="Logo"
          width={150}
          height={50}
          className="logo"
        />
        <h2>Royal University</h2>
        <a href="/student/Dashboard"><i className="fas fa-tachometer-alt"></i> Dashboard</a>
        <a href="/student//Profile"><i className="far fa-user-circle"></i> Profile</a>
        <a href="/student//ViewResult"><i className="far fa-file-alt"></i> View Result</a>
        <a href="/student//AcademicHistory"><i className="fas fa-graduation-cap"></i> Academic History</a>
        <a href="/student//ClassSchedule"><i className="far fa-calendar-alt"></i> Class Schedule</a>
        <a href="/student//Setting"><i className="fas fa-cog"></i> Setting</a>
        <a href="/student//logout" className="logout-btn">
          <i className="fas fa-user-circle"></i> Log Out
        </a>
      </div>

      {/* Main Content */}
      <div className="main">
        <h1>Setting</h1>

        <div className="setting-container">
          <div className="setting-box">
            <h2>Account Setting</h2>

            {/* Change Password */}
            <div
              className="setting-item"
              onClick={() => setActiveSetting(activeSetting === 'password' ? null : 'password')}
              style={{ cursor: 'pointer' }}
            >
              Change Password
            </div>
            {activeSetting === 'password' && (
              <form onSubmit={submitPasswordChange} className="setting-form">
                <label>
                  Current Password:
                  <input
                    type="password"
                    name="current"
                    value={passwordData.current}
                    onChange={handlePasswordChange}
                    required
                  />
                </label>
                <label>
                  New Password:
                  <input
                    type="password"
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    required
                  />
                </label>
                <label>
                  Confirm New Password:
                  <input
                    type="password"
                    name="confirm"
                    value={passwordData.confirm}
                    onChange={handlePasswordChange}
                    required
                  />
                </label>
                {passwordError && <p className="error">{passwordError}</p>}
                <button type="submit">Submit</button>
                <button type="button" onClick={() => setActiveSetting(null)} style={{ marginLeft: '10px' }}>
                  Cancel
                </button>
              </form>
            )}

            {/* Update Email or Phone */}
            <div
              className="setting-item"
              onClick={() => setActiveSetting(activeSetting === 'contact' ? null : 'contact')}
              style={{ cursor: 'pointer' }}
            >
              Update Email or Phone
            </div>
            {activeSetting === 'contact' && (
              <form onSubmit={submitContactChange} className="setting-form">
                <label>
                  Email:
                  <input
                    type="email"
                    name="email"
                    value={contactData.email}
                    onChange={handleContactChange}
                    placeholder="example@mail.com"
                  />
                </label>
                <label>
                  Phone:
                  <input
                    type="tel"
                    name="phone"
                    value={contactData.phone}
                    onChange={handleContactChange}
                    placeholder="0123456789"
                  />
                </label>
                {contactError && <p className="error">{contactError}</p>}
                <button type="submit">Submit</button>
                <button type="button" onClick={() => setActiveSetting(null)} style={{ marginLeft: '10px' }}>
                  Cancel
                </button>
              </form>
            )}

            {/* Notification Preference */}
            <div
              className="setting-item"
              onClick={() => setActiveSetting(activeSetting === 'notification' ? null : 'notification')}
              style={{ cursor: 'pointer' }}
            >
              Notification Preference
            </div>
            {activeSetting === 'notification' && (
              <div className="setting-form">
                <label>
                  <input
                    type="checkbox"
                    checked={notificationsEnabled}
                    onChange={() => setNotificationsEnabled(!notificationsEnabled)}
                  />
                  Enable Notifications
                </label>
                <br />
                <button onClick={() => alert('Notification preference saved!')}>Save</button>
                <button type="button" onClick={() => setActiveSetting(null)} style={{ marginLeft: '10px' }}>
                  Cancel
                </button>
              </div>
            )}

            {/* Log out */}
            <div className="setting-item logout">
              <a href="/logout">Log Out</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
