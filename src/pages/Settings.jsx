// pages/Settings.jsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setTheme } from '../store/slices/uiSlice';

const Settings = () => {
  const dispatch = useDispatch();
  const { theme } = useSelector(state => state.ui);
  const { user } = useSelector(state => state.auth);

  const handleThemeChange = (newTheme) => {
    dispatch(setTheme(newTheme));
  };

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Настройки</h1>

      {/* Theme Settings */}
      <section className="bg-dark-secondary rounded-lg p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Внешний вид</h2>
        <div className="flex space-x-4">
          <button
            onClick={() => handleThemeChange('dark')}
            className={`px-4 py-2 rounded ${
              theme === 'dark' ? 'bg-red-600' : 'bg-gray-700'
            }`}
          >
            Темная тема
          </button>
          <button
            onClick={() => handleThemeChange('light')}
            className={`px-4 py-2 rounded ${
              theme === 'light' ? 'bg-red-600' : 'bg-gray-700'
            }`}
          >
            Светлая тема
          </button>
        </div>
      </section>

      {/* Account Settings */}
      <section className="bg-dark-secondary rounded-lg p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Аккаунт</h2>
        <div className="space-y-4">
          <div>
            <p className="text-gray-400">Вы вошли как:</p>
            <p className="font-semibold">{user?.email}</p>
          </div>
          <button className="bg-red-600 px-4 py-2 rounded hover:bg-red-700">
            Выйти из аккаунта
          </button>
        </div>
      </section>

      {/* Privacy Settings */}
      <section className="bg-dark-secondary rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">Конфиденциальность</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span>Показывать подписки</span>
            <input type="checkbox" defaultChecked />
          </div>
          <div className="flex justify-between items-center">
            <span>Разрешить упоминания</span>
            <input type="checkbox" defaultChecked />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Settings;