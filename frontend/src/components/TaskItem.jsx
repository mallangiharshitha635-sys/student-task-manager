import { useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const TaskItem = ({ task, onTaskUpdate, onTaskDelete }) => {
    const { user } = useContext(AuthContext);
    const [isDeleting, setIsDeleting] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);

    const toggleCompleted = async () => {
        try {
            setIsUpdating(true);
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            const response = await axios.put(
                `/api/tasks/${task._id}`,
                { completed: !task.completed },
                config
            );

            onTaskUpdate(response.data);
        } catch (err) {
            console.error(err);
        } finally {
            setIsUpdating(false);
        }
    };

    const deleteTask = async () => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;

        try {
            setIsDeleting(true);
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            await axios.delete(`/api/tasks/${task._id}`, config);
            onTaskDelete(task._id);
        } catch (err) {
            console.error(err);
            setIsDeleting(false);
        }
    };

    return (
        <div className={`task-item ${task.completed ? 'task-completed' : ''}`}>
            <div className="task-content">
                <h3>{task.title}</h3>
                {task.description && <p>{task.description}</p>}
                <div style={{ marginTop: '0.5rem' }}>
                    <span className={`status-badge ${task.completed ? 'badge-completed' : 'badge-pending'}`}>
                        {task.completed ? 'Completed' : 'Pending'}
                    </span>
                    <span style={{ marginLeft: '1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        {new Date(task.createdAt).toLocaleDateString()}
                    </span>
                </div>
            </div>

            <div className="task-actions">
                <button
                    className="btn btn-success"
                    onClick={toggleCompleted}
                    disabled={isUpdating}
                >
                    {task.completed ? 'Undo' : 'Complete'}
                </button>
                <button
                    className="btn btn-danger"
                    onClick={deleteTask}
                    disabled={isDeleting}
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default TaskItem;
