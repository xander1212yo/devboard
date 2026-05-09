import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2, CheckSquare } from 'lucide-react';
import { useProjects } from '../../hooks/useProjects';
import { useTasks } from '../../hooks/useTasks';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import KanbanBoard from '../../components/tasks/KanbanBoard';
import TaskForm from '../../components/tasks/TaskForm';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import Spinner from '../../components/common/Spinner';
import Avatar from '../../components/common/Avatar';
import { updateTask } from '../../services/taskService';
import useTaskStore from '../../store/taskStore';

const ProjectDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentProject, fetchProject, deleteProject, loading: pLoading } = useProjects();
  const { tasks, fetchTasks, createTask, loading: tLoading } = useTasks();
  const { updateTask: updateTaskStore } = useTaskStore();
  const { user } = useAuth();
  const toast = useToast();
  const [taskModal, setTaskModal] = useState(false);
  const [defaultStatus, setDefaultStatus] = useState('todo');
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    fetchProject(id);
    fetchTasks(id);
  }, [id]);

  const handleDragEnd = async (result) => {
    if (!result.destination) return;
    const { draggableId, destination, source } = result;
    if (source.droppableId === destination.droppableId) return;
    const task = tasks.find(t => t._id === draggableId);
    if (!task) return;
    updateTaskStore({ ...task, status: destination.droppableId });
    try { await updateTask(draggableId, { status: destination.droppableId }); toast.success('Status updated'); }
    catch { toast.error('Failed to update status'); }
  };

  const handleAddTask = (status) => { setDefaultStatus(status); setTaskModal(true); };

  const handleCreateTask = async (data) => {
    setFormLoading(true);
    try {
      await createTask({ ...data, project: id });
      toast.success('Task created!');
      setTaskModal(false);
      fetchTasks(id);
    } catch (e) { toast.error(e.response?.data?.message || 'Failed to create task'); }
    finally { setFormLoading(false); }
  };

  const handleDeleteProject = async () => {
    if (!confirm('Delete this project and all its tasks?')) return;
    try { await deleteProject(id); toast.success('Project deleted'); navigate('/projects'); }
    catch { toast.error('Failed to delete project'); }
  };

  if (pLoading || !currentProject) return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'60vh'}}>
      <Spinner size="lg" />
    </div>
  );

  const done = tasks.filter(t => t.status === 'done').length;
  const pct = tasks.length > 0 ? Math.round((done / tasks.length) * 100) : 0;
  const canManage = ['admin', 'manager'].includes(user?.role);

  const colors = ['linear-gradient(135deg,#3b82f6,#8b5cf6)','linear-gradient(135deg,#10b981,#3b82f6)','linear-gradient(135deg,#f59e0b,#ef4444)'];
  const grad = colors[currentProject.title.charCodeAt(0) % colors.length];

  return (
    <div className="fade-in" style={{padding:'24px 28px',height:'calc(100vh - 58px)',display:'flex',flexDirection:'column',overflow:'hidden'}}>
      {/* Header */}
      <div style={{display:'flex',alignItems:'center',gap:16,marginBottom:20,flexShrink:0}}>
        <button onClick={() => navigate('/projects')}
          style={{width:34,height:34,borderRadius:10,background:'var(--bg-elevated)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',color:'var(--text-secondary)',cursor:'pointer',transition:'all 0.15s',flexShrink:0}}
          onMouseEnter={e => { e.currentTarget.style.borderColor='var(--border-bright)'; e.currentTarget.style.color='white'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text-secondary)'; }}>
          <ArrowLeft size={16} />
        </button>

        <div style={{width:40,height:40,borderRadius:12,background:grad,flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1rem',fontWeight:800,color:'white'}}>
          {currentProject.title.charAt(0)}
        </div>

        <div style={{flex:1,minWidth:0}}>
          <h1 style={{fontSize:'1.2rem',fontWeight:800,color:'white',letterSpacing:'-0.02em',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{currentProject.title}</h1>
          <p style={{fontSize:'0.78rem',color:'var(--text-secondary)',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{currentProject.description}</p>
        </div>

        <div style={{display:'flex',alignItems:'center',gap:16,flexShrink:0}}>
          <div style={{display:'flex',alignItems:'center',gap:8}}>
            <div style={{display:'flex'}}>
              {currentProject.members?.slice(0,4).map((m, i) => (
                <div key={m._id} style={{marginLeft: i > 0 ? -8 : 0, zIndex: 4-i, position:'relative'}}>
                  <Avatar name={m.name || '?'} size="sm" />
                </div>
              ))}
            </div>
            <span style={{fontSize:'0.78rem',color:'var(--text-muted)'}}>{currentProject.members?.length} members</span>
          </div>

          <div style={{padding:'6px 12px',borderRadius:10,background:'var(--bg-elevated)',border:'1px solid var(--border)'}}>
            <div style={{display:'flex',alignItems:'center',gap:6,marginBottom:4}}>
              <CheckSquare size={11} style={{color:'var(--text-muted)'}} />
              <span style={{fontSize:'0.72rem',color:'var(--text-muted)'}}>{done}/{tasks.length} done</span>
            </div>
            <div style={{width:80,height:3,background:'var(--bg-hover)',borderRadius:99}}>
              <div style={{height:'100%',width:`${pct}%`,background:grad,borderRadius:99,transition:'width 0.4s'}} />
            </div>
          </div>
        </div>

        <div style={{display:'flex',gap:8,flexShrink:0}}>
          {canManage && <Button size="sm" onClick={() => handleAddTask('todo')}><Plus size={13} />Add Task</Button>}
          {user?.role === 'admin' && <Button variant="danger" size="sm" onClick={handleDeleteProject}><Trash2 size={13} /></Button>}
        </div>
      </div>

      {/* Kanban */}
      <div style={{flex:1,overflow:'auto'}}>
        {tLoading ? (
          <div style={{display:'flex',justifyContent:'center',padding:60}}><Spinner size="lg" /></div>
        ) : (
          <KanbanBoard tasks={tasks} onDragEnd={handleDragEnd} onAddTask={handleAddTask} />
        )}
      </div>

      <Modal isOpen={taskModal} onClose={() => setTaskModal(false)} title="Create Task" size="lg">
        <TaskForm onSubmit={handleCreateTask} loading={formLoading}
          defaultValues={{ status: defaultStatus, priority: 'medium' }}
          members={currentProject.members || []} />
      </Modal>
    </div>
  );
};
export default ProjectDetailPage;
