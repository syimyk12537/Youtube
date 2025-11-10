// pages/Library.jsx
import React from 'react';
import { useSelector } from 'react-redux';

const Library = () => {
  const { user } = useSelector(state => state.auth);

  if (!user) {
    return (
      <div className="p-4 text-center">
        <h2 className="text-xl font-semibold mb-4">Войдите в аккаунт</h2>
        <p className="text-gray-400">
          Здесь вы увидите сохраненные видео и те, которые вам понравились.
        </p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-6">Библиотека</h1>
      <p className="text-gray-400">Здесь будут ваши сохраненные видео</p>
    </div>
  );
};

export default Library;