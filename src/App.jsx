// App.jsx
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setTheme } from './store/slices/uiSlice';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Trending from './pages/Trending';
import Subscriptions from './pages/Subscriptions';
import Library from './pages/Library';
import History from './pages/History';
import Gaming from './pages/Gaming';
import News from './pages/News';
import Courses from './pages/Courses';
import Settings from './pages/Settings';

function App() {
  const dispatch = useDispatch();
  const { theme } = useSelector(state => state.ui);

  useEffect(() => {
    // Установка темы по умолчанию
    dispatch(setTheme('dark'));
  }, [dispatch]);

  return (
    <Router>
      <div className={theme}>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/trending" element={<Trending />} />
            <Route path="/subscriptions" element={<Subscriptions />} />
            <Route path="/library" element={<Library />} />
            <Route path="/history" element={<History />} />
            <Route path="/gaming" element={<Gaming />} />
            <Route path="/news" element={<News />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </div>
    </Router>
  );
}

export default App;