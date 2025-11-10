// components/video/VideoCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { formatViews, formatTimeAgo } from '../../utils/format';

const VideoCard = ({ video }) => {
  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  return (
    <div className="bg-dark-secondary rounded-lg overflow-hidden hover:shadow-lg transition-shadow border border-gray-700">
      <Link to={`/watch/${video.id}`}>
        <div className="relative">
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-48 object-cover"
          />
          <span className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1 rounded">
            {video.duration}
          </span>
        </div>
      </Link>
      
      <div className="p-4">
        <Link to={`/watch/${video.id}`}>
          <h3 className="font-semibold text-white line-clamp-2 mb-2 hover:text-red-400 transition-colors">
            {video.title}
          </h3>
        </Link>
        
        <Link to={`/channel/${video.channelId}`}>
          <p className="text-gray-400 text-sm mb-1 hover:text-white transition-colors">
            {video.channelName}
          </p>
        </Link>
        
        {video.description && (
          <p className="text-gray-500 text-sm mb-2 line-clamp-1">
            {video.description}
          </p>
        )}
        
        <div className="flex text-sm text-gray-500">
          <span>{formatNumber(video.views)} просмотров</span>
          <span className="mx-1">•</span>
          <span>{formatTimeAgo(video.uploadedAt)}</span>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;