// pages/History.jsx
import React from 'react';
import { useSelector } from 'react-redux';

const History = () => {
  const { user } = useSelector(state => state.auth);

  if (!user) {
    return (
      <div className="p-4 text-center">
        <h2 className="text-xl font-semibold mb-4">История поиска и просмотра недоступна</h2>
        <p className="text-gray-400 mb-4">
          Чтобы посмотреть историю просмотра, войдите в аккаунт.
        </p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-6">История</h1>
      <p className="text-gray-400">Здесь будет ваша история просмотров</p>
    </div>
  );
};

export default History;