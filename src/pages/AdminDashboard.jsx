import { useState } from 'react';
import axios from 'axios';
import config from '../config';

const AdminDashboard = () => {
  const [videoId, setVideoId] = useState('');
  const [videoData, setVideoData] = useState(null);

  const handleSearch = async () => {
    try {
      const token = sessionStorage.getItem('token');
      const response = await axios.get(`${config.url}/api/video/details/${videoId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const video = response.data;
      const streamUrl = `${config.url}/api/video/${videoId}`;

      setVideoData({
        videoId: video.videoId || video.id || videoId,
        videoUrl: streamUrl,
        title: video.title || 'N/A',
        description: video.description || 'N/A',
      });
    } catch (err) {
      console.error('❌ Video not found:', err.response?.data || err.message);
      alert("❌ Video not found.");
      setVideoData(null);
    }
  };

  const handleDelete = async () => {
    try {
      const token = sessionStorage.getItem('token');
      await axios.delete(`${config.url}/api/admin/video/${videoId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert('✅ Video deleted');
      setVideoData(null);
      setVideoId('');
    } catch (err) {
      alert('❌ Failed to delete video');
    }
  };

  return (
    <div style={{
      backgroundColor: '#0f172a',
      minHeight: '100vh',
      padding: '2rem',
       width: '100vw',
      
  boxSizing: 'border-box',
  color: 'white',
    }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Admin Video Panel</h2>

        <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
          <input
            type="text"
            placeholder="Enter Video ID"
            value={videoId}
            onChange={(e) => setVideoId(e.target.value)}
            style={{
              padding: '10px',
              width: '100%',
              borderRadius: '6px',
              border: '1px solid #475569',
              backgroundColor: '#1e293b',
              color: 'white',
            }}
          />
          <button
            onClick={handleSearch}
            style={{
              backgroundColor: '#3b82f6',
              color: 'white',
              padding: '10px 16px',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Search
          </button>
        </div>

        {videoData && (
          <div
            style={{
              backgroundColor: '#1e293b',
              padding: '16px',
              borderRadius: '10px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
              marginTop: '16px',
              maxWidth: '480px', // 👈 reduces card width
              marginLeft: 'auto',
              marginRight: 'auto'
            }}
          >
            <video width="100%" height="200" style={{ borderRadius: '8px', marginBottom: '12px' }} controls>
              <source src={videoData.videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            <p style={{ margin: '6px 0' }}><strong>Title:</strong> {videoData.title}</p>
            <p style={{ margin: '6px 0' }}><strong>Description:</strong> {videoData.description}</p>
            <p style={{ margin: '6px 0', wordBreak: 'break-all' }}><strong>Video ID:</strong> {videoData.videoId}</p>

            <button
              onClick={handleDelete}
              style={{
                backgroundColor: '#ef4444',
                color: 'white',
                padding: '8px 14px',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                marginTop: '12px',
                fontWeight: 'bold',
              }}
            >
              🗑️ Delete Video
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
