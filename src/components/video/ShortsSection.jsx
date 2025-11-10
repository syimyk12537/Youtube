// components/video/ShortsSection.jsx
import React from 'react';

const ShortsSection = () => {
  const shorts = [
    { id: 1, title: 'Марк Белотырёва...', views: '45 млн просмотров', thumbnail: 'https://picsum.photos/200/350' },
    { id: 2, title: 'Огузок с Катей даль...', views: '3 млн просмотров', thumbnail: 'https://picsum.photos/200/350' },
    { id: 3, title: 'СДЕЛАЛИ ДВОЙНИК...', views: '15 млн просмотров', thumbnail: 'https://picsum.photos/200/350' },
  ];

  return (
    <section className="mb-8">
      <h2 className="text-xl font-semibold mb-4">Shorts</h2>
      <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
        {shorts.map(short => (
          <div key={short.id} className="flex-shrink-0 w-32">
            <div className="bg-dark-secondary rounded-lg overflow-hidden">
              <img 
                src={short.thumbnail} 
                alt={short.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-2">
                <h3 className="text-sm font-medium line-clamp-2 mb-1">
                  {short.title}
                </h3>
                <p className="text-xs text-gray-400">{short.views}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShortsSection;