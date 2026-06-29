```jsx
import React, { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import ThemeSwitcher from './components/ThemeSwitcher';

function App() {
  const [tasks, setTasks] = useState([]);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    // Fetch tasks and themes
    fetch('/api/tasks')
      .then(response => response.json())
      .then(data => setTasks(data.tasks));

    fetch('/api/themes')
      .then(response => response.json())
      .then(data => setThemes(data.themes));
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className={`App ${theme}`}>
      <header>
        <h1>Todo App</h1>
        <ThemeSwitcher theme={theme} onToggleTheme={toggleTheme} />
      </header>
      <main>
        <TaskList tasks={tasks} />
      </main>
    </div>
  );
}

export default App;
```