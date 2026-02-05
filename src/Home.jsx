import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import config from './config';
import './Style.css';

const Home = () => {
  const [videos, setVideos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await axios.get(`${config.url}/api/video/all`);
        setVideos(res.data);
      } catch (err) {
        console.error("Error fetching videos:", err);
      }
    };

    fetchVideos();
  }, []);

  const handleVideoClick = (videoId) => {
    navigate(`/video/${videoId}`);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#0f172a',
        color: 'white',
        padding: '32px',
        paddingLeft: '260px', // enough space for sidenav
        boxSizing: 'border-box',
      }}
    >
      <h2
        style={{
          fontSize: '28px',
          fontWeight: 'bold',
          marginBottom: '24px',
        }}
      >
        Public Videos
      </h2>

      {videos.length === 0 ? (
        <p style={{ color: 'gray' }}>No public videos found</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '20px',
          }}
        >
          {videos.map((video) => (
            <div
              key={video.id}
              onClick={() => handleVideoClick(video.id)}
              style={{
                backgroundColor: '#1e293b',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
                overflow: 'hidden',
                boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
              }}
              onMouseEnter={(e) => e.currentTarget.querySelector('video').play()}
              onMouseLeave={(e) => {
                const v = e.currentTarget.querySelector('video');
                v.pause();
                v.currentTime = 0;
              }}
            >
              <div
                style={{
                  width: '100%',
                  aspectRatio: '16 / 9',
                  backgroundColor: 'black',
                  overflow: 'hidden',
                  borderTopLeftRadius: '12px',
                  borderTopRightRadius: '12px',
                }}
              >
                <video
                  src={`${config.url}/api/video/${video.id}`}
                  muted
                  preload="metadata"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    borderTopLeftRadius: '12px',
                    borderTopRightRadius: '12px',
                  }}
                />
              </div>
              <div style={{ padding: '12px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '4px' }}>
                  {video.title}
                </h3>
                <p style={{ fontSize: '13px', color: '#94a3b8', margin: 0 }}>
                  {video.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
