// components/layout/Sidebar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  HomeIcon, 
  FireIcon, 
  VideoCameraIcon,
  BookmarkIcon,
  ClockIcon,
  MusicalNoteIcon,
  TrophyIcon,
  AcademicCapIcon,
  CogIcon,
  NewspaperIcon // Добавляем этот импорт
} from '@heroicons/react/24/outline';

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { path: '/', icon: HomeIcon, label: 'Главная' },
    { path: '/trending', icon: FireIcon, label: 'В тренде' },
    { path: '/subscriptions', icon: VideoCameraIcon, label: 'Подписки' },
    { path: '/library', icon: BookmarkIcon, label: 'Библиотека' },
    { path: '/history', icon: ClockIcon, label: 'История' },
    { path: '/music', icon: MusicalNoteIcon, label: 'Музыка' },
    { path: '/gaming', icon: TrophyIcon, label: 'Видеоигры' },
    { path: '/news', icon: NewspaperIcon, label: 'Новости' }, // Теперь NewspaperIcon определен
    { path: '/courses', icon: AcademicCapIcon, label: 'Курсы' },
    { path: '/settings', icon: CogIcon, label: 'Настройки' }
  ];

  return (
    <aside className="w-64 bg-dark-secondary shadow-lg hidden md:block">
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-gray-800 text-red-600' 
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;