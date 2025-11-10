// components/video/VideoPlayer.jsx
import React, { useRef, useState } from 'react';

const VideoPlayer = ({ video }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    setCurrentTime(videoRef.current?.currentTime || 0);
  };

  const handleLoadedMetadata = () => {
    setDuration(videoRef.current?.duration || 0);
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-black rounded-lg overflow-hidden">
      <div className="relative aspect-video">
        <video
          ref={videoRef}
          src={video.videoUrl}
          className="w-full h-full"
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onClick={togglePlay}
        />
        
        {/* Video Controls */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={togglePlay}
              className="text-white hover:text-gray-300"
            >
              {isPlaying ? '❚❚' : '▶'}
            </button>
            
            <div className="flex-1 bg-gray-600 rounded-full h-1">
              <div 
                className="bg-red-600 h-1 rounded-full"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              ></div>
            </div>
            
            <span className="text-white text-sm">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <h1 className="text-xl font-bold mb-2">{video.title}</h1>
        <div className="flex items-center justify-between text-gray-400 text-sm">
          <span>{video.views} просмотров</span>
          <div className="flex space-x-4">
            <button className="flex items-center space-x-1 hover:text-white">
              <span>👍</span>
              <span>{video.likes}</span>
            </button>
            <button className="flex items-center space-x-1 hover:text-white">
              <span>👎</span>
            </button>
            <button className="hover:text-white">📤 Поделиться</button>
            <button className="hover:text-white">💾 Сохранить</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;