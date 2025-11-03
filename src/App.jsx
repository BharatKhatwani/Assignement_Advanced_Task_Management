import { useState, useCallback } from 'react';
import { TaskProvider } from './context/TaskContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterButtons from './components/FilterButtons';
import ThemeToggle from './components/ThemeToggle';
import './App.css';

function AppContent() {
  const [filter, setFilter] = useState('all');
  const { theme } = useTheme();

  const handleFilterChange = useCallback((newFilter) => {
    setFilter(newFilter);
  }, []);

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <header className="app-header">
          <div className="header-content">
            <h1 className="app-title">
           
              Task Manager
            </h1>
            <ThemeToggle />
          </div>
          <p className="app-subtitle">
            Organize your tasks efficiently with drag & drop
          </p>
        </header>

        <main className="app-main">
          <TaskForm />
          <FilterButtons
            currentFilter={filter}
            onFilterChange={handleFilterChange}
          />
          <TaskList filter={filter} />
        </main>

        <footer className="app-footer">
          <p>
            Built with React • Context API • Local Storage • Drag & Drop
          </p>
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <AppContent />
      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;
