import { useState, useCallback } from 'react';
import * as projectService from '../services/projectService';
import useProjectStore from '../store/projectStore';

export const useProjects = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { projects, setProjects, addProject, updateProject, removeProject, currentProject, setCurrentProject } = useProjectStore();

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      const res = await projectService.getProjects();
      setProjects(res.data.data);
    } catch (e) { setError(e.response?.data?.message || 'Failed to fetch projects'); }
    finally { setLoading(false); }
  }, []);

  const fetchProject = useCallback(async (id) => {
    setCurrentProject(null);
    setLoading(true);
    try {
      const res = await projectService.getProject(id);
      setCurrentProject(res.data.data);
      return res.data.data;
    } catch (e) { setError(e.response?.data?.message || 'Failed to fetch project'); }
    finally { setLoading(false); }
  }, []);

  const createProject = async (data) => {
    const res = await projectService.createProject(data);
    addProject(res.data.data);
    return res.data.data;
  };

  const editProject = async (id, data) => {
    const res = await projectService.updateProject(id, data);
    updateProject(res.data.data);
    return res.data.data;
  };

  const deleteProject = async (id) => {
    await projectService.deleteProject(id);
    removeProject(id);
  };

  return { projects, currentProject, loading, error, fetchProjects, fetchProject, createProject, editProject, deleteProject };
};
