// components/layout/Layout.jsx
import React from 'react';
import Header from './Header'; // Импортируем Header
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header /> {/* Header теперь в Layout */}
      <div className="flex flex-1 pt-14"> {/* Добавляем padding-top для Header */}
        <Sidebar />
        <main className="flex-1 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;