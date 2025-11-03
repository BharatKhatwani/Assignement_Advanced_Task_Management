import { memo, useCallback } from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { useTasks } from '../context/TaskContext';

const TaskItem = memo(({ task, index }) => {
  const { toggleTask, deleteTask } = useTasks();

  const handleToggle = useCallback(() => {
    toggleTask(task.id);
  }, [task.id, toggleTask]);

  const handleDelete = useCallback(() => {
    deleteTask(task.id);
  }, [task.id, deleteTask]);

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`task-item ${task.completed ? 'completed' : ''} ${
            snapshot.isDragging ? 'dragging' : ''
          }`}
        >
          <div className="task-content">
            <div className="drag-handle" aria-label="Drag handle">
              <span>⋮⋮</span>
            </div>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={handleToggle}
              className="task-checkbox"
              id={`task-${task.id}`}
              aria-label={`Mark task "${task.text}" as ${
                task.completed ? 'incomplete' : 'complete'
              }`}
            />
            <label htmlFor={`task-${task.id}`} className="task-text">
              {task.text}
            </label>
          </div>
          <button
            onClick={handleDelete}
            className="delete-button"
            aria-label={`Delete task "${task.text}"`}
          >
            <span className="delete-icon">×</span>
          </button>
        </div>
      )}
    </Draggable>
  );
});

TaskItem.displayName = 'TaskItem';

export default TaskItem;
