import React from 'react';
import './HelpPage.css';

const HelpPage = () => {
  return (
    <div className="help-page">
      <div className="help-container">
        <h2 className="help-heading">Help & Support</h2>

        <div className="help-section">
          <h3>❓ How to upload a video?</h3>
          <p>
            Go to the "Create" section from the sidebar, fill in the required details and select your video file.
            Then click on the "Upload" button. Your video will appear under "My Videos".
          </p>
        </div>

        <div className="help-section">
          <h3>👤 How to manage my account?</h3>
          <p>
            Navigate to the "Settings" page where you can update your profile information,
            change your password, or delete your account.
          </p>
        </div>

        <div className="help-section">
          <h3>🔐 I'm facing login issues</h3>
          <p>
            Ensure that you're entering the correct credentials. If the issue persists,
            try clearing browser cookies or contact support at <strong>support@vistro.com</strong>.
          </p>
        </div>

        <div className="help-section">
          <h3>📦 Where can I find my watch history?</h3>
          <p>
            Click on the "History" tab in the sidebar to view your recently watched videos.
          </p>
        </div>

        <div className="help-section">
          <h3>📩 Need more assistance?</h3>
          <p>
            Feel free to contact us via the "Feedback" section or email us directly at <strong>support@vistro.com</strong>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;
