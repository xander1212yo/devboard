import { create } from 'zustand';
const useProjectStore = create((set) => ({
  projects: [],
  currentProject: null,
  setProjects: (projects) => set({ projects }),
  setCurrentProject: (project) => set({ currentProject: project }),
  addProject: (project) => set((s) => ({ projects: [project, ...s.projects] })),
  updateProject: (updated) => set((s) => ({ projects: s.projects.map((p) => p._id === updated._id ? updated : p), currentProject: s.currentProject?._id === updated._id ? updated : s.currentProject })),
  removeProject: (id) => set((s) => ({ projects: s.projects.filter((p) => p._id !== id) })),
}));
export default useProjectStore;
