import { create } from 'zustand';
const useTaskStore = create((set) => ({
  tasks: [],
  currentTask: null,
  setTasks: (tasks) => set({ tasks }),
  setCurrentTask: (task) => set({ currentTask: task }),
  addTask: (task) => set((s) => ({ tasks: [task, ...s.tasks] })),
  updateTask: (updated) => set((s) => ({ tasks: s.tasks.map((t) => t._id === updated._id ? updated : t), currentTask: s.currentTask?._id === updated._id ? updated : s.currentTask })),
  removeTask: (id) => set((s) => ({ tasks: s.tasks.filter((t) => t._id !== id) })),
}));
export default useTaskStore;
