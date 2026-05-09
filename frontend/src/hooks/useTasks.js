import { useState, useCallback } from 'react';
import * as taskService from '../services/taskService';
import useTaskStore from '../store/taskStore';
export const useTasks = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { tasks, setTasks, addTask, updateTask, removeTask, setCurrentTask } = useTaskStore();
  const fetchTasks = useCallback(async (projectId) => {
    setLoading(true);
    try {
      const res = await taskService.getTasks(projectId);
      setTasks(res.data.data);
    } catch (e) { setError(e.response?.data?.message || 'Failed to fetch tasks'); }
    finally { setLoading(false); }
  }, []);
  const fetchMyTasks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await taskService.getMyTasks();
      setTasks(res.data.data);
    } catch (e) { setError(e.response?.data?.message || 'Failed to fetch tasks'); }
    finally { setLoading(false); }
  }, []);
  const fetchTask = useCallback(async (id) => {
    setLoading(true);
    try {
      const res = await taskService.getTask(id);
      setCurrentTask(res.data.data);
      return res.data.data;
    } catch (e) { setError(e.response?.data?.message || 'Failed to fetch task'); }
    finally { setLoading(false); }
  }, []);
  const createTask = async (data) => {
    const res = await taskService.createTask(data);
    addTask(res.data.data);
    return res.data.data;
  };
  const editTask = async (id, data) => {
    const res = await taskService.updateTask(id, data);
    updateTask(res.data.data);
    return res.data.data;
  };
  const deleteTask = async (id) => {
    await taskService.deleteTask(id);
    removeTask(id);
  };
  return { tasks, loading, error, fetchTasks, fetchMyTasks, fetchTask, createTask, editTask, deleteTask };
};
