import React from 'react';
import './Settings.css';

const SettingsPage = () => {
  return (
    <div className="settings-page">
      <div className="settings-container">
        <h2 className="settings-heading">Account Settings</h2>

        <div className="settings-section">
          <h3>Profile</h3>
          <p>Update your username or email.</p>
          <input type="text" placeholder="Username" />
          <input type="email" placeholder="Email" />
          <button className="settings-button">Update Profile</button>
        </div>

        <div className="settings-section">
          <h3>Password</h3>
          <p>Change your account password.</p>
          <input type="password" placeholder="Current Password" />
          <input type="password" placeholder="New Password" />
          <input type="password" placeholder="Confirm New Password" />
          <button className="settings-button danger">Change Password</button>
        </div>

        <div className="settings-section">
          <h3>Delete Account</h3>
          <p>This action cannot be undone.</p>
          <button className="settings-button danger">Delete Account</button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
