import { memo, useCallback, useMemo } from 'react';
import { useTasks } from '../context/TaskContext';

const FilterButtons = memo(({ currentFilter, onFilterChange }) => {
  const { tasks, clearCompleted } = useTasks();

  const filters = useMemo(
    () => [
      { id: 'all', label: 'All' },
      { id: 'pending', label: 'Pending' },
      { id: 'completed', label: 'Completed' },
    ],
    []
  );

  const handleFilterClick = useCallback(
    (filterId) => {
      onFilterChange(filterId);
    },
    [onFilterChange]
  );

  const handleClearCompleted = useCallback(() => {
    if (window.confirm('Are you sure you want to delete all completed tasks?')) {
      clearCompleted();
    }
  }, [clearCompleted]);

  const taskCounts = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length;
    const pending = tasks.filter((task) => !task.completed).length;
    return {
      all: tasks.length,
      pending,
      completed,
    };
  }, [tasks]);

  return (
    <div className="filter-section">
      <div className="filter-buttons">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => handleFilterClick(filter.id)}
            className={`filter-button ${
              currentFilter === filter.id ? 'active' : ''
            }`}
            aria-label={`Show ${filter.label} tasks`}
            aria-pressed={currentFilter === filter.id}
          >
            <span className="filter-icon">{filter.icon}</span>
            <span className="filter-label">{filter.label}</span>
            <span className="filter-count">{taskCounts[filter.id]}</span>
          </button>
        ))}
      </div>
      {taskCounts.completed > 0 && (
        <button
          onClick={handleClearCompleted}
          className="clear-completed-button"
          aria-label="Clear all completed tasks"
        >
          Clear Completed
        </button>
      )}
    </div>
  );
});

FilterButtons.displayName = 'FilterButtons';

export default FilterButtons;
