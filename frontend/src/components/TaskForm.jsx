import { useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';

const TaskForm = ({ onTaskAdded }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    const { user } = useContext(AuthContext);

    const onSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) {
            setError('Title is required');
            return;
        }

        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            };

            const response = await axios.post(
                '/api/tasks',
                { title, description },
                config
            );

            onTaskAdded(response.data);
            setTitle('');
            setDescription('');
            setError('');
        } catch (err) {
            setError(err.response?.data?.message || 'Error adding task');
        }
    };

    return (
        <div className="glass-panel mb-2">
            <h3 style={{ margin: 0, paddingBottom: '1rem', borderBottom: '1px solid var(--panel-border)', marginBottom: '1rem' }}>
                Create New Task
            </h3>

            {error && (
                <div style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#fca5a5', padding: '0.5rem', borderRadius: '4px', marginBottom: '1rem' }}>
                    {error}
                </div>
            )}

            <form onSubmit={onSubmit}>
                <div className="form-group">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Task title..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <textarea
                        className="form-control"
                        placeholder="Task description (optional)..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows="3"
                        style={{ resize: 'vertical' }}
                    />
                </div>
                <button type="submit" className="btn">Add Task</button>
            </form>
        </div>
    );
};

export default TaskForm;
