import { useEffect, useState } from 'react';
import axios from 'axios';
import config from '../config';
import {
  Box,
  Typography,
  Card,
  CardContent,
  useMediaQuery,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const navigate = useNavigate();
  const isSmallScreen = useMediaQuery('(max-width: 600px)');

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const fetchBookmarks = async () => {
    const token = sessionStorage.getItem('token');
    try {
      const response = await axios.get(`${config.url}/api/video/bookmarks`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBookmarks(response.data);
    } catch (err) {
      console.error('❌ Failed to load bookmarks:', err);
    }
  };

  return (
    <Box
  sx={{
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    width: '100vw',
    overflowX: 'hidden',
    backgroundColor: '#0f172a',
    padding: '10px',
    paddingLeft: { xs: '16px', sm: '260px' }, // match SideNav
    paddingTop: '80px', // ✅ push content below navbar
    boxSizing: 'border-box',
  }}
>

    
      <Typography
    variant="h4"
    sx={{
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '24px',
    }}
  >
    My Bookmarked Videos
  </Typography>

  {bookmarks.length === 0 ? (
    <Typography sx={{ color: 'white' }}>No bookmarks yet.</Typography>
  ) : (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '24px',
        justifyContent: 'flex-start',
      }}
    >
      {bookmarks.map((video) => (
        <Card
          key={video.id}
          sx={{
            width: '280px',
            backgroundColor: '#1e293b',
            color: 'white',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'transform 0.2s',
            '&:hover': { transform: 'scale(1.03)' },
          }}
          onClick={() => navigate(`/video/${video.id}`)}
        >
          <Box sx={{ height: '160px', position: 'relative' }}>
            <video
              src={`${config.url}/api/video/${video.id}`}
              muted
              preload="metadata"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                backgroundColor: 'black',
                borderTopLeftRadius: '12px',
                borderTopRightRadius: '12px',
              }}
              onMouseOver={(e) => e.target.play()}
              onMouseOut={(e) => {
                e.target.pause();
                e.target.currentTime = 0;
              }}
            />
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
      ))}
    </Box>
  )}
</Box>
     
  );
};

export default Bookmarks;
