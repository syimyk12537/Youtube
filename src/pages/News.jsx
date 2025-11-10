// pages/News.jsx
import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase/config';

const News = () => {
  const [newsVideos, setNewsVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNewsVideos = async () => {
      try {
        const q = query(
          collection(db, 'videos'),
          where('category', '==', 'news')
        );
        const querySnapshot = await getDocs(q);
        const videosData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setNewsVideos(videosData);
      } catch (error) {
        console.error('Error fetching news videos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNewsVideos();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-6">Новости</h1>
      
      <div className="space-y-6">
        {newsVideos.map((news, index) => (
          <div key={news.id} className="bg-dark-secondary rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">{news.title}</h3>
            <p className="text-gray-400 text-sm mb-3">{news.channelName}</p>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span>{news.views} просмотров</span>
              <span>•</span>
              <span>{new Date(news.uploadedAt?.toDate()).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;