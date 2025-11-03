import { useState, useCallback, memo } from 'react';
import { useTasks } from '../context/TaskContext';

const TaskForm = memo(() => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');
  const { addTask } = useTasks();

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      
      // Form validation - prevent empty tasks
      const trimmedValue = inputValue.trim();
      if (!trimmedValue) {
        setError('Task cannot be empty!');
        return;
      }

      if (trimmedValue.length < 3) {
        setError('Task must be at least 3 characters long!');
        return;
      }

      // Add task and reset form
      addTask(trimmedValue);
      setInputValue('');
      setError('');
    },
    [inputValue, addTask]
  );

  const handleInputChange = useCallback((e) => {
    setInputValue(e.target.value);
    if (error) setError(''); // Clear error when user starts typing
  }, [error]);

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Add a new task..."
          className={`task-input ${error ? 'error' : ''}`}
          aria-label="New task input"
          aria-invalid={!!error}
        />
        <button type="submit" className="add-button" aria-label="Add task">
          <span className="add-icon">+</span>
          Add Task
        </button>
      </div>
      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}
    </form>
  );
});

TaskForm.displayName = 'TaskForm';

export default TaskForm;
