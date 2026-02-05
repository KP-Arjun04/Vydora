import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import config from '../config';

import {
  Box,
  Typography,
  Stack,
  IconButton,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  Button
} from '@mui/material';

import {
  WhatsappShareButton,
  WhatsappIcon,
  FacebookShareButton,
  FacebookIcon,
  TwitterShareButton,
  TwitterIcon,
  TelegramShareButton,
  TelegramIcon,
} from 'react-share';

import CloseIcon from '@mui/icons-material/Close';
import ThumbUpAltOutlinedIcon from '@mui/icons-material/ThumbUpAltOutlined';
import ThumbDownAltOutlinedIcon from '@mui/icons-material/ThumbDownAltOutlined';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';

const VideoDetail = () => {
  const { videoId } = useParams();
  const [video, setVideo] = useState(null);
  const [subscriberCount, setSubscriberCount] = useState(0);
  const [userReacted, setUserReacted] = useState(null);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [openShareModal, setOpenShareModal] = useState(false);

  useEffect(() => {
    fetchVideo();
  }, [videoId]);
  useEffect(() => {
  const recordWatchHistory = async () => {
    const token = sessionStorage.getItem('token');
    if (!token || !videoId) return;

    try {
      await axios.post(`${config.url}/api/video/history/watch/${videoId}`, null, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log('📝 Watch history recorded');
    } catch (err) {
      console.warn('❌ Failed to record history:', err);
    }
  };

  recordWatchHistory();
}, [videoId]);


  useEffect(() => {
    if (video?.channelId) {
      checkSubscription();
      fetchSubscriberCount(video.channelId);
    }
  }, [video?.channelId]);

  const fetchVideo = async () => {
    try {
      const res = await axios.get(`${config.url}/api/video/details/${videoId}`);
      setVideo(res.data);

      const token = sessionStorage.getItem('token');
      if (token) {
        const bookmarkRes = await axios.get(`${config.url}/api/video/${videoId}/isBookmarked`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setIsBookmarked(bookmarkRes.data);
      }
    } catch (err) {
      console.error('❌ Video load failed:', err);
    }
  };

  const fetchSubscriberCount = async (channelId) => {
    try {
      const res = await axios.get(`${config.url}/api/channel/subscribers/count/${channelId}`);
      setSubscriberCount(res.data);
    } catch (err) {
      console.error("❌ Couldn't fetch subscriber count", err);
      setSubscriberCount(0);
    }
  };

  const checkSubscription = async () => {
    const token = sessionStorage.getItem('token');
    if (!token || !video?.channelId) return;

    try {
      const res = await axios.get(`${config.url}/api/channel/isSubscribed/${video.channelId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setIsSubscribed(res.data);
    } catch (err) {
      console.error('🔁 Subscription check failed:', err);
    }
  };

  const handleToggleSubscription = async () => {
    const token = sessionStorage.getItem('token');
    if (!token) {
      alert("Please log in to subscribe.");
      return;
    }

    try {
      const res = await axios.post(`${config.url}/api/channel/subscribe/${video.channelId}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setIsSubscribed(prev => !prev);
      alert(res.data);
      fetchSubscriberCount(video.channelId);
    } catch (err) {
      alert("Failed to update subscription.");
      console.error(err);
    }
  };

  const handleReaction = async (liked) => {
    const token = sessionStorage.getItem('token');
    if (!token) {
      alert('User not logged in. Please log in first.');
      return;
    }

    try {
      await axios.post(
        `${config.url}/api/video/${videoId}/like`,
        { liked },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      setVideo((prev) => {
        if (!prev) return prev;

        let updatedLike = prev.likeCount;
        let updatedDislike = prev.dislikeCount;

        if (liked) {
          if (userReacted !== 'like') {
            updatedLike += 1;
            if (userReacted === 'dislike') updatedDislike = Math.max(0, updatedDislike - 1);
            setUserReacted('like');
          }
        } else {
          if (userReacted !== 'dislike') {
            updatedDislike += 1;
            if (userReacted === 'like') updatedLike = Math.max(0, updatedLike - 1);
            setUserReacted('dislike');
          }
        }

        return {
          ...prev,
          likeCount: updatedLike,
          dislikeCount: updatedDislike,
        };
      });

    } catch (err) {
      console.error('❌ Reaction error:', err.response?.data || err.message);
      alert('Failed to react to video');
    }
  };

  const handleBookmark = async () => {
    const token = sessionStorage.getItem('token');
    if (!token) {
      alert("Please log in to bookmark.");
      return;
    }

    try {
      if (isBookmarked) {
        await axios.delete(`${config.url}/api/video/${videoId}/bookmark`, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post(`${config.url}/api/video/${videoId}/bookmark`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }

      setIsBookmarked(!isBookmarked);
    } catch (err) {
      alert("Failed to update bookmark");
      console.error(err);
    }
  };

  if (!video) return <Typography color="white">Loading...</Typography>;

  const shareUrl = window.location.href;

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#0f172a',
        color: 'white',
        px: 4,
        py: 4,
        ml: { sm: '240px' },
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <Box
        sx={{
          position: 'relative',
          paddingTop: '56.25%',
          borderRadius: '10px',
          overflow: 'hidden',
        }}
      >
        <video
          src={`${config.url}/api/video/${video.id}`}
          controls
          autoPlay
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: '10px',
          }}
        />
      </Box>

      <Typography variant="h5" sx={{ mt: 2, fontWeight: 'bold' }}>
        {video.title}
      </Typography>
      <Typography variant="body1" sx={{ mt: 1, color: '#cbd5e1' }}>
        {video.description}
      </Typography>

      {/* ✅ Channel Name + Subscriber Count + Subscribe Button */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mt: 3,
          mb: 2,
          flexWrap: 'wrap',
          gap: 2
        }}
      >
        <Box>
          <Typography sx={{ fontWeight: 'bold', fontSize: '18px' }}>
            {video.channelName || 'Channel Name'}
          </Typography>
          <Typography variant="body2" sx={{ color: '#cbd5e1', fontSize: '14px' }}>
            {subscriberCount === 1
              ? '1 subscriber'
              : `${subscriberCount?.toLocaleString() || 0} subscribers`}
          </Typography>
        </Box>

        <Button
          variant={isSubscribed ? 'outlined' : 'contained'}
          sx={{
            borderRadius: '20px',
            backgroundColor: isSubscribed ? 'transparent' : 'white',
            color: isSubscribed ? 'white' : 'black',
            fontWeight: 'bold',
            textTransform: 'none',
            border: isSubscribed ? '1px solid #e2e8f0' : 'none',
            '&:hover': {
              backgroundColor: isSubscribed ? '#334155' : '#e2e8f0',
            }
          }}
          onClick={handleToggleSubscription}
        >
          {isSubscribed ? 'Subscribed' : 'Subscribe'}
        </Button>
      </Box>

      <Divider sx={{ my: 3, borderColor: '#334155' }} />

      <Stack direction="row" spacing={3} alignItems="center" flexWrap="wrap">
        <IconButton onClick={() => handleReaction(true)} sx={{ color: 'white' }}>
          <ThumbUpAltOutlinedIcon />
          <Typography sx={{ ml: 1 }}>{video.likeCount}</Typography>
        </IconButton>

        <IconButton onClick={() => handleReaction(false)} sx={{ color: 'white' }}>
          <ThumbDownAltOutlinedIcon />
          <Typography sx={{ ml: 1 }}>{video.dislikeCount}</Typography>
        </IconButton>

        <IconButton sx={{ color: 'white' }} onClick={() => setOpenShareModal(true)}>
          <ShareOutlinedIcon />
        </IconButton>

        <IconButton sx={{ color: 'white' }} onClick={handleBookmark}>
          {isBookmarked ? <BookmarkIcon /> : <BookmarkBorderOutlinedIcon />}
        </IconButton>

        <IconButton sx={{ color: 'white' }}>
          <DownloadOutlinedIcon />
        </IconButton>
      </Stack>

      <Dialog open={openShareModal} onClose={() => setOpenShareModal(false)} fullWidth maxWidth="xs">
        <DialogTitle sx={{ fontWeight: 'bold' }}>
          Share this video
          <IconButton
            onClick={() => setOpenShareModal(false)}
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-around', mb: 2 }}>
            <WhatsappShareButton url={shareUrl} title={video.title}>
              <WhatsappIcon size={40} round />
            </WhatsappShareButton>
            <FacebookShareButton url={shareUrl} quote={video.title}>
              <FacebookIcon size={40} round />
            </FacebookShareButton>
            <TwitterShareButton url={shareUrl} title={video.title}>
              <TwitterIcon size={40} round />
            </TwitterShareButton>
            <TelegramShareButton url={shareUrl} title={video.title}>
              <TelegramIcon size={40} round />
            </TelegramShareButton>
          </Box>

          <Typography sx={{ mb: 1 }}>Shareable link:</Typography>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              border: '1px solid #ccc',
              borderRadius: '6px',
              p: 1,
              mb: 2,
              overflowX: 'auto',
            }}
          >
            <Typography variant="body2" sx={{ mr: 2 }}>{shareUrl}</Typography>
            <Button onClick={() => navigator.clipboard.writeText(shareUrl)} variant="contained">
              Copy
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default VideoDetail;
