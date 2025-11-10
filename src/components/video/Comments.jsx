// components/video/Comments.jsx
import React, { useState, useEffect } from 'react';
import { collection, addDoc, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../../firebase/config';
import { useAuth } from '../../hooks/useAuth';

const Comments = ({ videoId }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    const q = query(
      collection(db, 'comments'),
      where('videoId', '==', videoId),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const commentsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setComments(commentsData);
    });

    return () => unsubscribe();
  }, [videoId]);

  const handleSubmitComment = async (e) => {
    e.preventDefault();
    if (!user || !newComment.trim()) return;

    try {
      await addDoc(collection(db, 'comments'), {
        videoId,
        userId: user.uid,
        userEmail: user.email,
        text: newComment.trim(),
        likes: 0,
        createdAt: new Date(),
        replies: []
      });
      setNewComment('');
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold mb-4">
        Комментарии ({comments.length})
      </h3>
      
      {/* Add Comment Form */}
      {user ? (
        <form onSubmit={handleSubmitComment} className="mb-6">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Добавьте комментарий..."
            className="w-full p-3 border border-gray-300 rounded-lg resize-none"
            rows="3"
          />
          <button
            type="submit"
            className="mt-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Комментировать
          </button>
        </form>
      ) : (
        <p>Войдите, чтобы оставить комментарий</p>
      )}

      {/* Comments List */}
      <div className="space-y-4">
        {comments.map(comment => (
          <div key={comment.id} className="border-b pb-4">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-gray-300 rounded-full flex-shrink-0"></div>
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <span className="font-semibold">{comment.userEmail}</span>
                  <span className="text-gray-500 text-sm">
                    {new Date(comment.createdAt?.toDate()).toLocaleDateString()}
                  </span>
                </div>
                <p className="mt-1">{comment.text}</p>
                <div className="flex items-center space-x-4 mt-2 text-gray-500">
                  <button className="flex items-center space-x-1">
                    <span>👍</span>
                    <span>{comment.likes}</span>
                  </button>
                  <button>Ответить</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Comments;