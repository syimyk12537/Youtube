// utils/format.js
export const formatViews = (views) => {
  if (views >= 1000000) {
    return `${(views / 1000000).toFixed(1)} млн просмотров`;
  } else if (views >= 1000) {
    return `${(views / 1000).toFixed(1)} тыс. просмотров`;
  }
  return `${views} просмотров`;
};

export const formatTimeAgo = (date) => {
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);
  
  if (diffInSeconds < 60) return 'только что';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} мин. назад`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} ч. назад`;
  if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)} дн. назад`;
  if (diffInSeconds < 31536000) return `${Math.floor(diffInSeconds / 2592000)} мес. назад`;
  
  return date.toLocaleDateString();
};

export const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
};