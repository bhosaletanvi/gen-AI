```jsx
import React from 'react';
import { useState, useEffect } from 'react';

import TaskList from '../components/TaskList';
import ThemeSwitcher from '../components/ThemeSwitcher';

const Home = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch('/api/tasks');
        const data = await response.json();
        setTasks(data);
      } catch (error) {
        console.error('Error fetching tasks:', error);
      }
    };

    fetchTasks();
  }, []);

  return (
    <div className="home">
      <h1>To-Do List</h1>
      <ThemeSwitcher />
      <TaskList tasks={tasks} />
    </div>
  );
};

export default Home;
```