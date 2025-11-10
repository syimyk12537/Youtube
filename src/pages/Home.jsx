// pages/Home.jsx
import React, { useEffect, useState } from 'react';
import { collection, getDocs, orderBy, limit, query } from 'firebase/firestore';
import { db } from '../firebase/config';
import VideoCard from '../components/video/VideoCard';
import ShortsSection from '../components/video/ShortsSection';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        // Mock данные как на скриншоте
        const mockVideos = [
          {
            id: '1',
            title: 'ПОЛОЖЕНИЕ БИШКЕК',
            thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=225&fit=crop',
            channelName: 'ОБОЖАЮ',
            views: 121000,
            duration: '15:30',
            uploadedAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 день назад
            description: 'Бишкек. Международный выпуск: 03/09/2020'
          },
          {
            id: '2',
            title: 'ХАН АТА-ти АПАЧИ | ДРАКА АКАНАЯ | КОНФЛИКТ МАТЕМАТИКА | 2 СЕРИЯ',
            thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=225&fit=crop',
            channelName: 'Тел.: (+7) 495 00 000',
            views: 85000,
            duration: '17:31',
            uploadedAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 часов назад
            description: '17:31:00, просмотров'
          },
          {
            id: '3',
            title: 'Кухня | Сезон 3 | Серия 46 - 50',
            thumbnail: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=225&fit=crop',
            channelName: 'Период реализовательный',
            views: 28000000,
            duration: '45:20',
            uploadedAt: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000), // 4 месяца назад
            description: '28 млн просмотров'
          },
          {
            id: '4',
            title: 'Лучшие моменты ВСЕХ МАТЧЕЙ 22 сентября!',
            thumbnail: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=225&fit=crop',
            channelName: 'MLB',
            views: 19000,
            duration: '10:45',
            uploadedAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
          },
          {
            id: '5',
            title: 'VALORANT Champions Paris - Group Stage – Day 1',
            thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=225&fit=crop',
            channelName: 'VALORANT Champions Tour',
            views: 12000000,
            duration: '2:15:30',
            uploadedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
          },
          {
            id: '6',
            title: 'Miley Cyrus - Secrets (Official Video) ft. Lindsey Buckingham',
            thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=225&fit=crop',
            channelName: 'Miley Cyrus',
            views: 1200000,
            duration: '4:15',
            uploadedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
          }
        ];
        
        setVideos(mockVideos);
      } catch (error) {
        console.error('Error fetching videos:', error);
        setError('Ошибка загрузки видео. Используются демо-данные.');
        setVideos(getMockVideos());
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  const getMockVideos = () => {
    return [
      {
        id: '1',
        title: 'ПОЛОЖЕНИЕ БИШКЕК',
        thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=225&fit=crop',
        channelName: 'ОБОЖАЮ',
        views: 121000,
        duration: '15:30',
        uploadedAt: new Date(),
        description: 'Бишкек. Международный выпуск: 03/09/2020'
      }
    ];
  };

  // Функция для форматирования чисел с пробелами
  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6 bg-dark-primary min-h-screen">
      {error && (
        <div className="bg-yellow-900 text-yellow-200 p-4 rounded-lg">
          {error}
        </div>
      )}
      
     

      
      
      {/* Recommended Videos Grid */}
      <section>
        <h2 className="text-xl font-semibold mb-4 text-white">Рекомендовано</h2>
        <div className="video-grid">
          {videos.map(video => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      {/* Trending Section */}
      <section className="mt-8">
        <h2 className="text-xl font-semibold mb-4 text-white">В тренде</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {videos.slice(0, 6).map(video => (
            <div key={video.id} className="bg-dark-secondary rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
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
              <div className="p-4">
                <h3 className="font-semibold text-white line-clamp-2 mb-2">
                  {video.title}
                </h3>
                <p className="text-gray-400 text-sm mb-1">{video.channelName}</p>
                <div className="flex text-sm text-gray-500">
                  <span>{formatNumber(video.views)} просмотров</span>
                  <span className="mx-1">•</span>
                  <span>1 день назад</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
       {/* Featured Video Section - как на скриншоте */}
      <section className="bg-dark-secondary rounded-lg p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Основное видео */}
          <div className="lg:w-2/3">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=450&fit=crop"
                alt="ПОЛОЖЕНИЕ БИШКЕК"
                className="w-full h-64 lg:h-96 object-cover rounded-lg"
              />
              <div className="absolute bottom-4 left-4 bg-black bg-opacity-70 text-white px-3 py-1 rounded text-sm">
                15:30
              </div>
            </div>
          </div>
          
          {/* Информация о видео */}
          <div className="lg:w-1/3">
            <h1 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              ПОЛОЖЕНИЕ<br />БИШКЕК
            </h1>
            
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-semibold text-gray-300 mb-2">ОБОЖАЮ</h2>
                <div className="text-gray-400 space-y-1">
                  <p className="text-lg">Бишкек. Международный выпуск:</p>
                  <p className="text-sm">03/09/2020</p>
                  <p className="text-red-400 font-semibold">{formatNumber(121)} тыс. просмотров - 1 день назад</p>
                </div>
              </div>
              
              <div className="border-t border-gray-600 pt-4">
                <h3 className="text-lg font-semibold text-white mb-2">
                  ХАН АТА-ти АПАЧИ | ДРАКА АКАНАЯ | КОНФЛИКТ МАТЕМАТИКА | 2 СЕРИЯ
                </h3>
                <p className="text-gray-400 text-sm">тел.: (+7) 495 00 000</p>
                <p className="text-gray-400 text-sm">17:31:00, просмотров - 5 часов назад</p>
              </div>
              
              <div className="border-t border-gray-600 pt-4">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Кухня | Сезон 3 | Серия 46 - 50
                </h3>
                <p className="text-gray-400 text-sm">период реализовательный</p>
                <p className="text-gray-400 text-sm">{formatNumber(28)} млн просмотров - 4 месяцев назад</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;