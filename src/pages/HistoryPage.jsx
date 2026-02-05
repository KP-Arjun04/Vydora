import React, { useEffect, useState } from 'react';
import axios from 'axios';
import config from '../config';
import './History.css'; // ✅ Custom CSS for this page

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const token = sessionStorage.getItem('token');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get(`${config.url}/api/user/history`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setHistory(res.data);
      } catch (err) {
        console.error(err);
        alert('❌ Failed to load watch history');
      }
    };

    fetchHistory();
  }, []);

  return (
    <div className="history-page">
      <div className="history-container">
        <h2 className="history-heading">Watch History</h2>

        {history.length === 0 ? (
          <p className="no-history">No history found yet ⏳</p>
        ) : (
          <div className="video-grid">
            {history.map((video) => (
              <div key={video.id} className="video-card">
                <video width="100%" height="180" controls>
                  <source src={`${config.url}/api/video/${video.id}`} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <h3>{video.title}</h3>
                <p>{video.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryPage;
