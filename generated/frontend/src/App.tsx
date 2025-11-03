import React, { useState, useEffect } from 'react';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import Header from './Header';
import axios from 'axios';

interface Task {
  _id: string;
  title: string;
  description: string;
  completed: boolean;
}

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      fetchTasks();
    }
  }, [token]);

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/tasks`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(response.data);
    } catch (err) {
      setError('Failed to fetch tasks');
    }
    setLoading(false);
  };

  const addTask = async (task: { title: string; description: string; completed?: boolean }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/tasks`, task, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks([...tasks, response.data]);
    } catch (err) {
      setError('Failed to add task');
    }
  };

  const updateTask = async (updatedTask: Task) => {
    try {
      await axios.put(`${API_BASE_URL}/tasks/${updatedTask._id}`, updatedTask, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const updatedTasks = tasks.map(task => task._id === updatedTask._id ? updatedTask : task);
      setTasks(updatedTasks);
    } catch (err) {
      setError('Failed to update task');
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await axios.delete(`${API_BASE_URL}/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const filteredTasks = tasks.filter(task => task._id !== id);
      setTasks(filteredTasks);
    } catch (err) {
      setError('Failed to delete task');
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, { email, password });
      setToken(response.data.token);
      localStorage.setItem('token', response.data.token);
      fetchTasks();
    } catch (err) {
      setError('Login failed');
    }
  };

  const register = async (username: string, email: string, password: string) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/register`, { username, email, password });
      setToken(response.data.token);
      localStorage.setItem('token', response.data.token);
      fetchTasks();
    } catch (err) {
      setError('Registration failed');
    }
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem('token');
    setTasks([]);
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
          <h1 className="text-2xl font-bold mb-6 text-center">Task Manager</h1>
          {error && <p className="text-red-500 mb-4">{error}</p>}
          <AuthForm onLogin={login} onRegister={register} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header logout={logout} />
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {error && <p className="text-red-500 mb-4">{error}</p>}
          <TaskForm addTask={addTask} />
          {loading ? (
            <p className="text-center mt-4">Loading tasks...</p>
          ) : (
            <TaskList tasks={tasks} updateTask={updateTask} deleteTask={deleteTask} />
          )}
        </div>
      </main>
    </div>
  );
}

function AuthForm({ onLogin, onRegister }: { onLogin: (email: string, password: string) => void; onRegister: (username: string, email: string, password: string) => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      onLogin(formData.email, formData.password);
    } else {
      onRegister(formData.username, formData.email, formData.password);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handleSubmit}>
      {!isLogin && (
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
            Username
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            id="username"
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required={!isLogin}
          />
        </div>
      )}
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
          Email
        </label>
        <input
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-6">
        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
          Password
        </label>
        <input
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
          id="password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />
      </div>
      <div className="flex items-center justify-between">
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          type="submit"
        >
          {isLogin ? 'Sign In' : 'Sign Up'}
        </button>
        <button
          className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800"
          type="button"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? 'Need an account?' : 'Already have an account?'}
        </button>
      </div>
    </form>
  );
}

export default App;
