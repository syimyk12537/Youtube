// components/layout/Header.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Bars3Icon, 
  MagnifyingGlassIcon, 
  XMarkIcon,
  BellIcon,
  UserCircleIcon
} from '@heroicons/react/24/outline';
import { toggleSidebar } from '../../store/slices/uiSlice';
import SearchBar from '../common/SearchBar';
import LoginModal from '../auth/LoginModal';

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const { sidebarOpen } = useSelector(state => state.ui);

  const handleSidebarToggle = () => {
    dispatch(toggleSidebar());
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 bg-dark-primary shadow-lg z-50">
        <div className="flex items-center justify-between p-3">
          {/* Left Section - Menu and Logo */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={handleSidebarToggle}
              className="p-2 rounded-full hover:bg-dark-secondary"
            >
              <Bars3Icon className="w-6 h-6 text-white" />
            </button>
            
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">YT</span>
              </div>
              <span className="text-white font-bold text-xl hidden sm:block">YouTube</span>
            </Link>
          </div>

          {/* Center Section - Search Bar */}
          <div className="flex-1 max-w-2xl mx-4">
            <div className="hidden md:block">
              <SearchBar />
            </div>
            
            {/* Mobile Search */}
            <div className="md:hidden">
              {!isSearchOpen ? (
                <button 
                  onClick={() => setIsSearchOpen(true)}
                  className="w-full flex items-center space-x-2 bg-dark-secondary rounded-full px-4 py-2"
                >
                  <MagnifyingGlassIcon className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-400 text-sm">Поиск</span>
                </button>
              ) : (
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Введите запрос"
                    className="flex-1 bg-dark-secondary text-white border border-gray-700 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                  <button 
                    onClick={() => setIsSearchOpen(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <XMarkIcon className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Section - User Actions */}
          <div className="flex items-center space-x-3">
            <button className="p-2 rounded-full hover:bg-dark-secondary md:hidden">
              <MagnifyingGlassIcon className="w-6 h-6 text-white" />
            </button>
            
            <button className="p-2 rounded-full hover:bg-dark-secondary relative">
              <BellIcon className="w-6 h-6 text-white" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full"></span>
            </button>
            
            {user ? (
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-semibold">
                  {user.email?.charAt(0).toUpperCase()}
                </span>
              </div>
            ) : (
              <button 
                onClick={() => setIsLoginModalOpen(true)}
                className="flex items-center space-x-1 p-2 rounded border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white transition-colors"
              >
                <UserCircleIcon className="w-5 h-5" />
                <span className="hidden sm:block text-sm">Войти</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Search Full Screen */}
        {isSearchOpen && (
          <div className="md:hidden fixed inset-0 bg-dark-primary z-50 p-4">
            <div className="flex items-center space-x-2 mb-4">
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="p-2"
              >
                <XMarkIcon className="w-6 h-6 text-white" />
              </button>
              <input
                type="text"
                placeholder="Введите запрос"
                className="flex-1 bg-dark-secondary text-white border border-gray-700 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-blue-500"
                autoFocus
              />
            </div>
            {/* Здесь могут быть популярные поисковые запросы */}
          </div>
        )}
      </header>

      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
    </>
  );
};

export default Header;