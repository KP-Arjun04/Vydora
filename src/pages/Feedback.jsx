import React, { useState } from 'react';
import './Feedback.css'; // Create this file or reuse global styles if consistent

const FeedbackPage = () => {
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can POST to backend (if needed)
    console.log('Feedback submitted:', feedback);
    setSubmitted(true);
    setFeedback('');
  };

  return (
    <div className="feedback-page">
      <div className="feedback-container">
        <h2 className="feedback-heading">We value your feedback</h2>
        <p className="feedback-subtext">Let us know what you think or how we can improve.</p>

        <form onSubmit={handleSubmit} className="feedback-form">
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Write your feedback here..."
            required
          />
          <button type="submit">Submit</button>
        </form>

        {submitted && <p className="thank-you-msg">✅ Thank you for your feedback!</p>}
      </div>
    </div>
  );
};

export default FeedbackPage;
