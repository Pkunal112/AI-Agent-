import React, { useState } from 'react';

interface Task {
  _id: string;
  title: string;
  description: string;
  completed: boolean;
}

interface TaskItemProps {
  task: Task;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, updateTask, deleteTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);

  const handleUpdate = () => {
    updateTask({ ...task, title, description });
    setIsEditing(false);
  };

  const handleToggleComplete = () => {
    updateTask({ ...task, completed: !task.completed });
  };

  return (
    <div className={`p-4 mb-2 border rounded ${task.completed ? 'bg-green-100' : 'bg-white'}`}>
      {isEditing ? (
        <div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 mb-2 border border-gray-300 rounded"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2 mb-2 border border-gray-300 rounded"
          />
          <button onClick={handleUpdate} className="bg-green-500 text-white px-4 py-2 rounded mr-2">
            Save
          </button>
          <button onClick={() => setIsEditing(false)} className="bg-gray-500 text-white px-4 py-2 rounded">
            Cancel
          </button>
        </div>
      ) : (
        <div>
          <h3 className={`text-lg font-bold ${task.completed ? 'line-through' : ''}`}>{task.title}</h3>
          <p className="mb-2">{task.description}</p>
          <div className="flex items-center mb-2">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={handleToggleComplete}
              className="mr-2"
            />
            <label>Completed</label>
          </div>
          <button onClick={() => setIsEditing(true)} className="bg-yellow-500 text-white px-4 py-2 rounded mr-2">
            Edit
          </button>
          <button onClick={() => deleteTask(task._id)} className="bg-red-500 text-white px-4 py-2 rounded">
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default TaskItem;
