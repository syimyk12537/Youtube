// pages/Gaming.jsx
import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase/config';
import VideoCard from '../components/video/VideoCard';

const Gaming = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGamingVideos = async () => {
      try {
        const q = query(
          collection(db, 'videos'),
          where('category', '==', 'gaming')
        );
        const querySnapshot = await getDocs(q);
        const videosData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setVideos(videosData);
      } catch (error) {
        console.error('Error fetching gaming videos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGamingVideos();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-6">Видеоигры</h1>
      
      {/* Live Streams */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Трансляции</h2>
        <div className="video-grid">
          {videos.filter(v => v.isLive).map(video => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      {/* Gaming Videos */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Рекомендовано</h2>
        <div className="video-grid">
          {videos.map(video => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Gaming;