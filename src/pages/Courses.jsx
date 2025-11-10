// pages/Courses.jsx
import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase/config';

const Courses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const q = query(
          collection(db, 'videos'),
          where('category', '==', 'courses')
        );
        const querySnapshot = await getDocs(q);
        const coursesData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setCourses(coursesData);
      } catch (error) {
        console.error('Error fetching courses:', error);
      }
    };

    fetchCourses();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-6">Курсы</h1>
      
      <div className="space-y-6">
        {courses.map(course => (
          <div key={course.id} className="bg-dark-secondary rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-2 text-red-600">
              {course.title}
            </h3>
            <p className="text-gray-400 mb-4">{course.description}</p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">{course.channelName}</span>
              <button className="bg-red-600 px-4 py-2 rounded hover:bg-red-700">
                Весь курс
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;