import { Card, CardContent, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';

const VideoCard = ({ video }) => {
  const navigate = useNavigate();
  const videoRef = useRef();
  const [duration, setDuration] = useState('');
  const [posterUrl, setPosterUrl] = useState('/default-thumbnail.jpg'); // Add your fallback image in public folder

  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      const handleLoaded = () => {
        const mins = Math.floor(v.duration / 60);
        const secs = Math.floor(v.duration % 60).toString().padStart(2, '0');
        setDuration(`${mins}:${secs}`);
      };

      const handleError = () => {
        console.error("❌ Video failed to load, using fallback");
        v.style.display = 'none'; // Hide broken video
        setPosterUrl('/default-thumbnail.jpg'); // fallback to placeholder
      };

      v.addEventListener('loadedmetadata', handleLoaded);
      v.addEventListener('error', handleError);
      return () => {
        v.removeEventListener('loadedmetadata', handleLoaded);
        v.removeEventListener('error', handleError);
      };
    }
  }, []);

  return (
    <Card
      sx={{
        backgroundColor: '#1e293b',
        color: 'white',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: 3,
        cursor: 'pointer',
        transition: 'transform 0.2s',
        '&:hover': { transform: 'scale(1.02)' }
      }}
      onClick={() => navigate(`/video/${video.id}`)}
    >
      <Box sx={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', backgroundColor: '#000' }}>
        <video
          ref={videoRef}
          src={`http://localhost:8080/api/video/${video.id}`}
          preload="metadata"
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            backgroundColor: '#000',
          }}
        />
        {posterUrl && (
          <img
            src={posterUrl}
            alt="Fallback Thumbnail"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              zIndex: 1,
              display: videoRef.current?.videoHeight ? 'none' : 'block',
            }}
          />
        )}
        {duration && (
          <Typography
            sx={{
              position: 'absolute',
              bottom: 8,
              right: 8,
              backgroundColor: 'rgba(0,0,0,0.6)',
              color: '#fff',
              borderRadius: '4px',
              px: 1,
              fontSize: '12px',
              zIndex: 2
            }}
          >
            {duration}
          </Typography>
        )}
      </Box>

      <CardContent>
        <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
          {video.title}
        </Typography>
        <Typography variant="body2" sx={{ color: '#94a3b8' }}>
          {video.description}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default VideoCard;
