import React, { useEffect, useState } from 'react';
import axios from 'axios';
import config from '../config';
import { Typography } from '@mui/material';

const SubscriptionCount = ({ channelId }) => {
  const [subscriberCount, setSubscriberCount] = useState(null);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await axios.get(`${config.url}/api/subscription/count/${channelId}`);
        setSubscriberCount(res.data);
      } catch (err) {
        console.error("Failed to load subscriber count", err);
        setSubscriberCount(0);
      }
    };

    if (channelId) fetchCount();
  }, [channelId]);

  const formatCountText = () => {
    if (subscriberCount === 1) return '1 subscriber';
    if (subscriberCount === 0) return 'No subscribers';
    return `${subscriberCount.toLocaleString()} subscribers`;
  };

  return (
    <Typography variant="body2" sx={{ color: '#cbd5e1', fontSize: '14px' }}>
      {subscriberCount !== null ? formatCountText() : 'Loading...'}
    </Typography>
  );
};

export default SubscriptionCount;
