import api from './api';
export const getTasks = (projectId) => api.get(`/projects/${projectId}/tasks`);
export const getMyTasks = () => api.get('/tasks/my');
export const getTask = (id) => api.get(`/tasks/${id}`);
export const createTask = (data) => api.post('/tasks', data);
export const updateTask = (id, data) => api.put(`/tasks/${id}`, data);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);
export const addComment = (id, data) => api.post(`/tasks/${id}/comments`, data);
export const deleteComment = (taskId, commentId) => api.delete(`/tasks/${taskId}/comments/${commentId}`);
