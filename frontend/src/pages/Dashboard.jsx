import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchTasks = async () => {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                const response = await axios.get('/api/tasks', config);
                setTasks(response.data);
            } catch (err) {
                setError('Error fetching tasks');
                if (err.response?.status === 401) {
                    logout();
                    navigate('/login');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchTasks();
    }, [user, navigate, logout]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleTaskAdded = (newTask) => {
        setTasks([newTask, ...tasks]);
    };

    const handleTaskUpdate = (updatedTask) => {
        setTasks(tasks.map((task) => (task._id === updatedTask._id ? updatedTask : task)));
    };

    const handleTaskDelete = (taskId) => {
        setTasks(tasks.filter((task) => task._id !== taskId));
    };

    const pendingTasks = tasks.filter((task) => !task.completed);
    const completedTasks = tasks.filter((task) => task.completed);

    if (loading) {
        return (
            <div className="container" style={{ textAlign: 'center', marginTop: '5rem' }}>
                <h2>Loading tasks...</h2>
            </div>
        );
    }

    return (
        <div className="container">
            <header className="header">
                <div className="logo">Task Manager</div>
                <div className="nav-links">
                    <span style={{ fontWeight: 500 }}>Welcome, {user && user.username}</span>
                    <button className="btn btn-danger" onClick={handleLogout} style={{ padding: '0.5rem 1rem' }}>
                        Logout
                    </button>
                </div>
            </header>

            {error && (
                <div style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#fca5a5', padding: '0.75rem', borderRadius: '8px', marginBottom: '1rem' }}>
                    {error}
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '2rem' }}>
                <div>
                    <TaskForm onTaskAdded={handleTaskAdded} />
                </div>
            </div>

            <div className="section-title">
                <span>🕒</span> Pending Tasks ({pendingTasks.length})
            </div>
            {pendingTasks.length === 0 ? (
                <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>No pending tasks to display.</p>
            ) : (
                <div className="task-grid">
                    {pendingTasks.map((task) => (
                        <TaskItem
                            key={task._id}
                            task={task}
                            onTaskUpdate={handleTaskUpdate}
                            onTaskDelete={handleTaskDelete}
                        />
                    ))}
                </div>
            )}

            {completedTasks.length > 0 && (
                <>
                    <div className="section-title">
                        <span>✅</span> Completed Tasks ({completedTasks.length})
                    </div>
                    <div className="task-grid" style={{ opacity: 0.8 }}>
                        {completedTasks.map((task) => (
                            <TaskItem
                                key={task._id}
                                task={task}
                                onTaskUpdate={handleTaskUpdate}
                                onTaskDelete={handleTaskDelete}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default Dashboard;
